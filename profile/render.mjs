// Cards do README no estilo HUD industrial do portfólio
// Uso: node profile/render.mjs <pasta-de-saida> <dados.json> [--only=telemetry]
import nfs from 'node:fs'
import { C, T, esc, img, chamfer, wrap, fmt, md, svg, LEVEL } from './cards.mjs'
import { ID, TIMELINE, PROJECTS, STACK, LINKS } from './content.mjs'
import { computeStats } from './github.mjs'
const [OUT, DATA] = process.argv.slice(2).filter(a => !a.startsWith('--'))
if (!OUT || !DATA) { console.error('Uso: node profile/render.mjs <saida> <dados.json> [--only=telemetry]'); process.exit(1) }
nfs.mkdirSync(OUT, { recursive: true })
const GH = computeStats(JSON.parse(nfs.readFileSync(DATA, 'utf8')).data.user)
const DAYS = GH.days
const W = 840, HALF = 414, sizes = {}
const CSS = `.a{animation:cyc 12s infinite both}@keyframes cyc{0%{opacity:0;transform:translateY(6px)}4%{opacity:1;transform:none}90%{opacity:1;transform:none}95%,100%{opacity:0}}
.f{animation:fade 12s infinite both}@keyframes fade{0%{opacity:0}4%{opacity:1}90%{opacity:1}95%,100%{opacity:0}}
.scan{animation:scan 3.6s linear infinite}@keyframes scan{0%{transform:translateY(0)}100%{transform:translateY(var(--h))}}
.blink{animation:bl 1.4s steps(1) infinite}@keyframes bl{50%{opacity:.2}}
.bar{transform-box:fill-box;transform-origin:left;animation:grow 12s infinite both}@keyframes grow{0%{transform:scaleX(0)}10%{transform:scaleX(1)}90%{transform:scaleX(1)}95%,100%{transform:scaleX(0)}}`
const dl = (s, cls='a') => `class="${cls}" style="animation-delay:${s.toFixed(2)}s"`
const mono = (x,y,fs,fill,t,extra='') => T(x,y,'m',fs,fill,t,`letter-spacing="${fs*0.12}" ${extra}`)
const LOGO = (x,y,s,fill) => `<g transform="translate(${x},${y}) scale(${s})" fill="${fill}"><polygon points="0,10 10,0 22,0 22,100 0,100"/><polygon points="58,0 80,0 80,90 70,100 58,100"/><rect x="26" y="39" width="28" height="22"/><g transform="translate(92,0)"><rect x="0" y="0" width="22" height="100"/><path d="M26,0 H56 L72,16 V44 L56,60 H26 V38 H50 V22 H26 Z"/><polygon points="30,64 54,64 72,90 72,100 56,100"/></g></g>`
let seed = 11; const rnd = () => (seed = (seed*16807) % 2147483647) / 2147483647
const barcode = (x,y,w,h,fill=C.meta) => { let s='', cx=x; while (cx < x+w-2) { const bw = 1 + Math.floor(rnd()*3); s += `<rect x="${cx.toFixed(1)}" y="${y}" width="${bw}" height="${h}" fill="${fill}"/>`; cx += bw + 1 + Math.floor(rnd()*2) } return s }
const cross = (x,y) => `<path d="M${x-5},${y}H${x+5}M${x},${y-5}V${y+5}" stroke="${C.dim}" stroke-width="1"/>`
let uid = 0
function panel(w, h, inner, { grid = true, c = 16 } = {}) {
  const id = 'c' + (++uid)
  return `<defs><clipPath id="${id}"><path d="${chamfer(0,0,w,h,c)}"/></clipPath><pattern id="g${id}" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${C.grid}"/></pattern></defs>
<g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="${C.bg}"/>${grid?`<rect width="${w}" height="${h}" fill="url(#g${id})"/>`:''}${inner}</g>
<path d="${chamfer(0.75,0.75,w-1.5,h-1.5,c)}" fill="none" stroke="${C.line}" stroke-width="1.5"/>${cross(14,h-14)}${cross(w-14,14)}`
}
const chip = (x,y,t,{fill=C.p9,color=C.p3,fam='m',fs=10}={}) => {
  const w = t.length*(fam==='m'?fs*0.6+fs*0.12:fs*0.56) + 18
  return [`<path d="${chamfer(x,y,w,20,5)}" fill="${fill}"/>` + (fam==='m'?mono(x+9,y+14,fs,color,t):T(x+9,y+14,fam,fs,color,t)), w]
}
function section(name, num, kicker, title, h, body, alt, right='') {
  let s = `<text x="${W-28}" y="150" class="d" font-size="170" fill="none" stroke="${C.line}" stroke-width="1.2" text-anchor="end">${num}</text>`
  s += mono(32, 50, 11, C.p3, num) + mono(56, 50, 11, C.meta, '— ' + kicker)
  if (right) s += mono(W-32, 50, 10, C.meta, right, 'text-anchor="end"')
  const tl = wrap(title, 40), extra = (tl.length-1)*30
  tl.forEach((l,i) => s += T(32, 88 + i*30, 'd', 26, C.white, l))
  return svg(OUT, name, W, h + extra, alt, CSS, panel(W, h + extra, s + `<g transform="translate(0,${extra})">${body}</g>`))
}

// ---------- HEADER ----------
{
  const h = 400
  let s = ''
  s += `<g ${dl(0,'f')}><polygon points="0,250 840,-30 840,20 0,300" fill="${C.p5}" opacity=".42"/><polygon points="0,60 840,330 840,352 0,82" fill="${C.pink}" opacity=".28"/><polygon points="0,320 840,120 840,132 0,332" fill="${C.p5}" opacity=".22"/></g>`
  // coluna de hex de CAN bus na borda
  const words = ['047','0X12','RX','SYS','BUS','ID','0X47','0XA2','HR','CAN','ECU','TX','FW','0X1F','//']
  let col = ''; for (let i=0;i<22;i++) col += mono(10, 64 + i*14, 8, C.dim, words[Math.floor(rnd()*words.length)])
  s += col
  s += `<rect x="0" y="0" width="${W}" height="48" fill="${C.bg}" opacity=".85"/><line x1="0" x2="${W}" y1="48" y2="48" stroke="${C.line}"/>`
  s += LOGO(28, 15, 0.17, C.p5) + T(62, 30, 'd', 13, C.white, 'HEITOR RICARDO', 'letter-spacing="0.6"')
  s += mono(W-130, 29, 11, C.pink, 'SEC') + mono(W-100, 29, 11, C.white, '01') + mono(W-82, 29, 11, C.meta, '/07')
  // crachá
  const cx = 588, cy = 74, cw2 = 204, ch = 292
  s += `<circle cx="${cx+cw2/2}" cy="${cy+ch/2}" r="150" fill="none" stroke="${C.line}"/>`
  for (let i=0;i<48;i++) { const a = i/48*Math.PI*2, r1 = 150, r2 = i%4===0 ? 136 : 143; s += `<line x1="${(cx+cw2/2+Math.cos(a)*r1).toFixed(1)}" y1="${(cy+ch/2+Math.sin(a)*r1).toFixed(1)}" x2="${(cx+cw2/2+Math.cos(a)*r2).toFixed(1)}" y2="${(cy+ch/2+Math.sin(a)*r2).toFixed(1)}" stroke="${C.dim}"/>` }
  let card = `<path d="${chamfer(0,0,cw2,ch,12)}" fill="${C.panel}" stroke="${C.dim}"/>`
  card += mono(12, 20, 9, C.meta, 'ID') + mono(30, 20, 9, C.white, 'HR_47') + barcode(cw2-70, 10, 58, 12, C.meta)
  card += `<defs><clipPath id="ph"><rect x="12" y="30" width="${cw2-24}" height="200"/></clipPath></defs><g clip-path="url(#ph)"><image x="12" y="30" width="${cw2-24}" height="200" preserveAspectRatio="xMidYMid slice" href="${img('retrato.jpg')}"/><rect x="12" y="30" width="${cw2-24}" height="3" fill="${C.p4}" opacity=".55" class="scan" style="--h:197px"/></g>`
  card += T(12, 256, 'd', 15, C.white, 'HEITOR RICARDO') + mono(12, 276, 9, C.p3, 'SOFTWARE ENG. · UNB')
  s += `<g transform="translate(${cx},${cy}) rotate(-5 ${cw2/2} ${ch/2})">${card}</g>`
  s += `<line x1="${cx-46}" x2="${cx-14}" y1="214" y2="214" stroke="${C.p5}" stroke-width="2"/>` + mono(cx-150, 218, 9, C.meta, 'FRONT // 000°')
  // texto
  s += `<circle cx="56" cy="96" r="3.5" fill="${C.pink}" class="blink"/>` + mono(68, 100, 10, C.meta, 'SOFTWARE ENGINEERING · UnB · BRASÍLIA, DF')
  s += `<g ${dl(0.2)}>` + T(52, 172, 'd', 68, C.white, 'HEITOR') + '</g>'
  s += `<g ${dl(0.35)}><text x="52" y="240" class="d" font-size="68" fill="none" stroke="${C.p4}" stroke-width="1.4">RICARDO</text></g>`
  s += `<g ${dl(0.5)}>` + mono(52, 278, 11, C.p3, ID.eyebrow) + '</g>'
  wrap(ID.intro, 60).forEach((l,i) => s += `<g ${dl(0.6 + i*0.1)}>` + T(52, 306 + i*21, 'b', 14, C.body, l) + '</g>')
  s += mono(52, h-18, 8, C.dim, 'HR.SYS // V2 // BRASÍLIA - DF')
  sizes.header = svg(OUT, 'header', W, h, 'Heitor Ricardo. Full stack, towards AI engineer. Software Engineering at UnB, Brasília. ' + ID.intro, CSS, panel(W, h, s))
}

// ---------- TIMELINE ----------
{
  const y0 = 140, rh = 36, h = y0 + TIMELINE.length*rh + 16
  let s = `<line x1="44" x2="44" y1="${y0-14}" y2="${y0 + (TIMELINE.length-1)*rh}" stroke="${C.line}" stroke-width="2"/>`
  TIMELINE.forEach(([date, text, tag], i) => {
    const y = y0 + i*rh, now = i === 0, win = tag === 'FINALIST' || tag === '1ST PLACE'
    let r = `<polygon points="38,${y-10} 50,${y-4} 38,${y+2}" fill="${now ? C.yel : C.p5}"/>`
    r += mono(64, y, 10, C.meta, date.toUpperCase()) + T(150, y, 'b', 14, now ? C.white : C.body, text)
    const [c, cwid] = chip(0, 0, tag, win ? { fill: C.y9, color: C.yel } : {})
    r += `<g transform="translate(${W - 32 - cwid},${y-14})">${c}</g>`
    s += `<g ${dl(0.15 + i*0.12)}>${r}</g>`
  })
  sizes.timeline = section('timeline', '01', 'TIMELINE', 'Growing responsibility, from code to leadership.', h, s, 'Timeline: ' + TIMELINE.map(([d,t])=>`${t} (${d})`).join('; ') + '.')
}

// ---------- PROJECTS ----------
sizes.projects = section('projects', '02', 'SELECTED WORK', 'Projects with a problem, a role and an impact.', 140, '', 'Selected work: six of 21 projects.', '6 OF 21 // FULL LIST ON THE PORTFOLIO')
PROJECTS.forEach((p, i) => {
  const h = 340
  let s = mono(16, 26, 9, C.meta, `HR_P0${i+1} // ${p.who}`) + barcode(HALF-86, 16, 70, 12, C.dim)
  s += `<defs><clipPath id="cv${i}"><path d="${chamfer(14,38,HALF-28,148,10)}"/></clipPath><linearGradient id="fd${i}" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="${C.bg}" stop-opacity="0"/><stop offset="1" stop-color="${C.bg}" stop-opacity=".92"/></linearGradient></defs>`
  s += `<g clip-path="url(#cv${i})"><image x="14" y="38" width="${HALF-28}" height="148" preserveAspectRatio="xMidYMid slice" href="${img(p.img)}"/><rect x="14" y="38" width="${HALF-28}" height="148" fill="url(#fd${i})"/><rect x="14" y="38" width="${HALF-28}" height="2" fill="${C.p3}" opacity=".5" class="scan" style="--h:146px"/></g>`
  const [b] = chip(24, 156, p.badge, p.hot ? { fill: C.yel, color: C.bg } : { fill: C.p5, color: C.white })
  s += b
  s += T(16, 222, 'd', 22, C.white, p.name)
  s += `<path d="M${HALF-34},214 H${HALF-18} M${HALF-24},208 L${HALF-18},214 L${HALF-24},220" stroke="${C.p4}" stroke-width="2" fill="none"/>`
  wrap(p.desc, 50).forEach((l,j) => s += T(16, 248 + j*19, 'b', 13, C.body, l))
  let tx = 16; p.tags.forEach(t => { const [c,w] = chip(tx, 300, t.toUpperCase()); s += c; tx += w + 6 })
  sizes['p-'+p.slug] = svg(OUT, 'p-'+p.slug, HALF, h, `${p.name}: ${p.desc} ${p.badge}.`, CSS, panel(HALF, h, s))
})

// ---------- STACK ----------
{
  const y0 = 134, rh = 34, h = y0 + STACK.length*rh + 6
  let s = ''
  STACK.forEach(([cat, items], i) => {
    const y = y0 + i*rh
    let r = mono(32, y+14, 10, C.p3, cat)
    let x = 96; items.forEach(t => { const w = t.length*7 + 20; r += `<path d="${chamfer(x,y,w,22,6)}" fill="${C.panel}" stroke="${C.line}"/>` + T(x+10, y+15, 'b', 12, C.body, t); x += w + 8 })
    s += `<g ${dl(0.15 + i*0.1)}>${r}</g>`
  })
  sizes.stack = section('stack', '03', 'STACK', 'Tools used in the projects above.', h, s, 'Stack: ' + STACK.map(([c,i])=>`${c}: ${i.join(', ')}`).join('. ') + '.')
}

// ---------- TELEMETRY ----------
{
  const x0 = 32, y0 = 150, sq = 11, gap = 2, st = sq + gap
  const first = new Date(DAYS[0].date+'T12:00:00Z').getUTCDay()
  const pos = i => { const n = i + first; return [Math.floor(n/7), n%7] }
  const shades = ['#1A1622', C.p9, C.p7, C.p5, C.p3]
  let s = '', lastM = -1
  DAYS.forEach((x,i) => {
    const [c,r] = pos(i), m = new Date(x.date+'T12:00:00Z').getUTCMonth()
    if (m !== lastM && r === 0 && c < 52) { s += mono(x0 + c*st, y0 - 8, 8, C.meta, new Date(x.date+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',timeZone:'UTC'}).toUpperCase()); lastM = m }
    const lv = LEVEL[x.contributionLevel]
    s += `<rect x="${x0+c*st}" y="${y0+r*st}" width="${sq}" height="${sq}" fill="${shades[lv]}" ${lv ? dl(0.2 + c*0.02, 'f') : ''}/>`
  })
  for (let i = GH.best.start; i < GH.best.start + GH.best.len; i++) { const [c,r] = pos(i); s += `<rect x="${x0+c*st}" y="${y0+r*st}" width="${sq}" height="${sq}" fill="${C.yel}" ${dl(1.6 + (i-GH.best.start)*0.07, 'f')}/>` }
  const [bc] = pos(GH.best.start), [ec] = pos(GH.best.start + GH.best.len - 1)
  s += `<path d="M${x0+bc*st},${y0-20}V${y0-24}H${x0+ec*st+sq}V${y0-20}" stroke="${C.yel}" fill="none"/>`
  // números
  const sy = y0 + 7*st + 30
  const nums = [[fmt(GH.commits),'COMMITS'],[fmt(GH.prs),'PULL REQUESTS'],[fmt(GH.issues),'ISSUES'],[`${GH.best.len}D`,'LONGEST STREAK'],[`${GH.cur}D`,'CURRENT STREAK']]
  const cwid = (W - 64) / nums.length
  nums.forEach(([n,l],i) => {
    const x = x0 + i*cwid
    if (i) s += `<line x1="${x-12}" x2="${x-12}" y1="${sy}" y2="${sy+58}" stroke="${C.line}"/>`
    s += `<g ${dl(0.4 + i*0.12)}>` + T(x, sy + 36, 'd', 34, i === 3 ? C.yel : C.white, n) + mono(x, sy + 56, 9, C.meta, l) + '</g>'
  })
  s += mono(x0, sy + 84, 9, C.dim, `+${fmt(GH.private)} PRIVATE CONTRIBUTIONS · ${GH.repos} PUBLIC REPOS · ${GH.stars} STARS · LONGEST STREAK ${md(DAYS[GH.best.start].date).toUpperCase()} – ${md(DAYS[GH.best.start+GH.best.len-1].date).toUpperCase()}`)
  // barra de linguagens
  const ly = sy + 112, lw = W - 64, colors = [C.p5, C.p3, C.pink, C.yel, C.white, C.dim]
  s += mono(x0, ly, 10, C.p3, 'LANGUAGES') + mono(x0 + 90, ly, 10, C.meta, '— SHARE OF CODE BYTES IN PUBLIC REPOS')
  let lx = x0, legend = x0
  GH.langs.forEach(([n,p],i) => {
    const w = lw * p/100 - 3
    s += `<path d="${chamfer(lx, ly+12, Math.max(w,4), 14, 4)}" fill="${colors[i]}" class="bar" style="animation-delay:${(0.5 + i*0.15).toFixed(2)}s"/>`
    lx += w + 3
    const lab = `${n.toUpperCase()} ${p.toFixed(1)}%`
    s += `<rect x="${legend}" y="${ly+40}" width="8" height="8" fill="${colors[i]}"/>` + mono(legend + 13, ly + 48, 9, C.body, lab)
    legend += lab.length*6.5 + 30
  })
  const h = ly + 70
  sizes.telemetry = section('telemetry', '04', 'TELEMETRY', `${fmt(GH.total)} contributions in the last 12 months.`, h, s,
    `${fmt(GH.total)} contributions in the last 12 months: ${GH.commits} commits, ${GH.prs} pull requests, ${GH.issues} issues. Longest streak ${GH.best.len} days, current ${GH.cur} days. Languages: ` + GH.langs.map(([n,p])=>`${n} ${p.toFixed(1)}%`).join(', ') + '.', 'UPDATED DAILY')
}

// ---------- LINKS ----------
LINKS.forEach(([slug, label], i) => {
  const w = 196, h = 52, primary = i === 0
  let s = `<path d="${chamfer(1,1,w-2,h-2,10)}" fill="${primary ? C.p5 : C.bg}" stroke="${primary ? C.p5 : C.white}" stroke-width="1.5"/>`
  s += T(20, 32, 'd', 14, C.white, label, 'letter-spacing="0.8"')
  if (slug === 'cv') s += mono(20 + label.length*10.5, 32, 10, C.meta, 'PDF')
  s += `<path d="M${w-40},27 H${w-22} M${w-28},21 L${w-22},27 L${w-28},33" stroke="${C.white}" stroke-width="1.8" fill="none"/>`
  sizes['link-'+slug] = svg(OUT, 'link-'+slug, w, h, label, CSS, s)
})

// ---------- FOOTER ----------
{
  const h = 130
  let s = `<text x="${W/2}" y="112" class="d" font-size="96" fill="none" stroke="${C.line}" stroke-width="1.2" text-anchor="middle">HEITOR RICARDO</text>`
  s += LOGO(32, 30, 0.2, C.p5) + mono(76, 44, 10, C.meta, 'DESIGNED AND BUILT IN BRASÍLIA, DF.')
  s += barcode(W-210, 30, 110, 18, C.dim) + mono(W-90, 44, 11, C.pink, 'SEC') + mono(W-62, 44, 11, C.white, '07') + mono(W-44, 44, 11, C.meta, '/07')
  sizes.footer = svg(OUT, 'footer', W, h, 'Designed and built in Brasília, DF.', CSS, panel(W, h, s))
}
console.log(Object.entries(sizes).filter(([,v])=>v).map(([k,v])=>`${k} ${(v/1024).toFixed(0)}KB`).join(' · '))
