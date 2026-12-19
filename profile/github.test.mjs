import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computeStats } from './github.mjs'

const user = counts => ({
  contributionsCollection: {
    totalCommitContributions: 10, totalPullRequestContributions: 2, totalIssueContributions: 3,
    totalPullRequestReviewContributions: 1, restrictedContributionsCount: 4,
    contributionCalendar: {
      totalContributions: counts.reduce((a, b) => a + b, 0),
      weeks: [{ contributionDays: counts.map((c, i) => ({ date: `2026-01-${String(i + 1).padStart(2, '0')}`, contributionCount: c, contributionLevel: c ? 'FIRST_QUARTILE' : 'NONE' })) }],
    },
  },
  repositories: { totalCount: 2, nodes: [
    { name: 'a', stargazerCount: 3, languages: { edges: [{ size: 300, node: { name: 'Rust' } }, { size: 100, node: { name: 'Python' } }] } },
    { name: 'b', stargazerCount: 1, languages: { edges: [{ size: 100, node: { name: 'Rust' } }] } },
  ] },
})

test('acha a maior sequência e onde ela começa', () => {
  const s = computeStats(user([1, 1, 0, 2, 3, 1, 0, 1]))
  assert.deepEqual(s.best, { len: 3, start: 3 })
})

test('sequência atual ignora o dia de hoje sem contribuição', () => {
  assert.equal(computeStats(user([0, 1, 1, 0])).cur, 2)
  assert.equal(computeStats(user([0, 1, 1, 1])).cur, 3)
  assert.equal(computeStats(user([1, 0, 0])).cur, 0)
})

test('soma estrelas e calcula a fatia de cada linguagem', () => {
  const s = computeStats(user([1]))
  assert.equal(s.stars, 4)
  assert.deepEqual(s.langs.map(([n, p]) => [n, Math.round(p)]), [['Rust', 80], ['Python', 20]])
})

test('recusa número inválido', () => {
  const bad = user([1])
  bad.contributionsCollection.totalCommitContributions = -1
  assert.throws(() => computeStats(bad), /Invalid public statistic/)
})
