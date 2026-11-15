"""Verifica integridade documental e relações explícitas; não executa o Chama."""
from pathlib import Path
import base64, hashlib, json, re, subprocess, urllib.parse, xml.etree.ElementTree as ET, zipfile, zlib

ROOT=Path(__file__).resolve().parent
QA=ROOT.parents[2]/'output/playwright/chama-marco-02'

def decoded_diagram(node):
    if list(node):return node
    node.append(ET.fromstring(urllib.parse.unquote(zlib.decompress(base64.b64decode(node.text),-15).decode())))
    return node

def cells(node):return {c.get('id'):c.get('value','') for c in decoded_diagram(node).findall('.//mxCell')}

def reachable(d,start,end,exclude=None):
    graph={}
    for e in d['edges']:
        if e['source']==exclude or e['target']==exclude:continue
        graph.setdefault(e['source'],[]).append(e['target'])
    todo=[start];seen=set()
    while todo:
        n=todo.pop()
        if n==end:return True
        if n in seen:continue
        seen.add(n);todo.extend(graph.get(n,[]))
    return False

def main():
    manifest=json.loads((ROOT/'diagramas.json').read_text());diagrams=manifest['diagrams'];by={d['code']:d for d in diagrams}
    report={'scope':'Integridade de originais e exports; relações do desenho; não é execução funcional do aplicativo','pages':[],'books':[]}
    for d in diagrams:
        src=ET.parse(ROOT/d['source']).getroot().find('diagram');model=src.find('mxGraphModel');allcells=model.findall('.//mxCell');ids=[x.get('id') for x in allcells]
        svg=ET.parse(ROOT/'exports'/(d['key']+'.drawio.svg')).getroot();embedded=ET.fromstring(svg.get('content')).find('diagram')
        report['pages'].append({'code':d['code'],'uniqueIds':len(ids)==len(set(ids)),
            'edgesAttached':all(e['source'] in ids and e['target'] in ids for e in d['edges']),
            'decisionsLabeled':all(len([e for e in d['edges'] if e['source']==k])>=2 and all(e['label'] for e in d['edges'] if e['source']==k) for k,v in d['nodes'].items() if v.get('semantic')=='decision'),
            'insidePage':all(n['x']>=0 and n['y']>=0 and n['x']+n['width']<=1760 and n['y']+n['height']<=1240 for n in d['nodes'].values()),
            'svgPreservesCellsAndLabels':cells(src)==cells(embedded)})
    for cat in dict.fromkeys(d['category'] for d in diagrams):
        source=ET.parse(ROOT/'originais'/(cat+'.drawio')).getroot()
        roundtrip=ET.parse(QA/(cat+'-roundtrip.drawio')).getroot()
        s={d.get('id'):cells(d) for d in source.findall('diagram')};r={d.get('id'):cells(d) for d in roundtrip.findall('diagram')}
        pdf=ROOT/'pacotes'/(cat+'.pdf');info=subprocess.check_output(['pdfinfo',str(pdf)],text=True);pages=int(re.search(r'Pages:\s+(\d+)',info).group(1))
        text=subprocess.check_output(['pdftotext',str(pdf),'-'],text=True)
        report['books'].append({'category':cat,'roundTripPreservedPagesCellsAndLabels':s==r,'pdfPages':pages,'pageCountMatches':pages==len(s),'selectableText':all(d['code'] in text for d in diagrams if d['category']==cat)})
    report['relationships']={
        'conversationWithoutSupport':reachable(by['F03'],'start','talk',exclude='request'),
        'conversationWithoutAck':reachable(by['F03'],'start','talk',exclude='ack'),
        'ackAloneCannotCloseSupport':not reachable(by['F03'],'ack','close'),
        'cancelCannotAttend':not reachable(by['F02.2'],'cancel','done'),
        'failedConfirmationCannotAttend':not reachable(by['F02.2'],'failure','done'),
        'canceledPauseCannotChangeAvailability':not reachable(by['F05'],'cancel','changed'),
        'failedPauseCannotChangeAvailability':not reachable(by['F05'],'failure','changed'),
        'cancelPreferenceCannotSave':not reachable(by['F06'],'cancel','done'),
        'ackCannotAttendContactState':not reachable(by['S01'],'ack','attended'),
        'allSecondaryAreasAccessibleDirectly':all(any(e['source']==k+'0' and e['target']==k+'2' for e in by['A01']['edges']) for k in ['loja','courier','admin']),
        'noAppImportsAnotherApp':not any(e['source'].endswith('-runtime') and e['target'].endswith('-runtime') for e in by['A02']['edges'])}
    report['inspection']={'method':'Inspeção visual das 18 páginas em três folhas de contato; ajustes de navegação, leitura direta e responsabilidade de recuperação','contentApproval':False,'functionalVerification':'Não executada'}
    report['pass']=all(all(v for k,v in r.items() if k!='code') for r in report['pages']) and all(b['roundTripPreservedPagesCellsAndLabels'] and b['pageCountMatches'] and b['selectableText'] for b in report['books']) and all(report['relationships'].values())
    (ROOT/'verificacao-documental.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
    print(json.dumps({'pages':len(diagrams),'books':len(report['books']),'relationships':report['relationships'],'pass':report['pass']},ensure_ascii=False))
    if not report['pass']:raise SystemExit(1)

if __name__=='__main__':main()
