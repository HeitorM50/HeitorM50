# Converte as fontes em traços: gera fonts/glifos.json, para o README não depender de fonte embutida.
# Uso: uv run --no-project --with fonttools --with brotli --with uharfbuzz python profile/glifos.py
import json,os,io
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
A=os.path.dirname(os.path.abspath(__file__))+'/fonts/'
CH=''.join(chr(c) for c in range(32,127))+'áàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ−’'
r={}
for k,arq,peso in(('b','big-shoulders',900),('g4','geologica',400),('g6','geologica',600)):
    f=TTFont(A+arq+'.woff2')
    if 'fvar' in f: f=instantiateVariableFont(f,{a.axisTag:(peso if a.axisTag=='wght' else 72 if a.axisTag=='opsz' else a.defaultValue) for a in f['fvar'].axes})
    f.flavor=None;b=io.BytesIO();f.save(b);h=hb.Font(hb.Face(b.getvalue()));e=1000/f['head'].unitsPerEm;gs=f.getGlyphSet();cm=f.getBestCmap();g={};ker={}
    def larg(t):
        q=hb.Buffer();q.add_str(t);q.guess_segment_properties();hb.shape(h,q,{'kern':True,'liga':False});return sum(p.x_advance for p in q.glyph_positions)
    for c in CH:
        if ord(c) not in cm: continue
        p=SVGPathPen(gs,ntos=lambda v:str(round(v)));gs[cm[ord(c)]].draw(TransformPen(p,(e,0,0,-e,0,0)));g[c]=[round(larg(c)*e,1),p.getCommands()]
    for x in g:
        for y in g:
            d=round((larg(x+y)-larg(x)-larg(y))*e)
            if abs(d)>2: ker[x+y]=d
    r[k]={'g':g,'k':ker}
json.dump(r,open(A+'glifos.json','w'),ensure_ascii=False,separators=(',',':'))
print({k:(len(v['g']),len(v['k'])) for k,v in r.items()})
