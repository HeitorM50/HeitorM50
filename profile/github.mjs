// Busca os dados públicos do perfil e calcula os números do card de telemetria
import { writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const QUERY = `query($login: String!) {
  user(login: $login) {
    followers { totalCount }
    contributionsCollection {
      totalCommitContributions totalPullRequestContributions totalIssueContributions
      totalPullRequestReviewContributions restrictedContributionsCount
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } }
    }
    repositories(ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC, first: 100) {
      totalCount
      nodes { name stargazerCount languages(first: 10) { edges { size node { name } } } }
    }
  }
}`

const count = value => {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid public statistic')
  return value
}

// Transforma a resposta do GraphQL nos números exibidos no card.
export function computeStats(user) {
  const cc = user.contributionsCollection
  const days = cc.contributionCalendar.weeks.flatMap(week => week.contributionDays)
  if (!days.length) throw new Error('Empty contribution calendar')

  let best = { len: 0, start: -1 }
  let run = 0
  days.forEach((day, i) => {
    run = count(day.contributionCount) > 0 ? run + 1 : 0
    if (run > best.len) best = { len: run, start: i - run + 1 }
  })

  // A sequência atual não quebra só porque hoje ainda não teve contribuição.
  let end = days.length - 1
  if (days[end].contributionCount === 0) end--
  let cur = 0
  while (end >= 0 && days[end].contributionCount > 0) { cur++; end-- }

  const bytes = {}
  for (const repo of user.repositories.nodes) {
    for (const edge of repo.languages.edges) bytes[edge.node.name] = (bytes[edge.node.name] || 0) + count(edge.size)
  }
  const total = Object.values(bytes).reduce((a, b) => a + b, 0)
  const langs = total
    ? Object.entries(bytes).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, size]) => [name, size / total * 100])
    : []
  const rest = 100 - langs.reduce((a, [, p]) => a + p, 0)
  if (langs.length && rest > 0.05) langs.push(['Other', rest])

  return {
    days,
    total: count(cc.contributionCalendar.totalContributions),
    commits: count(cc.totalCommitContributions),
    prs: count(cc.totalPullRequestContributions),
    issues: count(cc.totalIssueContributions),
    reviews: count(cc.totalPullRequestReviewContributions),
    private: count(cc.restrictedContributionsCount),
    repos: count(user.repositories.totalCount),
    stars: user.repositories.nodes.reduce((a, repo) => a + count(repo.stargazerCount), 0),
    best,
    cur,
    langs,
  }
}

export async function fetchUser(login, token) {
  if (!/^[a-z\d-]+$/i.test(login)) throw new Error('Invalid GitHub username')
  if (!token) throw new Error('GH_TOKEN is required for the GraphQL API')
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
    signal: AbortSignal.timeout(30000),
  })
  if (!response.ok) throw new Error('GitHub GraphQL returned HTTP ' + response.status)
  const body = await response.json()
  if (body.errors?.length || !body.data?.user) throw new Error('GitHub GraphQL error: ' + JSON.stringify(body.errors ?? 'no user'))
  return body.data.user
}

// node profile/github.mjs <saida.json>
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const out = process.argv[2] || 'profile-data.json'
  fetchUser(process.env.PROFILE_USER || 'HeitorM50', process.env.GH_TOKEN)
    .then(user => writeFile(out, JSON.stringify({ data: { user } })))
    .then(() => console.log('Saved public GitHub data to ' + out))
    .catch(error => { console.error(error.message); process.exitCode = 1 })
}
