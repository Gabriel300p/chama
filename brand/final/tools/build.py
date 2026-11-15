"""Build Chama v1 from the exact C artwork selected by Gabriel."""

import base64
import copy
import hashlib
import html
import json
import re
import xml.etree.ElementTree as ET
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageCms
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.graphics import renderPDF
from reportlab.lib.colors import CMYKColor, Color
from svglib.svglib import svg2rlg


ROOT = Path(__file__).resolve().parents[1]
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
COLORS = {
    'laranja': '#EA580C', 'teal': '#134E4A', 'salvia': '#A7C4B5',
    'creme': '#FEF3C7', 'slate': '#334155', 'navy': '#0F172A',
    'laranja-luz': '#F5A261',
}
LABELS = {'laranja':'Laranja', 'teal':'Teal', 'salvia':'Sálvia', 'creme':'Creme', 'slate':'Slate', 'navy':'Navy', 'laranja-luz':'Laranja-luz'}
PROFILE_PATH = Path('/usr/share/color/icc/ghostscript/default_cmyk.icc')
TRANSFORM = ImageCms.buildTransformFromOpenProfiles(ImageCms.createProfile('sRGB'), ImageCms.getOpenProfile(str(PROFILE_PATH)), 'RGB', 'CMYK')
HORIZONTAL = ET.parse(ROOT / 'source/logo-c.svg').getroot()
SYMBOL = ET.parse(ROOT / 'source/simbolo-c.svg').getroot()
ASSETS = []


def svg(body, width, height, title):
    return f'<svg xmlns="{NS}" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-label="{html.escape(title)}">{body}</svg>'


def children(root):
    return ''.join(ET.tostring(child, encoding='unicode') for child in root)


def recolor(body, variant):
    element = ET.fromstring(f'<g xmlns="{NS}">{body}</g>')
    for node in element.iter():
        if 'fill' not in node.attrib:
            continue
        if variant in ['preto', 'branco', 'teal']:
            node.set('fill', {'preto':'#000000', 'branco':'#FFFFFF', 'teal':COLORS['teal']}[variant])
        elif variant == 'reverso' and node.attrib['fill'].upper() == COLORS['navy']:
            node.set('fill', COLORS['creme'])
    return ET.tostring(element, encoding='unicode')


def symbol_body(variant='colorido'):
    return recolor(children(SYMBOL), variant)


def logo_body(variant='colorido'):
    return recolor(children(HORIZONTAL), variant)


def svg_size(markup):
    return [float(value) for value in ET.fromstring(markup).attrib['viewBox'].split()][2:]


def mark_at(x, y, width, variant='colorido', kind='horizontal'):
    if kind == 'simbolo':
        body, native = symbol_body(variant), 256
    else:
        body, native = logo_body(variant), float(HORIZONTAL.attrib['viewBox'].split()[2])
    return f'<g transform="translate({x} {y}) scale({width/native:.8f})">{body}</g>'


def cmyk(rgb):
    if rgb.upper() == '#000000':
        return (0, 0, 0, 255)
    if rgb.upper() == '#FFFFFF':
        return (0, 0, 0, 0)
    return ImageCms.applyTransform(Image.new('RGB', (1,1), rgb), TRANSFORM).getpixel((0,0))


def convert_drawing(node):
    for prop in ['fillColor', 'strokeColor']:
        color = getattr(node, prop, None)
        if isinstance(color, Color) and not isinstance(color, CMYKColor):
            rgb = '#'+''.join(f'{round(channel*255):02X}' for channel in (color.red,color.green,color.blue))
            values = cmyk(rgb)
            setattr(node, prop, CMYKColor(*(value/255 for value in values), alpha=color.alpha))
    for child in getattr(node, 'contents', []):
        convert_drawing(child)


def pdf_export(source, destination, print_reference=False):
    drawing = svg2rlg(str(source))
    if print_reference:
        convert_drawing(drawing)
    renderPDF.drawToFile(drawing, str(destination), title=f'Chama v1 — {source.stem}', author='Chama')


def make_logos():
    width = float(HORIZONTAL.attrib['viewBox'].split()[2])
    for variant in ['colorido', 'reverso', 'preto', 'branco', 'teal']:
        word = copy.deepcopy(HORIZONTAL[-1])
        word_body = recolor(ET.tostring(word, encoding='unicode'), variant)
        word_width = width - 232 - 28
        factor = 360/word_width
        vertical = f'<g transform="translate(76 12)">{symbol_body(variant)}</g><g transform="translate({30-232*factor:.7f} {302-68*factor:.7f}) scale({factor:.7f})">{word_body}</g>'
        for kind, body, w, h in [
            ('horizontal',logo_body(variant),width,256),
            ('vertical',vertical,420,430),
            ('simbolo',symbol_body(variant),256,256),
        ]:
            name = f'chama-{kind}-{variant}'
            source = ROOT / 'logos/svg' / f'{name}.svg'
            source.write_text(svg(body,w,h,f'Chama — {kind} — {variant}'))
            pdf_export(source,ROOT/'logos/pdf'/f'{name}.pdf')
            pdf_export(source,ROOT/'logos/impressao-cmyk'/f'{name}.pdf',True)
            sizes = [800,1600] if kind=='horizontal' else ([420,840] if kind=='vertical' else [256,512])
            ASSETS.append({'name':name,'kind':kind,'variant':variant,'width':w,'height':h,'png_widths':sizes})
    micro_orange = symbol_body('preto').replace('#000000',COLORS['laranja'])
    ROOT.joinpath('icones/favicon.svg').write_text(svg(micro_orange,256,256,'Chama'))
    ROOT.joinpath('icones/simbolo-micro.svg').write_text(svg(symbol_body('teal'),256,256,'Chama — micro, 16 a 24 px'))
    for name,color in [('avatar-teal',COLORS['teal']),('avatar-creme',COLORS['creme'])]:
        avatar = f'<rect width="512" height="512" fill="{color}"/>'+mark_at(41,41,430,kind='simbolo')
        ROOT.joinpath('icones',f'{name}.svg').write_text(svg(avatar,512,512,'Chama — avatar'))
    icon = f'<rect width="512" height="512" rx="100" fill="{COLORS["creme"]}"/>'+mark_at(41,41,430,kind='simbolo')
    ROOT.joinpath('icones/apple-touch-icon.svg').write_text(svg(icon,512,512,'Chama — ícone para dispositivos'))


@lru_cache(maxsize=16)
def font_at(family,weight):
    filename = 'BricolageGrotesque-Variable.ttf' if family=='Bricolage' else 'Manrope-Variable.ttf'
    axes = {'wght':weight}
    if family == 'Bricolage':
        axes.update(opsz=24,wdth=100)
    return instantiateVariableFont(TTFont(ROOT/'fonts'/filename),axes,inplace=False)


def text(value,x,y,size,weight=400,family='Manrope',fill=None,outlined=False,tracking=0):
    fill = fill or COLORS['navy']
    if not outlined:
        return f'<text x="{x}" y="{y}" fill="{fill}" font-family="{family}" font-size="{size}" font-weight="{weight}" letter-spacing="{tracking}" style="font-kerning:none;font-optical-sizing:none;font-variation-settings:\'opsz\' 24">{html.escape(value)}</text>'
    font=font_at(family,weight);glyphs=font.getGlyphSet();cmap=font.getBestCmap()
    pen=SVGPathPen(glyphs);advance=0;units=font['head'].unitsPerEm
    for character in value:
        glyph=glyphs[cmap[ord(character)]]
        glyph.draw(TransformPen(pen,(1,0,0,1,advance,0)))
        advance += glyph.width + tracking*units/size
    scale=size/units
    return f'<path fill="{fill}" transform="translate({x} {y}) scale({scale} {-scale})" d="{pen.getCommands()}"/>'


def font_style():
    return '<style>'+''.join(f'@font-face{{font-family:{family};src:url(data:font/woff2;base64,{base64.b64encode((ROOT/"fonts"/file).read_bytes()).decode()}) format("woff2");font-weight:200 800;}}' for family,file in [('Bricolage','bricolage.woff2'),('Manrope','manrope.woff2')])+'</style>'


def make_templates():
    for outlined in [False,True]:
        def t(value,x,y,size,weight=400,family='Manrope',fill=None,tracking=0):
            return text(value,x,y,size,weight,family,fill,outlined,tracking)
        post = f'<rect width="1080" height="1350" fill="{COLORS["laranja"]}"/>'+mark_at(66,63,300,'preto')
        post += t('PERTO DE QUEM FAZ.',733,120,18,600)
        for value,y in [('A loja chama.',505),('A conversa',635),('continua.',765)]:
            post += t(value,80,y,110,680,'Bricolage',tracking=-3)
        post += t('Um pedido de retorno.',80,1190,28)
        post += t('Contexto para a próxima ligação.',80,1232,28)
        post += f'<g opacity=".16">{mark_at(828,1088,165,"preto","simbolo")}</g>'
        slide = f'<rect width="1920" height="1080" fill="{COLORS["teal"]}"/>'+mark_at(98,68,320,'reverso')
        slide += t('01 / PRODUTO',1570,136,21,500,fill=COLORS['creme'])
        for value,y in [('Uma ligação.',470),('O contexto certo.',605)]:
            slide += t(value,110,y,116,680,'Bricolage',COLORS['creme'],-2)
        slide += t('A loja pede retorno. O entregador vê o contexto e liga.',115,741,32,fill=COLORS['creme'])
        slide += f'<rect x="110" y="927" width="1700" height="6" fill="{COLORS["salvia"]}"/>'
        slide += t('LOJA / ENTREGADOR',115,1000,18,500,fill=COLORS['creme'])
        slide += t('CHAMA',1740,1000,18,500,fill=COLORS['creme'])
        suffix='contornos' if outlined else 'editavel'
        for name,body,w,h in [('post',post,1080,1350),('slide',slide,1920,1080)]:
            source=ROOT/'modelos'/f'{name}-{suffix}.svg'
            source.write_text(svg(('' if outlined else font_style())+body,w,h,f'Chama — modelo de {name} — {suffix}'))
            if outlined:
                pdf_export(source,ROOT/'modelos'/f'{name}-digital.pdf')
                pdf_export(source,ROOT/'modelos'/f'{name}-cmyk-referencia.pdf',True)


def relative_luminance(value):
    channels=[int(value[i:i+2],16)/255 for i in (1,3,5)]
    return sum((v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4)*weight for v,weight in zip(channels,[.2126,.7152,.0722]))


def make_tokens():
    roles={'laranja':'Principal; ações com texto navy','teal':'Apoio e fundos escuros','salvia':'Áreas de apoio e detalhes','creme':'Fundo acolhedor','slate':'Texto secundário','navy':'Texto principal','laranja-luz':'Somente camada da chama'}
    palette=[]
    for name,value in COLORS.items():
        channels=[int(value[i:i+2],16) for i in (1,3,5)]
        palette.append({'id':name,'name':LABELS[name],'hex':value,'rgb':channels,'cmyk_reference':list(round(v/255*100) for v in cmyk(value)),'role':roles[name]})
    contrasts=[]
    for fg,bg in [('navy','laranja'),('navy','creme'),('teal','creme'),('slate','creme'),('teal','salvia')]:
        low,high=sorted([relative_luminance(COLORS[fg]),relative_luminance(COLORS[bg])])
        contrasts.append({'foreground':fg,'background':bg,'ratio':round((high+.05)/(low+.05),2),'normal_text_AA':True})
    tokens={'version':'1.0.0','colors':COLORS,'typography':{'display':{'family':'Bricolage Grotesque','weight':680,'optical_size':24},'body':{'family':'Manrope','weight':400,'size_px':16,'line_height':1.5},'logo':'Arte vetorial própria; os dois a não pertencem à fonte distribuída.'},'minimum_sizes':{'symbol_monochrome_px':16,'symbol_color_px':32,'horizontal_px':120,'vertical_px':100,'symbol_monochrome_mm':4,'symbol_color_mm':8,'horizontal_mm':30,'vertical_mm':25},'clearspace':'1/4 da altura visível da chama, em todos os lados.'}
    (ROOT/'tokens/cores.json').write_text(json.dumps(palette,ensure_ascii=False,indent=2)+'\n')
    (ROOT/'tokens/tokens.json').write_text(json.dumps(tokens,ensure_ascii=False,indent=2)+'\n')
    css=':root {\n'+''.join(f'  --chama-brand-{key}: {value};\n' for key,value in COLORS.items())+'  --chama-font-display: "Bricolage Grotesque", sans-serif;\n  --chama-font-body: "Manrope", sans-serif;\n}\n'
    (ROOT/'tokens/tokens.css').write_text(css)
    profile={'name':ImageCms.getProfileName(str(PROFILE_PATH)).strip(),'sha256':hashlib.sha256(PROFILE_PATH.read_bytes()).hexdigest(),'input':'sRGB','intent':'Perceptual (0)','black_monochrome':'0/0/0/100 K','note':'Conversões de referência. A gráfica deve usar seu perfil de saída para produção; os PDFs não são certificados PDF/X.'}
    (ROOT/'tokens/contrastes.json').write_text(json.dumps({'pairs':contrasts,'excluded_normal_text':['branco sobre laranja: 3,56:1','teal sobre laranja: 2,66:1']},ensure_ascii=False,indent=2)+'\n')
    (ROOT/'tokens/impressao.json').write_text(json.dumps(profile,ensure_ascii=False,indent=2)+'\n')
    return palette,contrasts,profile


def make_guide(palette,contrasts,profile):
    swatches=''.join(f'<div class="swatch" style="background:{p["hex"]};color:{COLORS["creme"] if p["id"] in ["teal","slate","navy"] else COLORS["navy"]}"><strong>{p["name"]}</strong><code>{p["hex"]}</code><span>{p["role"]}</span></div>' for p in palette)
    color_rows=''.join(f'<tr><th>{p["name"]}</th><td>{p["hex"]}</td><td>{" / ".join(map(str,p["rgb"]))}</td><td>{" / ".join(map(str,p["cmyk_reference"]))}</td></tr>' for p in palette)
    contrast_rows=''.join(f'<tr><td>{LABELS[p["foreground"]]} / {LABELS[p["background"]]}</td><td>{p["ratio"]:.2f}:1</td><td>AA · texto normal</td></tr>' for p in contrasts)
    template=(ROOT/'tools/guide-template.html').read_text()
    for key,value in {'SWATCHES':swatches,'COLOR_ROWS':color_rows,'CONTRAST_ROWS':contrast_rows,'PROFILE':html.escape(profile['name'])}.items():
        template=template.replace('{{'+key+'}}',value)
    (ROOT/'index.html').write_text(template)


def main():
    for folder in ['logos/svg','logos/pdf','logos/impressao-cmyk','logos/png','icones','modelos','tokens','previews']:
        (ROOT/folder).mkdir(parents=True,exist_ok=True)
    for family,file in [('bricolage','BricolageGrotesque-Variable.ttf'),('manrope','Manrope-Variable.ttf')]:
        font=TTFont(ROOT/'fonts'/file);font.flavor='woff2';font.save(ROOT/'fonts'/f'{family}.woff2')
    make_logos(); print('15 SVG logos and 30 vector PDFs generated.',flush=True)
    make_templates(); print('Editable templates and outlined companions generated.',flush=True)
    palette,contrasts,profile=make_tokens();make_guide(palette,contrasts,profile)
    manifest={'version':'1.0.0','selected_direction':'C — Assinatura','selection_evidence':'Gabriel: Gostei da C.','palette':COLORS,'logo_font':{'base':'Bricolage Grotesque','weight':680,'opsz':24,'custom_glyphs':'dois a de um andar, somente no letreiro vetorial'},'assets':ASSETS,'source_sha256':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in (ROOT/'source').glob('*.svg')},'print_profile':profile}
    (ROOT/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    print('Guide source, palette, contrast report and tokens generated.',flush=True)


if __name__=='__main__':
    main()
