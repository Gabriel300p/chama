"""Extract the expanded portal's draw.io diagrams, preserving source cell identity.

Standard library only; run --check in CI/QA. Never modifies the originals.
"""
import argparse
import hashlib
import json
from pathlib import Path
import xml.etree.ElementTree as ET
from convert_f01 import ROOT, label, style

FILES = [
 ('V00', 'diagramas-v04/originais/v00-visao-do-servico.drawio', 'flow'),
 ('F02.1', 'marco-02/originais/f02-1-leitura-retorno.drawio', 'flow'),
 ('F02.2', 'marco-02/originais/f02-2-confirmacao.drawio', 'flow'),
 ('F03', 'marco-02/originais/f03-apoio-ciencia.drawio', 'flow'),
 ('F04.1', 'marco-02/originais/f04-1-busca-filtros.drawio', 'flow'),
 ('F04.2', 'marco-02/originais/f04-2-detalhe-retorno.drawio', 'flow'),
 ('F05', 'marco-02/originais/f05-disponibilidade.drawio', 'flow'),
 ('B01', 'marco-02/originais/b01-blueprint.drawio', 'blueprint'),
 ('A01', 'marco-02/originais/a01-navegacao.drawio', 'architecture'),
 ('A02', 'marco-02/originais/a02-arquitetura-alvo.drawio', 'architecture'),
 ('A03', 'marco-02/originais/a03-sequencia-confirmacao.drawio', 'sequence'),
 ('S01', 'marco-02/originais/s01-contato-apoio.drawio', 'state'),
 ('S02', 'marco-02/originais/s02-disponibilidade.drawio', 'state'),
 ('S03', 'marco-02/originais/s03-estados-consulta.drawio', 'state'),
]
EDITORIAL = {'0','1','paper','accent','eyebrow','revision','title','subtitle','header-rule','doc-code','footer','footer-rule','context'}
DESTINATION = ROOT / 'apps/docs/src/content/diagrams.generated.json'


def convert(code, filename, category):
 path = ROOT / 'docs/entrega-chama' / filename
 cells = {c.get('id'): c for c in ET.parse(path).iter('mxCell')}
 def box(c):
  g=c.find('mxGeometry')
  values={key:float(g.get(key,'0')) for key in ('x','y','width','height')}
  parent=cells.get(c.get('parent'))
  if parent is not None and parent.get('vertex'):
   b=box(parent);values['x']+=b['x'];values['y']+=b['y']
  return values
 notes=[dict(id=i,title=label(c),body=label(cells[i.replace('-kicker','-body')])) for i,c in cells.items() if i.endswith('-kicker')]
 note_ids={n['id'].removesuffix('-kicker')+suffix for n in notes for suffix in ('-rule','-kicker','-body')}
 lane_ids={i for i,c in cells.items() if 'swimlane' in style(c)}
 lane_labels={i+suffix for i in lane_ids for suffix in ('-name','-meta')}
 lanes=[dict(id=i,label=label(cells[i+'-name']),description=label(cells[i+'-meta']),headerWidth=float(style(cells[i])['startSize']),**box(cells[i])) for i in cells if i in lane_ids]
 nodes=[]
 for i,c in cells.items():
  if not c.get('vertex') or i in EDITORIAL|note_ids|lane_labels|lane_ids:continue
  s=style(c);b=box(c)
  kind=('text' if 'text' in s else 'decision' if 'rhombus' in s else 'event' if 'ellipse' in s else 'subprocess' if s.get('shape')=='process' else 'continuation' if s.get('shape')=='hexagon' else 'frame' if not label(c) else 'action')
  if s.get('shape') not in (None,'process','hexagon'):raise ValueError(f'Unsupported shape {code}/{i}')
  if i.endswith('-label') and i.removesuffix('-label') in cells:continue
  event_label=cells.get(i+'-label')
  text=label(event_label if event_label is not None else c)
  tone={'#FFF7E8':'decision','#EFF5FA':'system','#ECF6F2':'success','#FFF3EC':'input','#FAFCFD':'frame','none':'transparent'}.get(s.get('fillColor'),'neutral')
  interactive=bool(text) and (kind!='text' or category=='blueprint' and c.get('parent') in lane_ids)
  nodes.append(dict(id=i,lane=c.get('parent'),kind=kind,tone=tone,end=s.get('strokeWidth')=='3',label=text,labelBox=box(event_label) if event_label is not None else None,fontSize=float(s.get('fontSize','17')),bold=s.get('fontStyle')=='1',align=s.get('align','center'),dashed=s.get('dashed')=='1',borderless=s.get('strokeColor')=='none',interactive=interactive,**b))
 node_ids={n['id'] for n in nodes}
 edges=[]
 for i,c in cells.items():
  if not c.get('edge'):continue
  s=style(c)
  assert c.get('source') in node_ids and c.get('target') in node_ids,(code,i)
  edges.append(dict(id=i,source=c.get('source'),target=c.get('target'),label=label(c),exit=dict(x=float(s['exitX']),y=float(s['exitY'])),entry=dict(x=float(s['entryX']),y=float(s['entryY'])),points=[dict(x=float(p.get('x')),y=float(p.get('y'))) for p in c.findall('./mxGeometry/Array/mxPoint')],dashed=s.get('dashed')=='1',endArrow=s.get('endArrow')!='none',labelAbove=category=='sequence'))
 extents=[dict(x=n['x'],y=n['y'],width=n['width'],height=n['height']) for n in nodes]+lanes
 max_y=max(n['y']+n['height'] for n in extents)
 context=cells.get('context')
 if context is None:
  context=next((c for i,c in cells.items() if i.endswith('-entry')),None)
  # V00 entry is in the source's canvas; retain it there if already normalized.
 return dict(id=code,category=category,title=label(cells['title']),description=label(cells['subtitle']),entry=label(context) if context is not None else '',source=str(path.relative_to(ROOT)),sha256=hashlib.sha256(path.read_bytes()).hexdigest(),bounds=dict(x=40,y=min(n['y'] for n in extents)-16,width=1680,height=max_y-min(n['y'] for n in extents)+32),lanes=lanes,nodes=nodes,edges=edges,references=[],annotations=notes)


def main():
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--check',action='store_true');args=parser.parse_args()
 data=dict(schemaVersion=2,sheets=[convert(*f) for f in FILES]);output=json.dumps(data,ensure_ascii=False,indent='\t')+'\n'
 if args.check:
  if not DESTINATION.exists() or DESTINATION.read_text()!=output:raise SystemExit('FAIL: diagram model differs from source. Regenerate and review.')
 else:DESTINATION.write_text(output)
 for s in data['sheets']:print(s['id'],len(s['nodes']),'cells',len(s['edges']),'connectors',len(s['annotations']),'notes')
 print('PASS: 14 source diagrams match normalized model' if args.check else 'Generated expanded model')


if __name__=='__main__':main()
