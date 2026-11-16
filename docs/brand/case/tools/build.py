"""Compose editable brand applications; preserve the exact approved logo paths."""
import base64
import importlib.util
import json
import re
import shutil
import xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
FINAL = ROOT.parent / 'final'
NS = '{http://www.w3.org/2000/svg}'
spec = importlib.util.spec_from_file_location('brand', FINAL / 'tools/build.py')
brand = importlib.util.module_from_spec(spec)
spec.loader.exec_module(brand)

def data(path, mime):
    return f'data:{mime};base64,' + base64.b64encode(path.read_bytes()).decode()

def logo(x, y, w, variant='preto', symbol=False):
    return brand.mark_at(x, y, w, variant, 'simbolo' if symbol else 'horizontal')

def text(x, y, value, size=32, fill='#0F172A', anchor='start', family='Bricolage', weight=600):
    return f'<text x="{x}" y="{y}" fill="{fill}" font-family="{family}" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}">{value}</text>'

def save(name, body, w=1448, h=1086):
    fonts = ''.join(f'@font-face{{font-family:{family};src:url({data(FINAL/"fonts"/file,"font/woff2")});font-weight:200 800}}' for family,file in [('Bricolage','bricolage.woff2'),('Manrope','manrope.woff2')])
    if '<text' not in body:fonts=''
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="Chama — {name}"><style>{fonts}</style>{body}</svg>'
    (ROOT/'assets/graphics'/f'{name}.svg').write_text(svg)

def photo(name):
    p = ROOT/'assets/photos'/f'{name}.webp'
    return f'<image href="{data(p,"image/webp")}" width="1448" height="1086" preserveAspectRatio="xMidYMid slice"/>'

def main():
    photos = ROOT/'assets/photos'
    for p in list(photos.glob('*.png')) + list(photos.glob('*.jpg')):
        image = Image.open(p).convert('RGB')
        image.thumbnail((1800,1800))
        image.save(p.with_suffix('.webp'), quality=92, method=6)
    save('camiseta', photo('camiseta-restaurado') + f'<g opacity=".93">{logo(604,285,240,"branco")}</g>')
    save('bolsa', photo('bolsa-restaurado') + logo(524,420,400) + text(724,595,'A conversa começa aqui.',28,anchor='middle'))
    save('balcao', photo('balcao-restaurado') + logo(560,365,326,'colorido') + text(557,565,'Precisou?',53) + text(557,628,'Chama.',53) + text(558,748,'O bairro está perto.',22,family='Manrope',weight=500) + '<path d="M558 790H884" stroke="#134E4A" stroke-width="2"/>')
    save('vitrine', photo('vitrine-restaurado') + text(720,356,'GENTE DO BAIRRO',24,anchor='middle',family='Manrope',weight=700) + logo(500,402,440) + text(720,614,'AQUI A GENTE CHAMA.',27,anchor='middle',family='Manrope',weight=700))
    # Two supporting graphic families. These are backgrounds, never replacement logos.
    curves=''.join(f'<path d="M{140+i*62} 960 C{140+i*62} 620 {640+i*62} 550 {640+i*62} 220 C{640+i*62} 120 {590+i*62} 55 {555+i*62} 0" fill="none" stroke="#A7C4B5" stroke-width="2"/>' for i in range(15))
    save('grafismo-encontro','<rect width="1448" height="1086" fill="#134E4A"/>'+curves)
    blocks=''.join(f'<g transform="translate({x} {y}) scale(.9)">{brand.symbol_body("teal")}</g>' for y in [-110,155,420,685,950] for x in [-90,175,440,705,970,1235])
    save('padrao-chama','<rect width="1448" height="1086" fill="#1C1C1C"/>'+blocks)
    concrete=photo('parede-v21')
    # Posters are native artwork with embedded fonts and editable text.
    shadow='<defs><filter id="paper-shadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="8" dy="16" stdDeviation="12" flood-opacity=".24"/></filter></defs>'
    left='<rect width="510" height="755" fill="#EA580C"/>'+logo(40,42,200)+text(40,285,'O bairro',91)+text(40,380,'chama.',91)+logo(300,456,175,'preto',True)+text(40,695,'Gente perto. Conversa aberta.',22,family='Manrope',weight=600)
    right='<rect width="510" height="755" fill="#134E4A"/>'+logo(40,42,200,'reverso')+text(40,282,'É daqui.',88,'#FEF3C7')+text(40,378,'É de perto.',78,'#FEF3C7')+text(40,692,'O encontro começa numa conversa.',19,'#FEF3C7',family='Manrope',weight=500)
    right+='<defs><clipPath id="poster-teal-clip"><rect width="510" height="755"/></clipPath></defs><g clip-path="url(#poster-teal-clip)"><g opacity=".26" transform="translate(-280 220)">'+curves+'</g></g>'
    save('cartazes',concrete+shadow+f'<g filter="url(#paper-shadow)" transform="translate(155 160) rotate(-4 255 378)">{left}</g><g filter="url(#paper-shadow)" transform="translate(776 150) rotate(3 255 378)">{right}</g>')
    for name,body in [('cartaz-laranja',left),('cartaz-teal',right)]:save(name,body,510,755)
    posts=[('<rect width="360" height="450" fill="#EA580C"/>'+logo(26,25,155)+text(26,200,'A loja',66)+text(26,271,'chama.',66)+text(26,407,'A conversa continua.',19,family='Manrope')),('<rect width="360" height="450" fill="#134E4A"/>'+logo(26,25,155,'reverso')+text(26,205,'Perto faz',53,'#FEF3C7')+text(26,270,'diferença.',53,'#FEF3C7')+logo(246,325,80,'branco',True)),('<rect width="360" height="450" fill="#242424"/>'+logo(26,25,155,'reverso')+text(26,194,'O contexto',48,'#F5F5F5')+text(26,254,'certo.',65,'#F5F5F5')+text(26,406,'Uma conversa de cada vez.',17,'#B5B5B5',family='Manrope'))]
    social='<rect width="1448" height="1086" fill="#1C1C1C"/>'+shadow
    for i,(x,y,a) in enumerate([(100,310,-6),(545,260,0),(980,310,6)]):
        social+=f'<g filter="url(#paper-shadow)" transform="translate({x} {y}) rotate({a} 180 225)">{posts[i]}</g>'
        save(f'post-{i+1}',posts[i],360,450)
    save('posts',social)
    app=FINAL/'aplicacoes';app.mkdir(exist_ok=True)
    for old in ['simbolo-anterior.svg','celular-base.webp','tablet-base.webp','celular-v21.webp','tablet-v21.webp']:(app/old).unlink(missing_ok=True)
    for p in (ROOT/'assets/graphics').glob('*.svg'):
        if p.name!='simbolo-anterior.svg':shutil.copyfile(p,app/p.name)
    shutil.copytree(ROOT/'components',app/'components',dirs_exist_ok=True)
    for name in ['celular-restaurado.webp','tablet-restaurado.webp']:shutil.copyfile(photos/name,app/name)
    content=(ROOT/'index.html').read_text()
    devices=re.findall(r'<device-mockup\b.*?</device-mockup>',content,flags=re.S)
    devices='\n'.join(devices).replace('assets/photos/','').replace('../final/','../')
    demo='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chama — mockups digitais</title><link rel="stylesheet" href="components/devices.css"><script type="module" src="components/device-mockup.js"></script><style>@font-face{font-family:Manrope;src:url(../fonts/manrope.woff2)}body{margin:0;background:#121212}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,500px),1fr));gap:20px}h1{color:#F5F5F5;font:24px Manrope;padding:20px}</style></head><body><h1>Chama — mockups digitais</h1><main>'+devices+'</main></body></html>'
    (app/'mockups-digitais.html').write_text(demo)
    make_ui_guide()
    print('Nine AI photographs optimized; applications and dark UI guide exported.')


def make_ui_guide():
    tokens=json.loads((FINAL/'tokens/ui-dark.json').read_text())
    kebab=lambda value:re.sub(r'([A-Z])',lambda m:'-'+m[1].lower(),value)
    css='.chama-ui-dark{color-scheme:dark;'+''.join('--chama-ui-'+kebab(k)+':'+v+';' for k,v in tokens['roles'].items())+'}\n'
    (FINAL/'tokens/ui-dark.css').write_text(css)
    def lum(h):
        c=[int(h[i:i+2],16)/255 for i in (1,3,5)]
        c=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in c]
        return sum(a*b for a,b in zip(c,[.2126,.7152,.0722]))
    pairs=[('textPrimary','background',4.5),('textSecondary','surface',4.5),('actionText','actionBackground',4.5),('actionText','actionHover',4.5),('actionText','actionPressed',4.5),('borderControl','surface',3),('focus','background',3),('supportText','supportBackground',4.5)]+[(s,'surface',4.5) for s in ['success','warning','error','info']]
    checks=[]
    for fg,bg,minimum in pairs:
        a,b=sorted([lum(tokens['roles'][fg]),lum(tokens['roles'][bg])]);ratio=(b+.05)/(a+.05)
        assert ratio>=minimum,(fg,bg,ratio)
        checks.append({'foreground':fg,'background':bg,'ratio':round(ratio,2),'minimum':minimum})
    (FINAL/'tokens/ui-dark-contrastes.json').write_text(json.dumps({'mode':'dark','pairs':checks},indent=2)+'\n')
    (FINAL/'style-guide.css').write_text((ROOT/'styles.css').read_text().replace('../final/',''))
    guide=(ROOT/'components/guide.html').read_text().replace('../final/','')
    html='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chama — style guide escuro 2.1</title><link rel="stylesheet" href="style-guide.css"><link rel="stylesheet" href="tokens/ui-dark.css"><link rel="stylesheet" href="aplicacoes/components/guide.css"><script type="module" src="aplicacoes/components/guide.js"></script></head><body><header class="wrap" style="padding-top:40px"><h1>Chama · guia escuro</h1></header><main>'+guide+'</main></body></html>'
    (FINAL/'style-guide.html').write_text(html)
    manifest=json.loads((FINAL/'manifest.json').read_text());manifest.update({'version':'2.1.1','interface_mode':'dark-reference','photography':'AI only; six restored mockups and three retained editorial/texture images','apps_modified':False})
    (FINAL/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')

if __name__ == '__main__':main()
