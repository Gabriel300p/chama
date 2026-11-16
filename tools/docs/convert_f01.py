"""Normalize the three F01 draw.io originals. No third-party dependencies.

Run from the repository root; --check verifies versioned output without writing.
Editorial page chrome is omitted; all lane children, graph edges and notes remain.
"""
import argparse
import hashlib
import json
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'docs/entrega-chama/diagramas-v04/originais'
DESTINATION = ROOT / 'apps/docs/src/content/f01.generated.json'
FILES = ['f01-1-percurso-principal.drawio', 'f01-2-validacao-duplicidade.drawio',
         'f01-3-resultado-recuperacao.drawio']


def style(cell):
    return dict(part.split('=', 1) if '=' in part else (part, '1')
                for part in cell.get('style', '').split(';') if part)


def label(cell):
    return cell.get('value', '').replace('\\n', '\n')


def convert(filename, index):
    path = SOURCE / filename
    cells = {c.get('id'): c for c in ET.parse(path).iter('mxCell')}

    def box(cell):
        geometry = cell.find('mxGeometry')
        values = {key: float(geometry.get(key, '0')) for key in ('x', 'y', 'width', 'height')}
        parent = cells.get(cell.get('parent'))
        if parent is not None and parent.get('vertex'):
            parent_box = box(parent)
            values['x'] += parent_box['x']
            values['y'] += parent_box['y']
        return values

    lanes = [dict(id=i, label=label(cells[i + '-name']),
                  description=label(cells[i + '-meta']), **box(c),
                  headerWidth=float(style(c)['startSize']))
             for i, c in cells.items() if 'swimlane' in style(c)]
    lane_ids = {lane['id'] for lane in lanes}
    nodes = []
    for i, c in cells.items():
        s = style(c)
        if c.get('parent') not in lane_ids or 'text' in s:
            continue
        kind = ('decision' if 'rhombus' in s else 'event' if 'ellipse' in s
                else 'subprocess' if s.get('shape') == 'process'
                else 'continuation' if s.get('shape') == 'hexagon' else 'action')
        end = s.get('strokeWidth') == '3'
        tone = {'#FFF7E8': 'decision', '#EFF5FA': 'system', '#ECF6F2': 'success',
                '#FFF3EC': 'input'}.get(s.get('fillColor'), 'neutral')
        event_label = cells.get(i + '-label')
        nodes.append(dict(id=i, lane=c.get('parent'), kind=kind, tone=tone, end=end,
                          label=label(event_label if event_label is not None else c),
                          labelBox=box(event_label) if event_label is not None else None,
                          **box(c)))
    edges = []
    for i, c in cells.items():
        if not c.get('edge'):
            continue
        s = style(c)
        points = [dict(x=float(p.get('x')), y=float(p.get('y')))
                  for p in c.findall('./mxGeometry/Array/mxPoint')]
        edges.append(dict(id=i, source=c.get('source'), target=c.get('target'), label=label(c),
                          exit=dict(x=float(s['exitX']), y=float(s['exitY'])),
                          entry=dict(x=float(s['entryX']), y=float(s['entryY'])), points=points))
    node_ids = {n['id'] for n in nodes}
    assert all(e['source'] in node_ids and e['target'] in node_ids for e in edges)
    annotations = [dict(id=i, title=label(c), body=label(cells[i.replace('-kicker', '-body')]))
                   for i, c in cells.items() if i.endswith('-kicker')]
    prefix = ['f', 'd', 'r'][index]
    return dict(id=f'F01.{index + 1}', title=label(cells['title']),
                description=label(cells['subtitle']), entry=label(cells[prefix + '-entry']),
                source=str(path.relative_to(ROOT)), sha256=hashlib.sha256(path.read_bytes()).hexdigest(),
                bounds=dict(x=40, y=274, width=1680, height=max(l['y'] + l['height'] for l in lanes) - 258),
                lanes=lanes, nodes=nodes, edges=edges, annotations=annotations, references=[dict(id=i, label=label(c), **box(c))
                    for i, c in cells.items() if i in ('f-ref02', 'f-ref03')])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    model = dict(schemaVersion=1, sheets=[convert(name, i) for i, name in enumerate(FILES)])
    output = json.dumps(model, ensure_ascii=False, indent='\t') + '\n'
    if args.check:
        if not DESTINATION.exists() or DESTINATION.read_text() != output:
            raise SystemExit('FAIL: f01.generated.json diverges from draw.io. Run converter and review diff.')
    else:
        DESTINATION.write_text(output)
    for sheet in model['sheets']:
        print(f"{sheet['id']}: {len(sheet['lanes'])} lanes, {len(sheet['nodes'])} nodes, "
              f"{len(sheet['edges'])} edges, {len(sheet['annotations'])} notes; {sheet['sha256']}")
    print('PASS: normalized model matches all three originals' if args.check else 'Generated ' + str(DESTINATION.relative_to(ROOT)))


if __name__ == '__main__':
    main()
