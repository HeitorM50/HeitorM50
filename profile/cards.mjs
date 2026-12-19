// Utilitários dos cards SVG: paleta, texto, chanfro e fontes embutidas e recortadas por card
import nfs from 'node:fs'
import { execFileSync } from 'node:child_process'
const HERE = new URL('.', import.meta.url).pathname
export const FONTS = {
  d: HERE + 'fonts/tektur-latin.woff2',
  b: HERE + 'fonts/inter-latin.woff2',
  m: HERE + 'fonts/jetbrains-mono-latin.woff2',
}
// Comando do fonttools; localmente dá para usar SUBSET="uv run --with fonttools --with brotli pyftsubset"
const SUBSET = (process.env.SUBSET || 'pyftsubset').split(' ')
// Com --only, só os cards listados são gravados
export const ONLY = new Set((process.argv.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean))
export const C = { bg:'#0B0A0F', panel:'#141219', hover:'#1E1B25', line:'#2B2833', dim:'#4A4652', meta:'#8C8893', body:'#B9B5BF',
  p9:'#241046', p7:'#4A16A8', p6:'#6420D6', p5:'#7C2CF5', p4:'#A773FF', p3:'#C4A1FF', white:'#F4F2FA', y9:'#2E2A06', yel:'#F7E733', pink:'#FF4FA8', grid:'#16131D' }
export const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
export const img = f => 'data:image/jpeg;base64,' + nfs.readFileSync(HERE + 'img/' + f).toString('base64')
export const chamfer = (x,y,w,h,c=16) => `M${x+c},${y}H${x+w}V${y+h-c}L${x+w-c},${y+h}H${x}V${y+c}Z`
export const wrap = (s, n) => { const out=[]; let cur=''; for (const w of s.split(' ')) { if ((cur+' '+w).trim().length > n) { out.push(cur); cur=w } else cur=(cur+' '+w).trim() } out.push(cur); return out }
export const fmt = n => n.toLocaleString('en-US')
export const md = s => new Date(s+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})

// texto: família d (Tektur), b (Inter), m (mono)
export const T = (x,y,fam,fs,fill,txt,attrs='') => `<text x="${x}" y="${y}" class="${fam}" font-size="${fs}" fill="${fill}" ${attrs}>${esc(txt)}</text>`

// embute as três famílias recortadas pelos caracteres do card
export function svg(out, name, w, h, alt, css, body) {
  if (ONLY.size && !ONLY.has(name)) return 0
  const txt = (body.match(/>([^<]+)</g)||[]).join('').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"')
  const chars = [...new Set(txt + ' 0123456789')].join('')
  const used = { d: /class="d"/.test(body), b: /class="b"/.test(body), m: /class="m"/.test(body) }
  let faces = ''
  for (const [k, file] of Object.entries(FONTS)) {
    if (!used[k]) continue
    const tmp = `${out}/.${name}-${k}.woff2`
    execFileSync(SUBSET[0], [...SUBSET.slice(1), file, `--text=${chars}`, '--flavor=woff2', `--output-file=${tmp}`, '--layout-features=kern', '--no-hinting', '--desubroutinize', '--name-IDs=', '--drop-tables+=FFTM,PfEd'], { stdio: ['ignore','ignore','ignore'] })
    faces += `@font-face{font-family:${k.toUpperCase()}F;src:url(data:font/woff2;base64,${nfs.readFileSync(tmp).toString('base64')}) format('woff2')}`
    nfs.unlinkSync(tmp)
  }
  const base = `.d{font-family:DF,"Arial Narrow",sans-serif;font-weight:700}.b{font-family:BF,system-ui,sans-serif}.m{font-family:MF,ui-monospace,monospace;white-space:pre}text{white-space:pre}`
  const s = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${esc(alt)}</title><style>${faces}${base}${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>${body}</svg>`
  nfs.writeFileSync(`${out}/${name}.svg`, s)
  return s.length
}

export const LEVEL = { NONE:0, FIRST_QUARTILE:1, SECOND_QUARTILE:2, THIRD_QUARTILE:3, FOURTH_QUARTILE:4 }
