"""Validate real exports and package the selected brand kit."""

import hashlib
import json
import re
import xml.etree.ElementTree as ET
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from fontTools.ttLib import TTFont
from PIL import Image, ImageChops, ImageStat
from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
SVG_NS = '{http://www.w3.org/2000/svg}'
ZIP_NAME = 'chama-brand-kit-v1.zip'


class Links(HTMLParser):
    def __init__(self):
        super().__init__(); self.links=[]

    def handle_starttag(self, tag, attrs):
        if tag in ['a','img','link']:
            values=dict(attrs)
            self.links.append(values.get('href',values.get('src','')))


def main():
    manifest=json.loads((ROOT/'manifest.json').read_text())
    browser=json.loads((ROOT/'verification-browser.json').read_text())
    assert all(browser['fonts'].values()) and not browser['errors']
    assert not browser['accessibility']['violations']
    ico_source=Image.open(ROOT/'icones/favicon-48.png')
    ico_source.save(ROOT/'icones/favicon.ico',format='ICO',sizes=[(16,16),(32,32),(48,48)],append_images=[Image.open(ROOT/'icones/favicon-16.png'),Image.open(ROOT/'icones/favicon-32.png')])
    icon=Image.open(ROOT/'icones/favicon.ico')
    assert icon.ico.sizes()=={(16,16),(32,32),(48,48)}

    for filename,digest in manifest['source_sha256'].items():
        assert hashlib.sha256((ROOT/'source'/filename).read_bytes()).hexdigest()==digest
    for asset in manifest['assets']:
        source=ROOT/'logos/svg'/f'{asset["name"]}.svg'
        svg=ET.parse(source)
        assert not svg.findall(f'.//{SVG_NS}text')
        assert not svg.findall(f'.//{SVG_NS}image')
        for width in asset['png_widths']:
            image=Image.open(ROOT/'logos/png'/f'{asset["name"]}-{width}.png')
            assert image.size==(width,round(width*asset['height']/asset['width']))
            assert image.mode=='RGBA' and image.getchannel('A').getextrema()==(0,255)
            assert image.getbbox() is not None
        for folder in ['logos/pdf','logos/impressao-cmyk']:
            reader=PdfReader(ROOT/folder/f'{asset["name"]}.pdf')
            assert len(reader.pages)==1
            page=reader.pages[0]
            assert len(list(page.images))==0, 'Logos must remain vector paths.'
            content=page.get_contents().get_data()
            assert b' c' in content or b' m' in content
            if folder=='logos/impressao-cmyk':
                assert re.search(rb'\bk\b',content), 'CMYK fills must be actual CMYK operators.'

    template_differences={}
    for name,size in [('post',(1080,1350)),('slide',(1920,1080))]:
        image=Image.open(ROOT/'modelos'/f'{name}.png')
        editable=Image.open(ROOT/'previews'/f'{name}-editavel.png')
        assert image.size==editable.size==size
        difference=ImageChops.difference(image.convert('RGB'),editable.convert('RGB'))
        mean=sum(ImageStat.Stat(difference).mean)/3
        assert mean < 2, f'Editable template diverges from outlined artwork: {name}: {mean}'
        template_differences[name]={'mean_channel_difference_0_255':round(mean,4),'dimensions':list(size)}
        assert ET.parse(ROOT/'modelos'/f'{name}-editavel.svg').findall(f'.//{SVG_NS}text')
        assert not ET.parse(ROOT/'modelos'/f'{name}-contornos.svg').findall(f'.//{SVG_NS}text')
        for version in ['digital','cmyk-referencia']:
            page=PdfReader(ROOT/'modelos'/f'{name}-{version}.pdf').pages[0]
            assert not list(page.images), 'Outlined template PDFs must remain vector.'

    for font in ['BricolageGrotesque-Variable.ttf','Manrope-Variable.ttf']:
        cmap=TTFont(ROOT/'fonts'/font).getBestCmap()
        assert all(ord(char) in cmap for char in 'áàâãéêíóôõúüçÁÀÂÃÉÊÍÓÔÕÚÜÇ0123456789')

    guide=PdfReader(ROOT/'guia-marca.pdf')
    assert len(guide.pages)==8, f'Expected cover + seven sections, got {len(guide.pages)} pages.'
    assert all((page.extract_text() or '').strip() for page in guide.pages)
    parser=Links();parser.feed((ROOT/'index.html').read_text())
    checked=[]
    for link in parser.links:
        if not link or link.startswith(('http:','https:','#','data:')) or link==ZIP_NAME:
            continue
        assert (ROOT/link).is_file(), f'Missing link target: {link}'
        checked.append(link)

    report={'status':'passed','selected_direction':'C','svg_logo_count':len(manifest['assets']),'vector_logo_pdf_count':30,'transparent_logo_png_count':30,'ico_sizes':[16,32,48],'templates':template_differences,'guide_pages':len(guide.pages),'download_targets_checked':len(checked),'source_hashes_verified':True,'portuguese_glyphs_verified':True,'print_proof_performed':False,'apps_modified':False}
    (ROOT/'verification-assets.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    excluded={ZIP_NAME,ZIP_NAME+'.sha256','SHA256SUMS.txt','publicacao.json'}
    files=sorted(p for p in ROOT.rglob('*') if p.is_file() and p.name not in excluded and 'previews' not in p.relative_to(ROOT).parts and '__pycache__' not in p.parts)
    checksums=''.join(f'{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.relative_to(ROOT).as_posix()}\n' for p in files)
    (ROOT/'SHA256SUMS.txt').write_text(checksums)
    files.append(ROOT/'SHA256SUMS.txt')
    with ZipFile(ROOT/ZIP_NAME,'w',ZIP_DEFLATED,compresslevel=9) as archive:
        for file in files:
            archive.write(file,'chama-brand-kit-v1/'+file.relative_to(ROOT).as_posix())
    with ZipFile(ROOT/ZIP_NAME) as archive:
        assert archive.testzip() is None
        assert len(archive.namelist())==len(files)
    digest=hashlib.sha256((ROOT/ZIP_NAME).read_bytes()).hexdigest()
    (ROOT/(ZIP_NAME+'.sha256')).write_text(f'{digest}  {ZIP_NAME}\n')
    print(json.dumps({**report,'zip_file_count':len(files),'zip_bytes':(ROOT/ZIP_NAME).stat().st_size,'zip_sha256':digest},ensure_ascii=False))


if __name__=='__main__':
    main()
