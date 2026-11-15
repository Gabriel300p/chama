"""Build the three review proposals; approval is required before brand/final."""

import hashlib
import html
import json
import shutil
import urllib.request
from functools import lru_cache
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont


ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT.parent / '.work' / 'revisao-06'
PALETTE = {
    'laranja': '#EA580C', 'teal': '#134E4A', 'salvia': '#A7C4B5',
    'creme': '#FEF3C7', 'slate': '#334155', 'navy': '#0F172A',
}
LIGHT_ORANGE = '#F5A261'
PROPOSALS = [
    {
        'id': 'a', 'name': 'Presença', 'font': 'bricolage', 'weight': 700,
        'family': 'Bricolage Grotesque', 'custom': False,
        'description': 'Chama compacta, duas pontas e letreiro firme. A camada interna acompanha o contorno e mantém uma massa contínua.',
        'outer': 'M134 12 C151 38 160 64 151 87 C148 96 143 104 137 112 C155 101 170 78 177 59 C204 88 225 121 225 158 C225 209 185 242 132 242 C80 242 40 209 40 163 C40 124 63 99 88 68 C109 43 125 23 134 12 Z',
        'inner': 'M134 12 C151 38 160 64 151 87 C140 113 119 129 109 148 C123 137 135 123 140 112 C155 132 164 148 164 166 C164 193 144 211 116 211 C76 211 43 189 40 163 C40 124 63 99 88 68 C109 43 125 23 134 12 Z',
        'detail': 'Peso 700 · tamanho óptico 24 · proporção original',
    },
    {
        'id': 'b', 'name': 'Proximidade', 'font': 'gabarito', 'weight': 800,
        'family': 'Gabarito', 'custom': False,
        'description': 'Base mais circular e letreiro acolhedor. A chama é mais baixa e larga, com transições suaves entre os dois movimentos.',
        'outer': 'M130 22 C148 45 158 68 150 91 C147 102 139 113 133 120 C151 111 168 91 178 70 C205 98 230 126 230 163 C230 211 188 242 134 242 C80 242 35 211 35 165 C35 133 53 107 80 80 C101 59 120 36 130 22 Z',
        'inner': 'M130 22 C148 45 158 68 150 91 C139 118 115 134 106 151 C120 145 133 132 138 121 C153 137 163 152 163 170 C163 194 142 211 114 211 C73 211 38 191 35 165 C35 133 53 107 80 80 C101 59 120 36 130 22 Z',
        'detail': 'Peso 800 · curvas abertas · composição mais circular',
    },
    {
        'id': 'c', 'name': 'Assinatura', 'font': 'bricolage', 'weight': 680,
        'family': 'Bricolage + desenho do a', 'custom': True,
        'description': 'Chama mais vertical e letreiro com dois “a” desenhados para a marca. O ritmo mais fechado aproxima símbolo e nome.',
        'outer': 'M133 8 C151 36 158 61 149 88 C146 98 141 107 136 115 C152 105 166 83 173 64 C198 94 218 128 218 164 C218 212 182 245 134 245 C85 245 48 212 48 166 C48 130 66 103 88 75 C110 47 124 22 133 8 Z',
        'inner': 'M133 8 C151 36 158 61 149 88 C140 114 121 133 112 151 C125 140 135 128 140 116 C153 136 160 153 160 171 C160 196 143 214 120 214 C84 214 51 194 48 166 C48 130 66 103 88 75 C110 47 124 22 133 8 Z',
        'detail': 'Peso base 680 · “a” exclusivo de um andar · espaçamento próprio',
    },
]


def svg(body, width=256, height=256, title='Chama — proposta para revisão'):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" role="img" aria-label="{html.escape(title)}">{body}</svg>'


def symbol(proposal, mono=None):
    body = f'<path fill="{mono or PALETTE["laranja"]}" d="{proposal["outer"]}"/>'
    if mono is None:
        body += f'<path fill="{LIGHT_ORANGE}" d="{proposal["inner"]}"/>'
    return body


def custom_a(pen):
    pen.moveTo((248, -14))
    pen.curveTo((110, -14), (24, 91), (24, 260))
    pen.curveTo((24, 430), (112, 539), (248, 539))
    pen.curveTo((310, 539), (361, 517), (395, 476))
    pen.lineTo((395, 526)); pen.lineTo((506, 526)); pen.lineTo((506, 0))
    pen.lineTo((395, 0)); pen.lineTo((395, 52))
    pen.curveTo((358, 10), (309, -14), (248, -14)); pen.closePath()
    pen.moveTo((262, 110))
    pen.curveTo((343, 110), (392, 168), (392, 263))
    pen.curveTo((392, 359), (344, 416), (262, 416))
    pen.curveTo((181, 416), (137, 358), (137, 263))
    pen.curveTo((137, 168), (182, 110), (262, 110)); pen.closePath()


@lru_cache(maxsize=3)
def wordmark(ident):
    proposal = next(item for item in PROPOSALS if item['id'] == ident)
    font = TTFont(WORK / f'{proposal["font"]}.ttf')
    axes = {'wght': proposal['weight']}
    if proposal['font'] == 'bricolage':
        axes.update(opsz=24, wdth=100)
    font = instantiateVariableFont(font, axes, inplace=False)
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap()
    pen = SVGPathPen(glyphs)
    bounds = BoundsPen(glyphs)
    advance = 0
    tracking = -18 if proposal['custom'] else -8
    for char in 'chama':
        transform = (1, 0, 0, 1, advance, 0)
        for target in [pen, bounds]:
            transformed = TransformPen(target, transform)
            if proposal['custom'] and char == 'a':
                custom_a(transformed)
            else:
                glyphs[cmap[ord(char)]].draw(transformed)
        width = 542 if proposal['custom'] and char == 'a' else glyphs[cmap[ord(char)]].width
        advance += width + tracking
    return pen.getCommands(), bounds.bounds


def lockup(proposal, mono=None):
    path, bounds = wordmark(proposal['id'])
    x_min, _, x_max, y_max = bounds
    scale = 139 / y_max
    width = 232 + (x_max - x_min) * scale + 28
    body = f'<g transform="translate(0 23) scale(.84)">{symbol(proposal, mono)}</g>'
    body += f'<path fill="{mono or PALETTE["navy"]}" transform="translate({232 - x_min * scale:.3f} 207) scale({scale:.7f} {-scale:.7f})" d="{path}"/>'
    return svg(body, round(width, 3), 256, f'Chama — {proposal["name"]} — estudo 06')


def logo_img(proposal, variant='', css_class='', alt=''):
    suffix = f'-{variant}' if variant else ''
    return f'<img class="{css_class}" src="assets/{proposal["id"]}/logo{suffix}.svg" alt="{alt or "chama — " + proposal["name"]}">'


def make_card(proposal):
    ident = proposal['id']
    word = proposal['family']
    return f'''<article class="proposal" id="proposta-{ident}" style="--display:{"Gabarito" if ident == "b" else "Bricolage"}">
      <header class="proposal-heading"><div><span class="eyebrow">PROPOSTA {ident.upper()}</span><h2>{proposal['name']}</h2></div><span class="family">{word}</span></header>
      <div class="hero-logo">{logo_img(proposal)}<div class="hero-caption"><span>Calor no encontro.<br>Clareza no retorno.</span><span>CHAMA<br>ESTUDO DE IDENTIDADE / 06</span></div></div>
      <p class="description">{proposal['description']}</p>
      <div class="applications">
       <div class="avatar"><img src="assets/{ident}/avatar.svg" alt="Avatar da proposta {ident.upper()}"><span>Avatar</span></div>
       <div class="post"><div class="post-top">{logo_img(proposal, 'mono')}<span>PERTO DE QUEM FAZ.</span></div><h3>A loja chama.<br>A conversa<br>continua.</h3><div class="post-bottom"><span>Um pedido de retorno.<br>Contexto para a próxima ligação.</span><img src="assets/{ident}/simbolo-mono.svg" alt=""></div></div>
       <div class="slide"><div class="slide-top">{logo_img(proposal, 'white')}<span>01 / PRODUTO</span></div><h3>Uma ligação.<br>O contexto certo.</h3><p>A loja pede retorno. O entregador vê o contexto e liga.</p><div class="slide-rule"></div><div class="slide-footer"><span>LOJA ↔ ENTREGADOR</span><span>CHAMA</span></div></div>
      </div>
      <div class="usage"><div class="mono"><span class="eyebrow">UMA COR</span>{logo_img(proposal, 'mono')}</div><div class="small-sizes"><span class="eyebrow">TAMANHO REAL</span><div class="size-line">{''.join(f'<figure><img src="assets/{ident}/simbolo-mono.svg" width="{size}" height="{size}" alt="Chama de {size} pixels"><figcaption>{size}px</figcaption></figure>' for size in [16,24,32,48])}</div></div></div>
      <footer class="proposal-footer"><span>{proposal['detail']}</span><a href="assets/{ident}/logo.svg" download>Vetor da proposta {ident.upper()} ↗</a></footer>
    </article>'''


CSS = '''
@font-face{font-family:Bricolage;src:url(fonts/bricolage.woff2) format('woff2');font-weight:200 800;font-display:swap}
@font-face{font-family:Gabarito;src:url(fonts/gabarito.woff2) format('woff2');font-weight:400 900;font-display:swap}
:root{color-scheme:light;--orange:#EA580C;--teal:#134E4A;--sage:#A7C4B5;--cream:#FEF3C7;--slate:#334155;--navy:#0F172A}
*{box-sizing:border-box}body{margin:0;background:#F8F7F2;color:var(--navy);font:16px/1.5 Gabarito,sans-serif}a{color:inherit;text-underline-offset:4px}button,a{-webkit-tap-highlight-color:transparent}a:focus-visible{outline:3px solid var(--orange);outline-offset:5px}img{max-width:100%;display:block}h1,h2,h3,p{margin:0}main{max-width:1328px;padding:56px 48px 36px;margin:auto}
.masthead{display:flex;justify-content:space-between;align-items:center;padding-bottom:22px;border-bottom:1px solid #C6CEC7;font-size:13px;letter-spacing:.09em}.masthead span:first-child{font-weight:800}.status{letter-spacing:0;color:var(--teal)}.intro{display:grid;grid-template-columns:1.3fr 1fr;gap:72px;padding:56px 0 40px}.eyebrow{font-size:11px;letter-spacing:.12em;font-weight:700;display:block}.intro h1{font:650 clamp(42px,5.6vw,72px)/1.04 Bricolage,sans-serif;letter-spacing:-.045em;margin-top:16px}.intro-text{align-self:end;color:var(--slate);max-width:400px}.intro-text p+p{margin-top:14px}.intro-text strong{color:var(--teal);font-weight:700}.palette{display:grid;grid-template-columns:repeat(6,1fr);margin:0 0 18px;gap:6px}.swatch{height:66px;display:flex;flex-direction:column;justify-content:center;padding:10px 14px;font-size:12px}.swatch code{font:11px/1.5 Gabarito,sans-serif}.palette-note{font-size:12px;color:var(--slate)}.jump{display:flex;gap:8px;flex-wrap:wrap;margin:30px 0 48px}.jump a{border:1px solid #99AFA5;border-radius:40px;text-decoration:none;padding:11px 19px;font-size:14px}.jump a:hover{background:var(--teal);color:var(--cream)}.proposal{scroll-margin-top:20px;margin-bottom:52px;break-before:page;page-break-before:always}.proposal-heading{display:flex;align-items:end;justify-content:space-between;padding:0 0 18px}.proposal-heading h2{font:650 36px/1.1 Bricolage,sans-serif;letter-spacing:-.03em;margin-top:7px}.family{font-size:13px;color:var(--slate)}.hero-logo{background:var(--cream);padding:76px 54px 24px;min-height:350px;display:flex;align-items:center;flex-direction:column;justify-content:space-between}.hero-logo>img{width:520px;height:164px;object-fit:contain}.hero-caption{display:flex;justify-content:space-between;width:100%;font-size:12px;line-height:1.35;margin-top:40px}.hero-caption span:last-child{text-align:right;font-size:10px;letter-spacing:.07em}.description{font-size:15px;color:var(--slate);padding:17px 0 24px;max-width:840px}.applications{display:grid;grid-template-columns:.65fr 1fr 1.28fr;gap:16px;align-items:start}.avatar{display:flex;align-items:center;flex-direction:column;gap:12px;background:#E6EDE6;padding:24px 14px 16px;align-self:stretch;justify-content:center}.avatar img{width:132px;height:132px;border-radius:50%}.avatar span{font-size:12px;color:var(--teal)}.post{background:var(--orange);color:var(--navy);padding:23px 21px 18px;aspect-ratio:1/1.13;display:flex;flex-direction:column;justify-content:space-between;min-width:0}.post-top{display:flex;align-items:center;justify-content:space-between;gap:10px}.post-top img{width:83px}.post-top>span{font-size:7px;letter-spacing:.035em;max-width:70px;text-align:right}.post h3{font:700 clamp(24px,3vw,39px)/1.02 var(--display),sans-serif;letter-spacing:-.045em;margin:25px 0 20px}.post-bottom{display:flex;justify-content:space-between;align-items:end;gap:10px}.post-bottom span{font-size:10px;line-height:1.35}.post-bottom img{width:48px}.slide{aspect-ratio:1.4/1;background:var(--teal);color:var(--cream);padding:26px 27px 19px;display:flex;flex-direction:column;min-width:0;align-self:stretch}.slide-top,.slide-footer{display:flex;justify-content:space-between;align-items:center}.slide-top img{width:91px}.slide-top span,.slide-footer{font-size:8px;letter-spacing:.04em}.slide h3{font:650 clamp(24px,3vw,40px)/1.04 var(--display),sans-serif;letter-spacing:-.03em;margin:30px 0 17px}.slide p{font-size:11px;line-height:1.4;max-width:240px}.slide-rule{height:4px;background:var(--sage);margin-top:auto;margin-bottom:13px}.slide-footer{color:var(--cream)}.usage{display:grid;grid-template-columns:1fr 1fr;gap:24px;border-bottom:1px solid #C6CEC7;padding:26px 0}.mono>img{width:215px;height:70px;object-fit:contain;object-position:left center;margin-top:8px}.small-sizes{padding-left:20px}.size-line{display:flex;gap:32px;align-items:end;margin-top:15px;height:65px}figure{margin:0;display:flex;align-items:center;flex-direction:column;justify-content:end;gap:7px}figure img{max-width:none;image-rendering:auto}figcaption{font-size:10px;color:var(--slate)}.proposal-footer{display:flex;justify-content:space-between;gap:15px;font-size:12px;color:var(--slate);padding-top:12px}.proposal-footer a{font-weight:600;color:var(--teal)}.closing{border-top:1px solid #99AFA5;padding-top:26px;display:grid;grid-template-columns:1fr 1fr;gap:48px;font-size:13px;color:var(--slate)}.closing h2{font-size:17px;color:var(--navy);margin-bottom:9px}.closing p+p{margin-top:9px}.page-foot{display:flex;justify-content:space-between;font-size:10px;color:var(--slate);letter-spacing:.06em;padding:32px 0 0}
@media(min-width:1500px){.post h3{font-size:39px}.slide h3{font-size:40px}}
@media(max-width:760px){main{padding:28px 20px}.masthead{font-size:10px;gap:15px}.intro{grid-template-columns:1fr;gap:24px;padding:35px 0 28px}.intro h1{font-size:46px}.intro-text{max-width:none}.palette{grid-template-columns:repeat(3,1fr)}.swatch{height:60px}.jump{margin-bottom:35px}.proposal-heading{align-items:start;gap:14px}.proposal-heading h2{font-size:29px}.family{max-width:120px;text-align:right;font-size:11px}.hero-logo{padding:40px 22px 19px;min-height:240px}.hero-logo>img{height:125px}.hero-caption{margin-top:22px;font-size:10px}.hero-caption span:last-child{font-size:8px}.applications{grid-template-columns:1fr 1fr;gap:12px}.avatar{grid-column:1/-1;flex-direction:row;justify-content:start;padding:16px 22px}.avatar img{width:76px;height:76px}.post{padding:18px 15px;min-height:230px}.post-top>span{display:none}.post h3{font-size:27px;margin:20px 0}.post-bottom span{font-size:8px}.post-bottom img{width:32px}.slide{padding:20px 16px;min-height:230px}.slide h3{font-size:25px;margin:27px 0 14px}.slide p{font-size:9px}.slide-top span{display:none}.slide-top img{width:76px}.slide-footer{font-size:6px}.usage{gap:8px}.mono>img{width:140px}.small-sizes{padding-left:0}.size-line{gap:13px}.proposal-footer{flex-direction:column;font-size:11px}.closing{grid-template-columns:1fr;gap:23px}.page-foot{gap:15px;font-size:8px}}
@media(max-width:370px){.applications{grid-template-columns:1fr}.post,.slide{min-height:270px}.post h3{font-size:39px}.slide h3{font-size:35px}.usage{grid-template-columns:1fr}.small-sizes{padding-top:18px}}
@page{size:A4;margin:13mm}
@media print{body{background:white;-webkit-print-color-adjust:exact;print-color-adjust:exact}main{max-width:none;padding:0}.jump,.proposal-footer a{display:none}.intro{padding:38px 0}.intro h1{font-size:54px}.palette{margin-top:30px}.proposal{margin:0;break-inside:avoid}.proposal-heading{padding-top:8px}.hero-logo{min-height:210px;padding:25px 32px 16px}.hero-logo>img{height:126px;width:420px}.hero-caption{margin-top:17px}.applications{gap:10px}.post{padding:18px 15px}.post h3{font-size:29px;margin:20px 0}.slide{padding:20px}.slide h3{font-size:30px;margin-top:22px}.avatar img{width:90px;height:90px}.usage{padding:18px 0}.description{font-size:12px;padding:14px 0 18px}.proposal-footer{font-size:10px}.closing{break-before:page;padding-top:24px}.page-foot{padding-top:25px}.swatch{height:72px}.palette-note{margin-top:15px}}
.applications{grid-template-columns:minmax(0,.65fr) minmax(0,1fr) minmax(0,1.28fr)}.slide{aspect-ratio:auto;width:100%}.post-bottom>img{opacity:.18}.overview{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:32px 0 0}.overview-cell{background:var(--cream);padding:22px 22px 26px;display:flex;align-items:center;flex-direction:column;gap:22px}.overview-label{width:100%;display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--teal)}.overview-symbol{width:100px;height:100px}.overview-logo{width:100%;height:88px;object-fit:contain}.overview-family{font-size:11px;color:var(--slate)}
@media(max-width:760px){.applications{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.overview{grid-template-columns:1fr}.overview-cell{display:grid;grid-template-columns:70px minmax(0,1fr);gap:12px 20px;padding:20px}.overview-label,.overview-family{grid-column:1/-1}.overview-symbol{width:70px;height:70px}.overview-logo{height:70px}}
@media(max-width:370px){.applications{grid-template-columns:1fr}}
@media(max-width:600px){.applications{grid-template-columns:minmax(0,1fr)}.post{padding:24px}.post h3{font-size:clamp(32px,9vw,40px)}.post-top>span{display:block;font-size:8px}.post-bottom span{font-size:12px}.post-bottom img{width:48px}.slide{padding:26px;min-height:300px}.slide h3{font-size:clamp(32px,9vw,40px)}.slide p{font-size:12px;max-width:250px}.slide-top span{display:block;font-size:9px}.slide-footer{font-size:8px}}
@media print{.overview{margin-top:24px;gap:8px}.overview-cell{padding:15px;gap:15px}.overview-symbol{width:75px;height:75px}.overview-logo{height:65px}.overview-label{font-size:11px}.overview-family{font-size:9px}}
'''


def main():
    WORK.mkdir(parents=True, exist_ok=True)
    source_file = WORK / 'sources.json'
    if not source_file.exists():
        prior = json.loads((ROOT / 'manifest.json').read_text())
        source_file.write_text(json.dumps(prior['sources'], indent=2) + '\n')
    for source in json.loads(source_file.read_text()):
        if source['file'] == 'referencia-dribbble.jpg':
            continue
        local = WORK / source['file']
        if not local.exists():
            with urllib.request.urlopen(source['url'], timeout=30) as response:
                local.write_bytes(response.read())
        if hashlib.sha256(local.read_bytes()).hexdigest() != source['sha256']:
            raise ValueError(f'Source changed; reconcile before rebuilding: {source["file"]}')
    (ROOT / 'fonts').mkdir(parents=True, exist_ok=True)
    for family in ['bricolage', 'gabarito']:
        font = TTFont(WORK / f'{family}.ttf')
        font.flavor = 'woff2'; font.save(ROOT / 'fonts' / f'{family}.woff2')
        shutil.copyfile(WORK / f'{family}-OFL.txt', ROOT / 'fonts' / f'{family}-OFL.txt')
    for proposal in PROPOSALS:
        folder = ROOT / 'assets' / proposal['id']; folder.mkdir(parents=True, exist_ok=True)
        for variant, mono in [('', None), ('-mono', PALETTE['navy']), ('-white', '#FFFFFF')]:
            (folder / f'logo{variant}.svg').write_text(lockup(proposal, mono))
            (folder / f'simbolo{variant}.svg').write_text(svg(symbol(proposal, mono)))
        avatar = f'<rect width="256" height="256" fill="{PALETTE["teal"]}"/><g transform="translate(24 20) scale(.80)">{symbol(proposal)}</g>'
        (folder / 'avatar.svg').write_text(svg(avatar, title=f'Chama — avatar {proposal["id"].upper()}'))
    palette = ''.join(f'<div class="swatch" style="background:{value};color:{PALETTE["creme"] if key in ["teal","slate","navy"] else PALETTE["navy"]}"><span>{key.capitalize()}</span><code>{value}</code></div>' for key,value in PALETTE.items())
    content = f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chama — três propostas de identidade</title><style>{CSS}</style></head><body><main>
    <header class="masthead"><span>CHAMA / IDENTIDADE VISUAL</span><span class="status">Rodada 06 · propostas para escolha</span></header>
    <section class="intro"><div><span class="eyebrow">LARANJA. ENCONTRO. PRESENÇA.</span><h1>A mesma chama.<br>Três jeitos de ser.</h1></div><div class="intro-text"><p>Uma marca próxima de quem faz o bairro acontecer. Chama orgânica, letreiro com personalidade e cor para reconhecer de longe.</p><p><strong>Compare o desenho e a voz.</strong> A paleta, os textos e as aplicações são os mesmos nas três propostas. Nenhuma direção está fechada.</p></div></section>
    <div class="palette">{palette}</div><p class="palette-note">Paleta enviada por Gabriel. Laranja-luz #F5A261 é um tom derivado proposto apenas para a camada da chama. Cores chapadas, sem degradê.</p>
    <section class="overview" aria-label="Comparação dos três conjuntos">{''.join(f'<div class="overview-cell"><div class="overview-label"><strong>{p["id"].upper()}</strong><span>{p["name"]}</span></div><img class="overview-symbol" src="assets/{p["id"]}/simbolo.svg" alt="Símbolo {p["id"].upper()}">{logo_img(p, css_class="overview-logo")}<span class="overview-family">{p["family"]}</span></div>' for p in PROPOSALS)}</section>
    <nav class="jump" aria-label="Propostas">{''.join(f'<a href="#proposta-{p["id"]}">{p["id"].upper()} / {p["name"]}</a>' for p in PROPOSALS)}<a href="comparacao.pdf">Abrir comparação em PDF ↗</a></nav>
    {''.join(make_card(p) for p in PROPOSALS)}
    <section class="closing"><div><h2>O que estamos escolhendo</h2><p>Contorno e camada da chama, personalidade do letreiro e equilíbrio entre nome e símbolo. As diferenças entre os lados são intencionais; a meta é equilíbrio visual.</p><p>As amostras de 16–48 px mostram o mesmo vetor monocromático em tamanho real. O tamanho mínimo e uma eventual versão óptica serão definidos após a escolha.</p></div><div><h2>Depois da escolha</h2><p>Refinar a direção selecionada e concluir as versões finais, favicon, avatar, modelos editáveis, guia de uso, cores e pacote para digital e impressão.</p><p>Referência de construção: <a href="https://dribbble.com/shots/19984420-Flame-logo-concept-pt-3">Flame logo concept pt.3, de Vadim Carazan / Wegrow</a>. Novos vetores desenhados para este estudo.</p><p>Os apps continuam com sua identidade provisória. Estas aplicações são exemplos de marca, sem alterações no produto.</p></div></section><footer class="page-foot"><span>CHAMA / ESTUDO 06</span><span>ARQUIVOS DE REVISÃO · SEM APROVAÇÃO FINAL</span></footer>
    </main></body></html>'''
    selection_file = ROOT / 'selection.json'
    selection = json.loads(selection_file.read_text()) if selection_file.exists() else None
    if selection:
        content = content.replace('Rodada 06 · propostas para escolha', 'Rodada 06 · C escolhida')
        content = content.replace('Nenhuma direção está fechada.', 'Gabriel escolheu C — Assinatura. <a href="https://chama-marca-estudo-06-gabriel-20261115.gabriel-andrade200p.chatgpt.site">Abrir o kit final ↗</a>')
        content = content.replace('O que estamos escolhendo', 'O que foi comparado')
        content = content.replace('Depois da escolha', 'Fechamento da direção C')
        content = content.replace('Refinar a direção selecionada e concluir as versões finais, favicon, avatar, modelos editáveis, guia de uso, cores e pacote para digital e impressão.', 'A direção C foi escolhida. A identidade e o kit v1.0 estão disponíveis na página principal deste Site.')
        content = content.replace('ARQUIVOS DE REVISÃO · SEM APROVAÇÃO FINAL', 'COMPARAÇÃO HISTÓRICA · DIREÇÃO C ESCOLHIDA')
    (ROOT / 'index.html').write_text(content)
    sources = json.loads((WORK / 'sources.json').read_text())
    manifest = {'status':'selected_c' if selection else 'awaiting_visual_selection','selection':selection,'palette':PALETTE,'proposed_layer_tone':LIGHT_ORANGE,'sources':sources,'proposals':[{k:v for k,v in p.items() if k not in ['outer','inner']} for p in PROPOSALS]}
    (ROOT / 'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    print('Generated comparison, local licensed fonts and 21 SVG assets.')


if __name__ == '__main__':
    main()
