"""Export the case to an already selected Site checkout; preserve historical routes."""
import argparse
import json
import shutil
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
FINAL=ROOT.parent/'final'

def main():
    parser=argparse.ArgumentParser();parser.add_argument('checkout',type=Path);args=parser.parse_args()
    manifest=json.loads((args.checkout/'.openai/hosting.json').read_text())
    assert manifest['project_id']=='appgprj_6afa2c862d708191973bc567ae978594'
    dest=args.checkout/manifest['static']['directory'];dest.mkdir(exist_ok=True)
    history=dest/'historico/v2-1'
    if not history.exists():
        history.mkdir(parents=True)
        for name in ['index.html','styles.css']:
            shutil.copyfile(dest/name,history/name)
        for name in ['components','assets','kit']:
            shutil.copytree(dest/name,history/name)
    # These case-owned directories are replaced after preserving the preceding release.
    for relative in ['assets/photos','assets/graphics','components','kit']:
        target=dest/relative
        if target.exists():shutil.rmtree(target)
    (dest/'index.html').write_text((ROOT/'index.html').read_text().replace('../final/','kit/'))
    (dest/'styles.css').write_text((ROOT/'styles.css').read_text().replace('../final/','kit/'))
    shutil.copytree(ROOT/'components',dest/'components',dirs_exist_ok=True)
    shutil.copytree(ROOT/'assets/graphics',dest/'assets/graphics',dirs_exist_ok=True)
    (dest/'assets/photos').mkdir(parents=True,exist_ok=True)
    for p in (ROOT/'assets/photos').glob('*.webp'):shutil.copyfile(p,dest/'assets/photos'/p.name)
    kit=dest/'kit';kit.mkdir(exist_ok=True)
    for name in ['logos','icones','fonts','tokens','modelos','aplicacoes']:
        shutil.copytree(FINAL/name,kit/name,dirs_exist_ok=True)
    for name in ['README.md','CREDITOS.md','manifest.json','SHA256SUMS.txt','style-guide.html','style-guide.css','chama-brand-kit-v2-1-1.zip','chama-brand-kit-v2-1-1.zip.sha256']:
        shutil.copyfile(FINAL/name,kit/name)
    # Preserve the earlier download URL as a versioned historical artifact.
    for old_zip in ['chama-brand-kit-v2.zip','chama-brand-kit-v2-1.zip']:
        shutil.copyfile(history/'kit'/old_zip,kit/old_zip)
    print(json.dumps({'destination':str(dest),'project_id':manifest['project_id'],'scenes':8,'kit':'kit/chama-brand-kit-v2-1-1.zip','history':'historico/v2-1/'}))

if __name__=='__main__':main()
