import hashlib
import json
import xml.etree.ElementTree as ET
from collections import deque
from pathlib import Path

from PIL import Image


ROOT=Path(__file__).resolve().parents[1]
FINAL=ROOT.parent/'final'
NS='{http://www.w3.org/2000/svg}'


def open_to_edge(alpha,point):
    width,height=alpha.size
    queue=deque([point]);seen=set()
    while queue:
        x,y=queue.popleft()
        if (x,y) in seen or not (0<=x<width and 0<=y<height) or alpha.getpixel((x,y))>=128:continue
        if x==0 or y==0 or x==width-1 or y==height-1:return True
        seen.add((x,y));queue.extend([(x-1,y),(x+1,y),(x,y-1),(x,y+1)])
    return False


def main():
    manifest=json.loads((ROOT/'manifest.json').read_text())
    word=ET.parse(FINAL/'source/logo-c.svg').getroot()[-1]
    for variant in ['colorido','reverso','branco','preto','teal']:
        new=ET.parse(ROOT/'assets'/f'variacao-logo-{variant}.svg')
        matches=[p for p in new.findall(f'.//{NS}path') if p.attrib.get('d')==word.attrib['d']]
        assert len(matches)==1 and matches[0].attrib['transform']==word.attrib['transform']
        source=ROOT/'assets'/f'atual-logo-{variant}.svg'
        copied=ROOT/'assets'/f'atual-logo-{variant}.svg'
        assert hashlib.sha256(source.read_bytes()).hexdigest()==manifest['baseline_asset_sha256'][f'chama-horizontal-{variant}.svg']
        assert source.read_bytes()==copied.read_bytes()
    probes=[]
    for variant in ['colorido','branco']:
        image=Image.open(ROOT/'previews'/f'variacao-{variant}-alpha.png')
        alpha=image.getchannel('A')
        assert alpha.getpixel((125,210))==0
        assert alpha.getpixel((172,130))>240
        assert open_to_edge(alpha,(125,210))
        current=Image.open(ROOT/'previews'/f'atual-{variant}-alpha.png').getchannel('A')
        assert current.getpixel((125,210))>240
        probes.append({'variant':variant,'opening_alpha':0,'opening_connected_to_outside':True})
    small=[]
    for size in [16,24,32,48]:
        alpha=Image.open(ROOT/'previews'/f'variacao-{size}.png').getchannel('A')
        point=(round(125/256*size),round(210/256*size))
        assert open_to_edge(alpha,point),f'Opening closes at {size}px'
        small.append({'size':size,'opening_connected_to_outside':True})
    assert manifest['new_symbol_to_wordmark_height_ratio']==1.1
    assert manifest['gap_to_wordmark_height_ratio']==.25
    report={'status':'passed','letter_paths_and_transforms_unchanged':True,'baseline_assets_identical':True,'transparent_opening':probes,'small_sizes':small,'comparison_baseline_preserved':True}
    (ROOT/'verification-geometry.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(report))


if __name__=='__main__':main()
