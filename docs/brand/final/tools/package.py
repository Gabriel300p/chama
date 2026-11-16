"""Verify the approved geometry and current exports, then package kit 2.1.1."""
import hashlib
import json
import xml.etree.ElementTree as ET
from collections import deque
from pathlib import Path
from zipfile import ZIP_DEFLATED,ZipFile
from PIL import Image
from fontTools.ttLib import TTFont
from pypdf import PdfReader

ROOT=Path(__file__).resolve().parents[1]
WORKSPACE = Path(__file__).resolve().parents[4]
import subprocess
subprocess.run(['node', str(WORKSPACE / 'tools/brand/prepare-exports.mjs')], check=True)

CASE=ROOT.parent/'case'
NS='{http://www.w3.org/2000/svg}'
ZIP_NAME='chama-brand-kit-v2-1-1.zip'

def open_to_edge(alpha,point):
    w,h=alpha.size;q=deque([point]);seen=set()
    while q:
        x,y=q.popleft()
        if (x,y) in seen or not(0<=x<w and 0<=y<h) or alpha.getpixel((x,y))>=128:continue
        if x==0 or y==0 or x==w-1 or y==h-1:return True
        seen.add((x,y));q.extend([(x-1,y),(x+1,y),(x,y-1),(x,y+1)])
    return False

def main():
    manifest=json.loads((ROOT/'manifest.json').read_text())
    browser=json.loads((CASE/'verification-browser.json').read_text())
    exports=json.loads((ROOT/'verification-exports.json').read_text())
    assert all(browser['fonts'].values()) and not browser['errors'] and not exports['errors']
    assert not browser['accessibility']['violations']
    assert browser['sceneCount']==8 and browser['placeholderCount']==2
    assert browser['mode']['scheme']=='dark' and browser['uiGuide']['disabledState']=='passed'
    assert len(list((CASE/'assets/photos').glob('*.png')))==9
    assert not list((CASE/'assets/photos').glob('*.jpg'))
    assert not (ROOT/'guia-marca.pdf').exists()
    for name in ['logo','simbolo']:
        assert (ROOT/'source'/f'{name}-c.svg').read_bytes()==(ROOT.parent/'refino-c/assets'/f'variacao-{name}-colorido.svg').read_bytes()
    original_word=ET.parse(ROOT.parent/'historico/c-v1/logo-c.svg').getroot()[-1]
    word=ET.parse(ROOT/'source/logo-c.svg').getroot()[-1]
    assert word.attrib['d']==original_word.attrib['d'] and word.attrib['transform']==original_word.attrib['transform']
    counts={'svg':0,'png':0,'pdf':0}
    for a in manifest['assets']:
        svg=ET.parse(ROOT/'logos/svg'/f'{a["name"]}.svg')
        assert not svg.findall(f'.//{NS}text') and not svg.findall(f'.//{NS}image')
        counts['svg']+=1
        for width in a['png_widths']:
            image=Image.open(ROOT/'logos/png'/f'{a["name"]}-{width}.png')
            assert image.size==(width,round(width*a['height']/a['width']))
            assert image.mode=='RGBA' and image.getchannel('A').getextrema()==(0,255)
            counts['png']+=1
        for folder in ['logos/pdf','logos/impressao-cmyk']:
            reader=PdfReader(ROOT/folder/f'{a["name"]}.pdf')
            assert len(reader.pages)==1 and not list(reader.pages[0].images)
            counts['pdf']+=1
    for variant in ['colorido','branco','preto','teal','reverso']:
        alpha=Image.open(ROOT/'logos/png'/f'chama-simbolo-{variant}-256.png').getchannel('A')
        assert alpha.getpixel((125,210))==0 and alpha.getpixel((172,130))>240
        assert open_to_edge(alpha,(125,210)),variant
    ico=Image.open(ROOT/'icones/favicon-48.png')
    ico.save(ROOT/'icones/favicon.ico',format='ICO',sizes=[(16,16),(32,32),(48,48)])
    assert Image.open(ROOT/'icones/favicon.ico').ico.sizes()=={(16,16),(32,32),(48,48)}
    for font in ['BricolageGrotesque-Variable.ttf','Manrope-Variable.ttf']:
        cmap=TTFont(ROOT/'fonts'/font).getBestCmap();assert all(ord(c) in cmap for c in 'áàâãéêíóôõúüçÁÀÂÃÉÊÍÓÔÕÚÜÇ0123456789')
    for p in (ROOT/'aplicacoes').glob('*.svg'):
        doc=ET.parse(p);assert doc.getroot().attrib.get('viewBox')
        assert not any(n.attrib.get('href','').startswith(('http','../')) for n in doc.findall(f'.//{NS}image'))
    assert not (ROOT/'aplicacoes/simbolo-anterior.svg').exists()
    for name in ['CREDITOS.md','aplicacoes/mockups-digitais.html','aplicacoes/components/device-mockup.js','aplicacoes/components/devices.css']:
        assert (ROOT/name).is_file()
    report={'status':'passed','version':'2.1.1','counts':counts,'approved_sources_identical':True,'wordmark_geometry_unchanged':True,'transparent_opening_connected_to_edge':True,'case_scene_count':8,'device_placeholders':2,'new_guide_pdf_created':False,'apps_modified':False,'print_proof_performed':False,'mode':'dark','photography':'AI only','ui_guide_verified':True}
    (ROOT/'verification-assets.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    folders=['logos','icones','fonts','tokens','modelos','source','aplicacoes']
    files=sorted(p for name in folders for p in (ROOT/name).rglob('*') if p.is_file())
    files += [ROOT/name for name in ['README.md','CREDITOS.md','manifest.json','verification-assets.json','style-guide.html','style-guide.css']]
    checksums=''.join(f'{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.relative_to(ROOT).as_posix()}\n' for p in files)
    (ROOT/'SHA256SUMS.txt').write_text(checksums);files.append(ROOT/'SHA256SUMS.txt')
    with ZipFile(ROOT/ZIP_NAME,'w',ZIP_DEFLATED) as archive:
        for p in files:archive.write(p,arcname='chama-brand-kit-v2-1-1/'+p.relative_to(ROOT).as_posix())
    with ZipFile(ROOT/ZIP_NAME) as archive:assert archive.testzip() is None
    digest=hashlib.sha256((ROOT/ZIP_NAME).read_bytes()).hexdigest()
    (ROOT/(ZIP_NAME+'.sha256')).write_text(f'{digest}  {ZIP_NAME}\n')
    print(json.dumps({**report,'zip_files':len(files),'zip_bytes':(ROOT/ZIP_NAME).stat().st_size,'sha256':digest}))

if __name__=='__main__':main()
