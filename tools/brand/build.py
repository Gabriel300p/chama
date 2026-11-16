"""Generate kit 2.1.2 from approved canonical assets, without changing source files."""
import hashlib
import json
import os
import shutil
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from PIL import Image, ImageCms
from reportlab import rl_config
from reportlab.graphics import renderPDF
from reportlab.lib.colors import Color, CMYKColor
from svglib.svglib import svg2rlg
from pypdf import PdfReader

WORKSPACE = Path(__file__).resolve().parents[2]
ASSETS = WORKSPACE/'packages/assets/src'
STAGE = WORKSPACE/'output/brand-kit'
TEMPLATES = WORKSPACE/'tools/brand/templates'
RELEASE = json.loads((ASSETS/'brand/release.json').read_text())
VERSION = RELEASE['version']
NAME = Path(RELEASE['archive']).stem
PROFILE = Path(os.environ.get('CHAMA_CMYK_PROFILE','/usr/share/color/icc/ghostscript/default_cmyk.icc'))
rl_config.invariant = True

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def convert(node, transform):
    for prop in ['fillColor','strokeColor']:
        color = getattr(node, prop, None)
        if isinstance(color, Color) and not isinstance(color,CMYKColor):
            rgb=tuple(round(c*255) for c in [color.red,color.green,color.blue])
            values=(0,0,0,255) if rgb==(0,0,0) else ImageCms.applyTransform(Image.new('RGB',(1,1),rgb),transform).getpixel((0,0))
            setattr(node,prop,CMYKColor(*(v/255 for v in values),alpha=color.alpha))
    for child in getattr(node,'contents',[]):
        convert(child,transform)

def pdf(source, target, transform=None):
    drawing=svg2rlg(str(source))
    if transform:
        convert(drawing,transform)
    renderPDF.drawToFile(drawing,str(target),title='Chama — '+source.stem,author='Chama')
    reader=PdfReader(target)
    assert len(reader.pages)==1 and not list(reader.pages[0].images),target

def main():
    approved=json.loads((WORKSPACE/'tools/brand/approved-assets.json').read_text())
    for path,digest in approved.items():
        assert sha(ASSETS/path)==digest,'Approved source changed: '+path
    if STAGE.exists(): shutil.rmtree(STAGE)
    STAGE.mkdir(parents=True)
    for source,target in [('logos','logos/svg'),('fonts','fonts'),('icons','icones'),('tokens','tokens'),('source','source'),('brand/models','modelos'),('brand/graphics','aplicacoes')]:
        shutil.copytree(ASSETS/source,STAGE/target)
    for folder in ['logos/png','logos/pdf','logos/impressao-cmyk']:(STAGE/folder).mkdir(parents=True)
    transform=ImageCms.buildTransformFromOpenProfiles(ImageCms.createProfile('sRGB'),ImageCms.getOpenProfile(str(PROFILE)),'RGB','CMYK')
    entries=[]
    for source in sorted((STAGE/'logos/svg').glob('*.svg')):
        root=ET.parse(source).getroot();width,height=map(float,root.attrib['viewBox'].split()[2:])
        kind=source.stem.split('-')[1]
        sizes=[800,1600] if kind=='horizontal' else [420,840] if kind=='vertical' else [256,512]
        entries.append({'name':source.stem,'kind':kind,'width':width,'height':height,'png_widths':sizes})
        pdf(source,STAGE/'logos/pdf'/source.with_suffix('.pdf').name)
        pdf(source,STAGE/'logos/impressao-cmyk'/source.with_suffix('.pdf').name,transform)
    assert len(entries)==15
    for name in ['post','slide']:
        source=STAGE/'modelos'/f'{name}-contornos.svg'
        pdf(source,STAGE/'modelos'/f'{name}-digital.pdf')
        pdf(source,STAGE/'modelos'/f'{name}-cmyk-referencia.pdf',transform)
    shutil.copytree(TEMPLATES/'components',STAGE/'aplicacoes/components')
    shutil.copy2(ASSETS/'brand/guide.css',STAGE/'aplicacoes/components/guide.css')
    for name in ['celular-restaurado.webp','tablet-restaurado.webp']:
        shutil.copy2(ASSETS/'brand/photos'/name,STAGE/'aplicacoes'/name)
    shutil.copy2(TEMPLATES/'mockups-digitais.html',STAGE/'aplicacoes/mockups-digitais.html')
    (STAGE/'style-guide.html').write_text((TEMPLATES/'style-guide.html').read_text().replace('{{VERSION}}',VERSION))
    css=(WORKSPACE/'apps/marca/src/styles/editorial.css').read_text().replace('@chama/assets/fonts/','fonts/')
    (STAGE/'style-guide.css').write_text(css)
    for name in ['README.md','CREDITOS.md']:
        (STAGE/name).write_text((TEMPLATES/name).read_text().replace('{{VERSION}}',VERSION))
    tokens=json.loads((STAGE/'tokens/tokens.json').read_text());tokens['version']=VERSION
    (STAGE/'tokens/tokens.json').write_text(json.dumps(tokens,ensure_ascii=False,indent=2)+'\n')
    manifest={'version':VERSION,'identity':'C — Assinatura, refinamento arredondado e aberto na base','revision':'Enquadramento centralizado; desenho, proporções, cores e tipografia preservados','assets':entries,'sources':approved,'print_profile':{'name':ImageCms.getProfileName(str(PROFILE)).strip(),'sha256':sha(PROFILE),'note':'Referência CMYK; sem prova física ou certificação PDF/X.'},'applications':8}
    (STAGE/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    subprocess.run(['node',str(WORKSPACE/'tools/brand/render.mjs'),str(STAGE)],check=True,cwd=WORKSPACE)
    for entry in entries:
        for width in entry['png_widths']:
            image=Image.open(STAGE/'logos/png'/f'{entry["name"]}-{width}.png')
            assert image.size==(width,round(width*entry['height']/entry['width']))
            assert image.mode=='RGBA' and image.getchannel('A').getextrema()==(0,255)
            left,top,right,bottom=image.getchannel('A').getbbox()
            assert abs(left-(image.width-right))<=1,entry['name']+' horizontal frame'
            assert abs(top-(image.height-bottom))<=1,entry['name']+' vertical frame'
    report={'version':VERSION,'logos_svg':15,'logos_png':30,'logos_pdf':30,'modelos_pdf':4,'approved_sources_unchanged':True,'centered_frames':True,'vector_pdfs':True,'print_proof_performed':False}
    (STAGE/'verification-assets.json').write_text(json.dumps(report,indent=2)+'\n')
    files=sorted(p for p in STAGE.rglob('*') if p.is_file())
    (STAGE/'SHA256SUMS.txt').write_text(''.join(sha(p)+'  '+p.relative_to(STAGE).as_posix()+'\n' for p in files))
    files.append(STAGE/'SHA256SUMS.txt')
    releases=WORKSPACE/'docs/brand/releases';releases.mkdir(parents=True,exist_ok=True)
    archive=releases/(NAME+'.zip')
    with ZipFile(archive,'w',compression=ZIP_DEFLATED,compresslevel=9) as output:
        for p in files:
            info=ZipInfo(NAME+'/'+p.relative_to(STAGE).as_posix(),date_time=(2026,11,16,0,0,0));info.compress_type=ZIP_DEFLATED;info.external_attr=0o644<<16
            output.writestr(info,p.read_bytes(),compresslevel=9)
    with ZipFile(archive) as output: assert output.testzip() is None
    archive.with_suffix('.zip.sha256').write_text(sha(archive)+'  '+archive.name+'\n')
    for path,digest in approved.items(): assert sha(ASSETS/path)==digest,path
    print(json.dumps({**report,'zip_bytes':archive.stat().st_size,'sha256':sha(archive)}))

if __name__=='__main__': main()
