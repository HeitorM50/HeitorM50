// Cards do README no traço do portfólio: papel branco, contorno preto, azul elétrico e as peças do androide
// Uso: node profile/render.mjs <pasta-de-saida> <dados.json> [--only=telemetry]
import nfs from 'node:fs'
import { C, T, img, chamfer, wrap, fmt, md, svg, LEVEL } from './cards.mjs'
import { ID, TOTAL, TIMELINE, PROJECTS, PENDING, STACK, LINKS } from './content.mjs'
import { computeStats } from './github.mjs'
const [OUT, DATA] = process.argv.slice(2).filter(a => !a.startsWith('--'))
if (!OUT || !DATA) { console.error('Uso: node profile/render.mjs <saida> <dados.json> [--only=telemetry]'); process.exit(1) }
nfs.mkdirSync(OUT, { recursive: true })
const GH = computeStats(JSON.parse(nfs.readFileSync(DATA, 'utf8')).data.user)
const DAYS = GH.days
const W = 840, HALF = 414, sizes = {}
// o conteúdo nunca some: só o pulso nos fios e a sequência do calendário se mexem
const CSS = `.pulso{stroke-dasharray:14 400;animation:pulso 4s linear infinite}@keyframes pulso{from{stroke-dashoffset:414}to{stroke-dashoffset:0}}
.pisca{animation:pisca 3s infinite both}@keyframes pisca{0%,60%,100%{opacity:1}75%{opacity:.35}}`
const MED = 'font-weight="500" letter-spacing="-.4"'
const fio = (d, cor, i=0) => `<path d="${d}" fill="none" stroke="${C.tinta}" stroke-width="8"/><path d="${d}" fill="none" stroke="${cor}" stroke-width="5"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" class="pulso" style="animation-delay:-${i*0.9}s"/>`
let uid = 0
function ficha(w, h, inner, { fundo = C.papel, c = 22 } = {}) {
  const id = 'c' + (++uid), d = chamfer(1, 1, w-2, h-2, c)
  return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="${fundo}"/>${inner}</g><path d="${d}" fill="none" stroke="${C.tinta}" stroke-width="2"/>`
}
const seta = (x, y, cor) => `<path d="M${x},${y}H${x+16}M${x+10},${y-6}L${x+16},${y}L${x+10},${y+6}" stroke="${cor}" stroke-width="2" fill="none"/>`
const titulo = (t, y=54, cor=C.tinta) => T(32, y, 'b', 30, cor, t, 'font-weight="500" letter-spacing="-1"')

// ---------- ABERTURA ----------
{
  const h = 420, G = 'font-weight="500" letter-spacing="-3.2"'
  let s = `<image x="187" y="0" width="467" height="420" href="${img('androide.jpg')}"/>`
  s += T(30, 88, 'b', 74, C.azul, 'Heitor', G) + T(W-30, 88, 'b', 74, C.azul, 'Ricardo', G + ' text-anchor="end"')
  wrap(ID.school, 30).forEach((l,i) => s += T(32, 122 + i*20, 'b', 15, C.azul, l, 'font-weight="500"'))
  wrap(ID.prize, 24).forEach((l,i) => s += T(W-32, 122 + i*20, 'b', 15, C.azul, l, 'font-weight="500" text-anchor="end"'))
  const li = wrap(ID.intro, 27); li.forEach((l,i) => s += T(32, h - 34 - (li.length-1-i)*22, 'b', 16, C.azul, l, 'font-weight="500"'))
  s += `<path d="${chamfer(W-206, h-74, 174, 44, 12)}" fill="${C.tinta}"/>` + T(W-188, h-46, 'd', 16, C.papel, 'Open the head') + seta(W-62, h-52, C.papel)
  sizes.header = svg(OUT, 'header', W, h, `Heitor Ricardo. ${ID.school}. ${ID.prize}. ${ID.intro}`, CSS, ficha(W, h, s))
}

// ---------- PROJETOS ----------
{
  const h = 132
  let s = titulo('Six projects in six parts.', 56, C.papel)
  s += T(32, 88, 'b', 16, C.papel, 'Each part does in the machine what the project does in the world.')
  s += T(W-32, 62, 'd', 40, C.papel, String(TOTAL), 'text-anchor="end"') + T(W-32, 88, 'b', 14, C.papel, 'projects on the portfolio', 'text-anchor="end"')
  s += fio(`M-6,114H${W+6}`, '#FFC400')
  sizes.projects = svg(OUT, 'projects', W, h, `Six projects in six parts. ${TOTAL} projects on the portfolio.`, CSS, ficha(W, h, s, { fundo: C.azul }))
}
PROJECTS.forEach(p => {
  const h = 404, ih = 192
  let s = `<image x="0" y="0" width="${HALF}" height="${ih}" preserveAspectRatio="xMidYMid slice" href="${img(p.slug + '.jpg')}"/>`
  s += `<rect y="${ih}" width="${HALF}" height="34" fill="${C.tinta}"/>` + T(20, ih+22, 'd', 14, C.papel, p.badge)
  s += T(20, 254, 'd', 14, C.verm, p.part) + T(20, 282, 'b', 25, C.tinta, p.name, 'font-weight="600" letter-spacing="-.8"') + seta(HALF-38, 274, C.tinta)
  wrap(p.desc, 54).forEach((l,j) => s += T(20, 308 + j*20, 'b', 14.5, C.tinta, l))
  s += `<path d="M20,346H${HALF-20}" stroke="${C.linha}"/>`
  s += T(20, 380, 'd', 24, C.tinta, p.fact[0]) + T(20 + p.fact[0].length*14.5 + 10, 379, 'b', 14, C.cinza, p.fact[1]) + T(HALF-20, 379, 'b', 14, C.cinza, p.who, 'text-anchor="end"')
  sizes['p-'+p.slug] = svg(OUT, 'p-'+p.slug, HALF, h, `${p.part}: ${p.name}. ${p.desc} ${p.badge}.`, CSS, ficha(HALF, h, s))
})

// ---------- AGUARDANDO RESULTADO ----------
sizes.pending = svg(OUT, 'pending', W, 96, 'Submitted, awaiting results. Three hackathons from December 2026.', CSS, ficha(W, 96, titulo('Submitted, awaiting results.', 46) + T(32, 72, 'b', 15, C.cinza, 'Three hackathons from December 2026, paired with Eduardo Dal Pizzol.')))
PENDING.forEach(p => {
  const w = 272, h = 226
  let s = `<image width="${w}" height="153" preserveAspectRatio="xMidYMid slice" href="${img(p.slug + '.jpg')}"/><path d="M0,153H${w}" stroke="${C.tinta}" stroke-width="2"/>`
  s += T(20, 184, 'b', 19, C.tinta, p.name, 'font-weight="600" letter-spacing="-.5"') + T(20, 207, 'b', 13.5, C.cinza, p.event) + seta(w-36, 178, C.tinta)
  sizes['h-'+p.slug] = svg(OUT, 'h-'+p.slug, w, h, `${p.name}, ${p.event}`, CSS, ficha(w, h, s, { c: 16 }))
})

// ---------- LINHA DO TEMPO ----------
{
  const y0 = 104, rh = 38, h = y0 + TIMELINE.length*rh + 6, cores = ['#E3170A','#FFC400','#1F5BFF','#12A63A','#FF7A00','#E3170A','#1F5BFF']
  let s = titulo('Growing responsibility, from code to leadership.')
  s += fio(`M44,${y0-14}V${y0 + (TIMELINE.length-1)*rh}`, '#1F5BFF')
  TIMELINE.forEach(([date, text, tag], i) => {
    const y = y0 + i*rh, win = /1st|Finalist/.test(tag)
    s += `<circle cx="44" cy="${y-5}" r="8" fill="${cores[i]}" stroke="${C.tinta}" stroke-width="2"/>`
    s += T(70, y, 'd', 14, C.azul, date) + T(150, y, 'b', 15.5, C.tinta, text, win ? 'font-weight="600"' : '')
    s += T(W-32, y, 'd', 14, win ? C.verm : C.cinza, tag, 'text-anchor="end"')
  })
  sizes.timeline = svg(OUT, 'timeline', W, h, 'Timeline: ' + TIMELINE.map(([d,t])=>`${t} (${d})`).join('; ') + '.', CSS, ficha(W, h, s))
}

// ---------- FERRAMENTAS ----------
{
  const y0 = 82, rh = 38, h = y0 + STACK.length*rh + 14
  let s = titulo('Tools I work with.')
  STACK.forEach(([cat, items], i) => {
    const y = y0 + i*rh; s += T(32, y+18, 'd', 14, C.verm, cat)
    let x = 126; items.forEach(t => { const w = t.length*7.3 + 24; s += `<rect x="${x}" y="${y}" width="${w}" height="27" fill="${C.papel}" stroke="${C.tinta}" stroke-width="1.5"/>` + T(x+w/2, y+18, 'b', 14, C.tinta, t, 'text-anchor="middle" font-weight="500"'); x += w + 8 })
  })
  sizes.stack = svg(OUT, 'stack', W, h, 'Tools: ' + STACK.map(([c,i])=>`${c}: ${i.join(', ')}`).join('. ') + '.', CSS, ficha(W, h, s))
}

// ---------- TELEMETRIA ----------
{
  const x0 = 32, y0 = 106, sq = 12, gap = 2.6, st = sq + gap
  const first = new Date(DAYS[0].date+'T12:00:00Z').getUTCDay()
  const pos = i => { const n = i + first; return [Math.floor(n/7), n%7] }
  const tons = [C.gelo, '#B4BDF7', '#7C86F0', '#4338E3', C.azul]
  let s = titulo(`${fmt(GH.total)} contributions in the last 12 months.`), lastM = -1
  DAYS.forEach((x,i) => {
    const [c,r] = pos(i), dia = new Date(x.date+'T12:00:00Z'), m = dia.getUTCMonth()
    if (m !== lastM && r === 0 && c < 52) { s += T(x0 + c*st, y0 - 10, 'b', 12, C.cinza, dia.toLocaleDateString('en-US',{month:'short',timeZone:'UTC'})); lastM = m }
    const best = i >= GH.best.start && i < GH.best.start + GH.best.len
    s += `<rect x="${(x0+c*st).toFixed(1)}" y="${(y0+r*st).toFixed(1)}" width="${sq}" height="${sq}" fill="${best ? C.verm : tons[LEVEL[x.contributionLevel]]}" ${best ? `class="pisca" style="animation-delay:${((i-GH.best.start)*0.07).toFixed(2)}s"` : ''}/>`
  })
  const sy = y0 + 7*st + 20
  const nums = [[fmt(GH.commits),'commits'],[fmt(GH.prs),'pull requests'],[fmt(GH.issues),'issues'],[`${GH.best.len}`,'days, longest streak'],[`${GH.cur}`,'days, current streak']]
  const cw = (W - 64) / nums.length
  nums.forEach(([n,l],i) => {
    const x = x0 + i*cw
    if (i) s += `<path d="M${x-14},${sy}v52" stroke="${C.linha}"/>`
    s += T(x, sy + 28, 'd', 32, i === 3 ? C.verm : C.tinta, n) + T(x, sy + 50, 'b', 14, C.cinza, l)
  })
  s += T(x0, sy + 82, 'b', 13.5, C.cinza, `${fmt(GH.private)} private contributions, ${GH.repos} public repos, ${GH.stars} stars. Longest streak: ${md(DAYS[GH.best.start].date)} to ${md(DAYS[GH.best.start+GH.best.len-1].date)}. Updated daily.`)
  // linguagens: um cabo segmentado
  const ly = sy + 104, lw = W - 64, cores = ['#1400D6', '#E3170A', '#FFC400', '#12A63A', '#FF7A00', '#0B0B14']
  let lx = x0, leg = x0
  GH.langs.forEach(([n,p],i) => {
    const w = lw * p/100, lab = `${n} ${p.toFixed(1)}%`
    s += `<rect x="${lx.toFixed(1)}" y="${ly}" width="${w.toFixed(1)}" height="18" fill="${cores[i]}"/>`; lx += w
    s += `<rect x="${leg}" y="${ly+34}" width="11" height="11" fill="${cores[i]}" stroke="${C.tinta}"/>` + T(leg + 17, ly + 44, 'b', 13.5, C.tinta, lab); leg += lab.length*7 + 36
  })
  s += `<rect x="${x0}" y="${ly}" width="${lw}" height="18" fill="none" stroke="${C.tinta}" stroke-width="2"/>`
  const h = ly + 68
  sizes.telemetry = svg(OUT, 'telemetry', W, h, `${fmt(GH.total)} contributions in the last 12 months: ${GH.commits} commits, ${GH.prs} pull requests, ${GH.issues} issues. Longest streak ${GH.best.len} days, current ${GH.cur} days. Languages by code bytes in public repos: ` + GH.langs.map(([n,p])=>`${n} ${p.toFixed(1)}%`).join(', ') + '.', CSS, ficha(W, h, s))
}

// ---------- LINKS ----------
LINKS.forEach(([slug, label], i) => {
  const w = 196, h = 52, cheio = i === 0
  const s = `<path d="${chamfer(1,1,w-2,h-2,13)}" fill="${cheio ? C.azul : C.papel}" stroke="${C.tinta}" stroke-width="2"/>` + T(20, 32, 'd', 17, cheio ? C.papel : C.tinta, label) + seta(w-38, 26, cheio ? C.papel : C.tinta)
  sizes['link-'+slug] = svg(OUT, 'link-'+slug, w, h, label, CSS, s)
})

// ---------- FECHAMENTO ----------
{
  const h = 310
  let s = `<image x="${W-551-10}" y="0" width="551" height="310" href="${img('contato.jpg')}"/>`
  wrap(ID.looking, 24).forEach((l,i) => s += T(32, 104 + i*42, 'b', 38, C.papel, l, 'font-weight="500" letter-spacing="-1.4"'))
  s += T(32, 104 + wrap(ID.looking, 24).length*42 + 2, 'b', 17, C.papel, ID.where)
  sizes.footer = svg(OUT, 'footer', W, h, `${ID.looking} ${ID.where}`, CSS, ficha(W, h, s, { fundo: '#1400D6' }))
}
console.log(Object.entries(sizes).filter(([,v])=>v).map(([k,v])=>`${k} ${(v/1024).toFixed(0)}KB`).join(' · '))
