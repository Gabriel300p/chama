"""One refinement of C, kept separate from the v1 kit pending visual choice."""

import copy
import hashlib
import json
import shutil
import xml.etree.ElementTree as ET
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.svgLib.path import parse_path


ROOT=Path(__file__).resolve().parents[1]
FINAL=ROOT.parent/'final'
NS='http://www.w3.org/2000/svg'
ET.register_namespace('',NS)
ORANGE='#EA580C'
LIGHT='#F5A261'
NAVY='#0F172A'
CREAM='#FEF3C7'
TEAL='#134E4A'

# The bottom indentation is part of this single closed contour, not a painted hole.
OUTER='M108 18 C146 27 176 58 190 92 C209 140 201 181 175 209 C164 220 151 228 137 232 C151 208 155 188 149 169 C145 156 139 147 130 140 C129 159 124 173 115 180 C105 187 95 187 87 180 C83 196 84 211 91 225 C67 216 53 194 53 168 C53 140 67 119 81 98 C100 70 119 48 108 18 Z'
LAYER='M108 18 C119 48 100 70 81 98 C67 119 53 140 53 168 C53 194 67 216 91 225 C84 211 83 196 87 180 C97 187 109 183 116 169 C100 166 94 155 98 142 C104 120 128 108 130 87 C133 68 122 39 108 18 Z'


def bounds(path):
    pen=BoundsPen(None);parse_path(path,pen);return pen.bounds


def symbol(variant):
    fill={'branco':'#FFFFFF','preto':'#000000','teal':TEAL}.get(variant,ORANGE)
    body=f'<path fill="{fill}" d="{OUTER}"/>'
    if variant=='colorido':
        body+=f'<defs><clipPath id="flame-body"><path d="{OUTER}"/></clipPath></defs><path fill="{LIGHT}" d="{LAYER}" clip-path="url(#flame-body)"/>'
    return body


def svg(body,w,h,label):
    return f'<svg xmlns="{NS}" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{label}">{body}</svg>'


def main():
    for folder in ['assets','fonts','previews']:(ROOT/folder).mkdir(parents=True,exist_ok=True)
    for file in ['bricolage.woff2','manrope.woff2','BricolageGrotesque-OFL.txt','Manrope-OFL.txt']:
        shutil.copyfile(FINAL/'fonts'/file,ROOT/'fonts'/file)
    source=ET.parse(FINAL/'source/logo-c.svg').getroot()
    word=source[-1]
    word_scale=.1954132
    xmin,ymin,xmax,ymax=bounds(word.attrib['d'])
    word_top=207-ymax*word_scale;word_bottom=207-ymin*word_scale
    word_height=word_bottom-word_top
    old_box=bounds(ET.parse(FINAL/'source/simbolo-c.svg').getroot()[0].attrib['d'])
    old_height=(old_box[3]-old_box[1])*.84
    box=bounds(OUTER)
    icon_height=word_height*1.1
    factor=icon_height/(box[3]-box[1])
    word_left=xmin*word_scale+224.937
    gap=word_height/4
    tx=word_left-gap-box[2]*factor
    ty=(word_top+word_bottom)/2-3-(box[1]+box[3])/2*factor
    width=float(source.attrib['viewBox'].split()[2])
    hashes={}
    for variant in ['colorido','reverso','branco','preto','teal']:
        current=FINAL/'logos/svg'/f'chama-horizontal-{variant}.svg'
        shutil.copyfile(current,ROOT/'assets'/f'atual-logo-{variant}.svg')
        current_symbol=FINAL/'logos/svg'/f'chama-simbolo-{variant}.svg'
        shutil.copyfile(current_symbol,ROOT/'assets'/f'atual-simbolo-{variant}.svg')
        hashes[current.name]=hashlib.sha256(current.read_bytes()).hexdigest()
        new_word=copy.deepcopy(word)
        new_word.set('fill',{'reverso':CREAM,'branco':'#FFFFFF','preto':'#000000','teal':TEAL}.get(variant,NAVY))
        geometry_variant='colorido' if variant=='reverso' else variant
        body=f'<g transform="translate({tx:.7f} {ty:.7f}) scale({factor:.7f})">{symbol(geometry_variant)}</g>'+ET.tostring(new_word,encoding='unicode')
        (ROOT/'assets'/f'variacao-logo-{variant}.svg').write_text(svg(body,width,256,f'Chama — variação C com base aberta — {variant}'))
        (ROOT/'assets'/f'variacao-simbolo-{variant}.svg').write_text(svg(symbol(geometry_variant),256,256,f'Chama — símbolo com base aberta — {variant}'))
    metrics={'status':'awaiting_visual_choice','wordmark_unchanged':True,'palette_unchanged':True,'wordmark_visible_height':round(word_height,5),'old_symbol_visible_height':round(old_height,5),'new_symbol_visible_height':round(icon_height,5),'new_symbol_to_wordmark_height_ratio':1.1,'height_reduction_percent':round((1-icon_height/old_height)*100,2),'gap_to_wordmark_height_ratio':.25,'transform':{'translate':[tx,ty],'scale':factor},'silhouette_bounds':box,'baseline_asset_sha256':hashes,'reference':{'url':'https://dribbble.com/shots/4596931-Hotjar-Flame','observed_image_url':'https://cdn.dribbble.com/userupload/23005872/file/still-661ea8a9f6ae42d315c9c84b4f96aa77.gif?resize=400x0','source_limit':'Image inspected from the Dribbble search result; the exact shot-media binding was not independently established.','contributions':['ponta inclinada','curvas com movimento','respiro aberto na base'],'feedback':'Sim, contorno e respiro'}}
    (ROOT/'manifest.json').write_text(json.dumps(metrics,ensure_ascii=False,indent=2)+'\n')
    html=(ROOT/'tools/template.html').read_text().replace('{{REDUCTION}}',str(round(metrics['height_reduction_percent'])))
    for bg,label,variant in [('creme','Colorida sobre creme','colorido'),('teal','Negativa sobre teal','branco'),('navy','Negativa sobre navy','branco')]:
        cells=''.join(f'<figure class="logo-cell {bg}"><img src="assets/{kind}-logo-{variant}.svg" alt="{name}: {label}"><figcaption>{name}</figcaption></figure>' for kind,name in [('atual','C atual'),('variacao','Variação mais leve')])
        html=html.replace('{{'+bg.upper()+'}}',cells)
    for kind,label in [('atual','C atual'),('variacao','Variação mais leve')]:
        sizes=''.join(f'<figure><img src="assets/{kind}-simbolo-{'teal' if size<32 else 'colorido'}.svg" width="{size}" height="{size}" alt="{label} com {size} pixels"><figcaption>{size} px</figcaption></figure>' for size in [16,24,32,48])
        html=html.replace('{{SIZES_'+kind.upper()+'}}',sizes)
    (ROOT/'index.html').write_text(html)
    print(json.dumps({k:metrics[k] for k in ['height_reduction_percent','wordmark_visible_height','old_symbol_visible_height','new_symbol_visible_height']}))


if __name__=='__main__':main()
