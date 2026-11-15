"""Gera os originais draw.io do marco de revisão; não altera a aplicação.

Executar: python3 docs/entrega-chama/diagramas-v04/gerar_diagramas.py
Os exports são produzidos a partir destes originais pelo editor draw.io.
"""

from pathlib import Path
from xml.etree import ElementTree as ET
import base64
import json
import urllib.parse
import zlib

ROOT = Path(__file__).resolve().parent
WIDTH, HEIGHT = 1760, 1240
COLORS = dict(ink="#16303D", muted="#536977", line="#647B87", border="#CDD9DE",
              accent="#BD4F2B", accentFill="#FFF3EC", teal="#176E63", tealFill="#ECF6F2",
              amber="#855A15", amberFill="#FFF7E8", blue="#285F89", blueFill="#EFF5FA")


class Diagram:
    def __init__(self, key, title, subtitle, number, name):
        self.key, self.name = key, name
        self.file = ET.Element("mxfile", host="app.diagrams.net", agent="Chama documentation", version="29.0.0")
        diagram = ET.SubElement(self.file, "diagram", id=key, name=name)
        self.model = ET.SubElement(diagram, "mxGraphModel", dx=str(WIDTH), dy=str(HEIGHT),
                                   grid="1", gridSize="8", guides="1", tooltips="1", connect="1",
                                   arrows="1", fold="1", page="1", pageScale="1", pageWidth=str(WIDTH),
                                   pageHeight=str(HEIGHT), math="0", shadow="0", background="#FFFFFF",
                                   adaptiveColors="none")
        self.root = ET.SubElement(self.model, "root")
        ET.SubElement(self.root, "mxCell", id="0")
        ET.SubElement(self.root, "mxCell", id="1", parent="0")
        self.boxes, self.edges, self.lanes = {}, [], {}
        self.rect("paper", 0, 0, WIDTH, HEIGHT, fill="#FFFFFF", stroke="none", locked=True)
        self.rect("accent", 56, 52, 5, 23, fill=COLORS["accent"], stroke="none", locked=True)
        self.text("eyebrow", "CHAMA  /  PRODUTO E SERVIÇO", 76, 49, 650, 28, 14, color=COLORS["accent"], bold=True)
        self.text("revision", "MARCO 01  ·  v0.4  ·  PARA REVISÃO", 1150, 49, 554, 28, 14, align="right")
        self.text("title", title, 56, 96, 1648, 60, 42, color=COLORS["ink"], bold=True)
        self.text("subtitle", subtitle, 58, 164, 1644, 36, 20)
        self.rect("header-rule", 56, 220, 1648, 1, fill=COLORS["border"], stroke="none", locked=True)
        self.text("doc-code", number, 56, 1158, 680, 26, 14, bold=True)
        self.text("footer", "15 NOV 2026  /  ESPECIFICAÇÃO DO PILOTO  /  PADRÃO VISUAL EM AVALIAÇÃO", 700, 1158, 1004, 26, 13, align="right")
        self.rect("footer-rule", 56, 1136, 1648, 1, fill=COLORS["border"], stroke="none", locked=True)

    def vertex(self, key, label, x, y, w, h, style, parent="1", semantic=None):
        attrs = dict(id=key, value=label, vertex="1", parent=parent,
                     style="fontFamily=Arial;html=0;whiteSpace=wrap;" + style)
        cell = ET.SubElement(self.root, "mxCell", **attrs)
        ET.SubElement(cell, "mxGeometry", x=str(x), y=str(y), width=str(w), height=str(h), **{"as": "geometry"})
        px, py = self.lanes.get(parent, (0, 0))
        self.boxes[key] = dict(x=x+px, y=y+py, width=w, height=h, label=label, parent=parent, semantic=semantic)
        return key

    def rect(self, key, x, y, w, h, fill, stroke, parent="1", locked=False):
        return self.vertex(key, "", x, y, w, h,
                            f"rounded=0;fillColor={fill};strokeColor={stroke};strokeWidth=1;" +
                            ("locked=1;connectable=0;" if locked else ""), parent)

    def text(self, key, label, x, y, w, h, size=18, color=None, bold=False, align="left", parent="1"):
        return self.vertex(key, label, x, y, w, h,
                            f"text;fillColor=none;strokeColor=none;align={align};verticalAlign=middle;"
                            f"fontSize={size};fontColor={color or COLORS['muted']};fontStyle={1 if bold else 0};"
                            "spacing=0;overflow=hidden;connectable=0;", parent)

    def lane(self, key, name, subtitle, y, height, fill="#FAFCFD"):
        self.vertex(key, "", 56, y, 1648, height,
                    f"swimlane;horizontal=0;startSize=160;rounded=0;fillColor=#F1F5F6;"
                    f"swimlaneFillColor={fill};strokeColor={COLORS['border']};fontColor={COLORS['ink']};"
                    "fontSize=18;fontStyle=1;align=center;verticalAlign=middle;collapsible=0;", semantic="lane")
        self.lanes[key] = (56, y)
        self.text(key+"-name", name, 10, height/2-30, 140, 32, 16, color=COLORS['ink'], bold=True, align="center", parent=key)
        # Subtítulo fica fora do caminho de leitura das tarefas.
        self.text(key+"-meta", subtitle, 12, height-43, 136, 30, 12, align="center", parent=key)

    def task(self, key, label, x, y, w=210, h=84, lane=None, tone="default", sub=False):
        fill, stroke = "#FFFFFF", COLORS["border"]
        if tone == "success": fill, stroke = COLORS["tealFill"], COLORS["teal"]
        if tone == "attention": fill, stroke = COLORS["amberFill"], "#B7975E"
        if tone == "accent": fill, stroke = COLORS["accentFill"], "#CB8C75"
        if tone == "system": fill, stroke = COLORS["blueFill"], "#9CB9CD"
        parent = lane or "1"
        px, py = self.lanes.get(parent, (0, 0))
        shape = "shape=process;size=0.055;" if sub else "rounded=1;arcSize=9;"
        return self.vertex(key, label, x-px, y-py, w, h,
                           shape + f"fillColor={fill};strokeColor={stroke};strokeWidth=1.4;"
                           f"fontSize=19;fontColor={COLORS['ink']};fontStyle=0;align=center;verticalAlign=middle;spacing=14;",
                           parent, semantic="subprocess" if sub else "task")

    def decision(self, key, label, x, y, w=158, h=124, lane=None):
        parent = lane or "1"
        px, py = self.lanes.get(parent, (0, 0))
        return self.vertex(key, label, x-px, y-py, w, h,
                           f"rhombus;fillColor={COLORS['amberFill']};strokeColor=#B7975E;strokeWidth=1.4;"
                           f"fontSize=17;fontColor={COLORS['ink']};align=center;verticalAlign=middle;spacing=6;", parent, "decision")

    def event(self, key, label, cx, cy, lane=None, end=False):
        parent = lane or "1"
        px, py = self.lanes.get(parent, (0, 0))
        self.vertex(key, "", cx-18-px, cy-18-py, 36, 36,
                    f"ellipse;fillColor={'#FFFFFF' if not end else COLORS['tealFill']};"
                    f"strokeColor={COLORS['teal'] if end else COLORS['line']};strokeWidth={3 if end else 1.6};", parent, "end" if end else "start")
        self.text(key+"-label", label, cx-93-px, cy+29-py, 186, 44, 14, align="center", parent=parent)
        return key

    def continuation(self, key, label, x, y, lane=None, w=170, h=66):
        parent = lane or "1"
        px, py = self.lanes.get(parent, (0, 0))
        return self.vertex(key, label, x-px, y-py, w, h,
                           f"shape=hexagon;perimeter=hexagonPerimeter2;size=0.13;fillColor={COLORS['blueFill']};"
                           f"strokeColor=#9CB9CD;fontSize=17;fontColor={COLORS['blue']};spacing=12;", parent, "continuation")

    def edge(self, key, source, target, label="", exit=(1, .5), entry=(0, .5), points=None, dashed=False, tone=None, label_offset=None):
        color = COLORS.get(tone or "line", COLORS["line"])
        style = (f"edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=0;"
                 f"endArrow=block;endFill=1;endSize=7;strokeWidth=1.7;strokeColor={color};"
                 f"fontSize=14;fontFamily=Arial;fontColor={COLORS['ink']};labelBackgroundColor=#FFFFFF;"
                 f"exitX={exit[0]};exitY={exit[1]};exitDx=0;exitDy=0;entryX={entry[0]};entryY={entry[1]};entryDx=0;entryDy=0;"
                 + ("dashed=1;dashPattern=5 4;" if dashed else ""))
        cell = ET.SubElement(self.root, "mxCell", id=key, value=label, style=style, edge="1", parent="1", source=source, target=target)
        geom = ET.SubElement(cell, "mxGeometry", relative="1", **{"as": "geometry"})
        if label_offset:
            ET.SubElement(geom, "mxPoint", x=str(label_offset[0]), y=str(label_offset[1]), **{"as":"offset"})
        if points:
            arr = ET.SubElement(geom, "Array", **{"as": "points"})
            for x, y in points: ET.SubElement(arr, "mxPoint", x=str(x), y=str(y))
        self.edges.append(dict(id=key, source=source, target=target, label=label, dashed=dashed, points=points or []))

    def note(self, key, kicker, body, x, y, w, color="muted"):
        self.rect(key+"-rule", x, y, 3, 65, fill=COLORS.get(color, color), stroke="none", locked=True)
        self.text(key+"-kicker", kicker, x+16, y-2, w-16, 24, 13, color=COLORS.get(color, color), bold=True)
        self.text(key+"-body", body, x+16, y+28, w-16, 51, 16)

    def save(self):
        path = ROOT / "originais" / (self.key+".drawio")
        ET.indent(self.file, space="  ")
        xml = ET.tostring(self.file, encoding="unicode", xml_declaration=False)
        path.write_text(xml, encoding="utf-8")
        compressed = zlib.compressobj(wbits=-15)
        encoded = urllib.parse.quote(xml, safe="~()*!.'-")
        payload = base64.b64encode(compressed.compress(encoded.encode()) + compressed.flush()).decode()
        url = "https://app.diagrams.net/?grid=0&pv=0#R" + urllib.parse.quote(payload, safe="")
        return dict(key=self.key, name=self.name, source=str(path.relative_to(ROOT)), width=WIDTH, height=HEIGHT,
                    editUrl=url, nodes=self.boxes, edges=self.edges, status="para-revisao-do-padrao")


def overview():
    d = Diagram("v00-visao-do-servico", "Da solicitação à conversa confirmada", "Visão do serviço · quem faz o quê e como a informação circula entre as três experiências.", "V00  /  VISÃO GERAL DO SERVIÇO  /  01 DE 04", "V00 · Visão do serviço")
    for x, n, label in [(280,"01","PEDIR RETORNO"),(610,"02","AGUARDAR"),(900,"03","RETORNAR"),(1440,"04","CONFIRMAR")]:
        d.text("phase-"+n, n+"  /  "+label, x, 238, 250, 26, 13, bold=True)
    d.lane("loja", "LOJA", "Web desktop\nresponsiva", 280, 180)
    d.lane("entregador", "ENTREGADOR", "PWA no celular", 460, 280, "#FFFFFF")
    d.lane("operacao", "OPERAÇÃO", "Admin web", 740, 160)
    d.lane("sistema", "SISTEMA", "Cenário simulado", 900, 142, "#FFFFFF")
    d.event("v-start", "Precisa de retorno", 250, 370, "loja")
    d.task("v-request", "Solicitar retorno\ncom contexto", 300, 328, lane="loja", tone="accent")
    d.task("v-wait", "Acompanhar\no contato", 610, 328, lane="loja")
    d.task("v-store-done", "Ver contato\natendido", 1440, 328, lane="loja", tone="success")
    d.task("v-read", "Ler a solicitação", 900, 506, 200, lane="entregador")
    d.task("v-call", "Retornar à loja", 1160, 506, 200, lane="entregador")
    d.task("v-confirm", "Confirmar que\nconversou", 1440, 506, 210, lane="entregador", tone="success")
    d.task("v-support", "Solicitar apoio", 1160, 644, 200, 66, lane="entregador")
    d.task("v-ack", "Registrar ciência\nse desejar", 1160, 782, 200, 74, lane="operacao")
    d.text("v-admin-context", "Consulta pendências\ne histórico durante\ntoda a jornada.", 910, 775, 220, 91, 17)
    d.task("v-pending", "Registrar pendente", 610, 932, 210, 74, lane="sistema", tone="system")
    d.task("v-attended", "Atender contato e\npreservar histórico", 1440, 932, 210, 74, lane="sistema", tone="system")
    d.edge("v-e01", "v-start", "v-request")
    d.edge("v-e02", "v-request", "v-pending", "Envio", exit=(.5,1), entry=(0,.5), points=[(405,969)])
    d.edge("v-e03", "v-pending", "v-wait", "Situação disponível", exit=(.5,0), entry=(.5,1), dashed=True)
    d.edge("v-e04", "v-pending", "v-read", "Aviso interno simulado", exit=(1,.5), entry=(0,.5), points=[(860,969),(860,548)], dashed=True)
    d.edge("v-e05", "v-read", "v-call")
    d.edge("v-e06", "v-call", "v-confirm", "Após conversar", label_offset=(0,-23))
    d.edge("v-e07", "v-call", "v-support", "Se precisar de apoio", exit=(.5,1), entry=(.5,0))
    d.edge("v-e08", "v-support", "v-ack", "Ação opcional", exit=(.5,1), entry=(.5,0))
    d.edge("v-e09", "v-confirm", "v-attended", "Confirmação explícita", exit=(.5,1), entry=(.5,0))
    d.edge("v-e10", "v-attended", "v-store-done", "Atualização", exit=(1,.5), entry=(1,.5), points=[(1680,969),(1680,370)], dashed=True)
    d.note("v-state", "REGRA CENTRAL", "O contato só muda de pendente para atendido quando o entregador confirma a conversa.", 56, 1060, 880, "teal")
    d.note("v-legend", "LEITURA", "Linha contínua: ação ou sequência. Tracejada: informação. Apoio é opcional e paralelo.", 980, 1060, 724)
    return d


def main_flow():
    d = Diagram("f01-1-percurso-principal", "Solicitar contato: percurso principal", "F01 · a loja envia uma solicitação curta e acompanha somente um registro confirmado.", "F01.1  /  PERCURSO PRINCIPAL  /  02 DE 04", "F01.1 · Percurso principal")
    d.text("f-entry", "ENTRADA  /  Loja selecionada · entregador vinculado pelo cenário · referência livre", 58, 238, 1600, 27, 15)
    d.lane("loja", "LOJA", "Pessoa solicitante", 290, 230)
    d.lane("sistema", "SISTEMA", "Experiência + mock", 520, 270, "#FFFFFF")
    d.event("f-start", "Precisa de retorno", 252, 390, "loja")
    d.task("f-open", "Abrir solicitação", 310, 348, 210, lane="loja")
    d.task("f-fill", "Preencher e conferir\nos dados de retorno", 600, 348, 240, lane="loja", tone="accent")
    d.task("f-validate", "Validar dados e\nrevisar repetição", 910, 578, 230, 98, "sistema", "system", True)
    d.task("f-send", "Enviar e confirmar\no registro", 1220, 578, 230, 98, "sistema", "system", True)
    d.task("f-watch", "Acompanhar\no contato pendente", 1220, 348, 230, 84, "loja", "success")
    d.event("f-end", "Solicitação criada", 1570, 390, "loja", True)
    d.edge("f-e01", "f-start", "f-open")
    d.edge("f-e02", "f-open", "f-fill")
    d.edge("f-e03", "f-fill", "f-validate", "Solicitar envio", exit=(1,.5), entry=(0,.5), points=[(870,390),(870,627)])
    d.edge("f-e04", "f-validate", "f-send", "Liberado")
    d.edge("f-e05", "f-send", "f-watch", "Criação confirmada", exit=(.5,0), entry=(.5,1), tone="teal")
    d.edge("f-e06", "f-watch", "f-end", tone="teal")
    d.text("f-ref02", "F01.2  /  VALIDAÇÃO E DUPLICIDADE", 906, 704, 266, 34, 12, bold=True, align="center")
    d.text("f-ref03", "F01.3  /  RESULTADO E RECUPERAÇÃO", 1206, 704, 270, 34, 12, bold=True, align="center")
    d.note("f-fields", "O QUE A LOJA INFORMA", "Referência e mensagem; telefone de retorno editável. Nome é opcional. Não escolhe entregador.", 56, 830, 790)
    d.note("f-success", "DEPOIS DA CRIAÇÃO", "Oferecer salvar o contato habitual quando cabível. “Agora não” e falha ao salvar não desfazem o pedido. F06.", 920, 830, 784, "teal")
    d.note("f-recovery", "ALTERNATIVAS DETALHADAS NAS PRÓXIMAS PÁGINAS", "Pausa, correção de campos e consulta de repetidos preservam o rascunho. Falha ou resposta incerta nunca exibem sucesso antecipado.", 56, 964, 1648, "amber")
    d.text("f-legend", "Retângulo com barras laterais = subprocesso detalhado em outra página. Círculo = início ou término deste percurso.", 56, 1082, 1648, 28, 15)
    return d


def validation():
    d = Diagram("f01-2-validacao-duplicidade", "Validar dados e decidir sobre repetição", "F01 · impedir erros sem perder o rascunho; permitir reenvio somente por escolha consciente.", "F01.2  /  VALIDAÇÃO E DUPLICIDADE  /  03 DE 04", "F01.2 · Validação e duplicidade")
    d.text("d-entry", "ENTRADA  /  A loja solicitou o envio no formulário · nenhum novo contato foi criado nesta página", 58, 238, 1648, 27, 15)
    d.lane("sistema", "SISTEMA", "Checagens no envio", 290, 240)
    d.lane("loja", "LOJA", "Escolha e correção", 530, 436, "#FFFFFF")
    d.event("d-start", "Envio solicitado", 252, 410, "sistema")
    d.decision("d-available", "Loja\ndisponível?", 340, 348, lane="sistema")
    d.decision("d-valid", "Dados\nválidos?", 650, 348, lane="sistema")
    d.decision("d-duplicate", "Já existe\npendente?", 960, 348, lane="sistema")
    d.continuation("d-send", "F01.3\nSeguir para envio", 1430, 377, "sistema", 214)
    d.task("d-paused", "Informar pausa e\npreservar rascunho", 309, 584, 220, 84, "loja", "attention")
    d.continuation("d-wait", "Aguardar retomada\nNovos envios bloqueados", 294, 778, "loja", 250, 82)
    d.task("d-correct", "Indicar campos inválidos\ne preservar os demais", 619, 584, 220, 84, "loja")
    d.continuation("d-back", "F01.1\nVoltar ao formulário", 619, 778, "loja", 220, 82)
    d.decision("d-choice", "Como\ncontinuar?", 960, 564, lane="loja")
    d.task("d-consult", "Consultar o contato\nexistente", 929, 778, 220, 84, "loja")
    d.event("d-no-new", "Sem criar novo contato\nRascunho preservado", 1290, 820, "loja", True)
    d.edge("d-e01", "d-start", "d-available")
    d.edge("d-e02", "d-available", "d-valid", "Sim")
    d.edge("d-e03", "d-available", "d-paused", "Não", exit=(.5,1), entry=(.5,0))
    d.edge("d-e04", "d-paused", "d-wait", exit=(.5,1), entry=(.5,0))
    d.edge("d-e05", "d-valid", "d-duplicate", "Sim")
    d.edge("d-e06", "d-valid", "d-correct", "Não", exit=(.5,1), entry=(.5,0))
    d.edge("d-e07", "d-correct", "d-back", exit=(.5,1), entry=(.5,0))
    d.edge("d-e08", "d-duplicate", "d-send", "Não")
    d.edge("d-e09", "d-duplicate", "d-choice", "Sim", exit=(.5,1), entry=(.5,0))
    d.edge("d-e10", "d-choice", "d-consult", "Consultar", exit=(.5,1), entry=(.5,0))
    d.edge("d-e11", "d-choice", "d-send", "Enviar novamente", exit=(1,.5), entry=(.5,1), points=[(1537,626)])
    d.edge("d-e12", "d-consult", "d-no-new", tone="teal")
    d.note("d-rules", "CAMPOS", "Referência 1–40 · mensagem 5–500 · nome opcional até 60. Telefone: DDD + número, 10–11 dígitos. Primeiro inválido recebe foco.", 56, 1001, 790)
    d.note("d-compare", "COMPARAÇÃO DE REPETIÇÃO", "Mesma loja + referência literal, sem espaços nas pontas. Preservar caixa e zeros: “001” ≠ “1”; “ABC” ≠ “abc”; “0” é válido.", 920, 1001, 784)
    return d


def delivery_result():
    d = Diagram("f01-3-resultado-recuperacao", "Confirmar o envio ou recuperar a tentativa", "F01 · sucesso exige registro confirmado; uma resposta incerta não autoriza criar outra solicitação.", "F01.3  /  RESULTADO E RECUPERAÇÃO  /  04 DE 04", "F01.3 · Resultado e recuperação")
    d.text("r-entry", "ENTRADA  /  Dados válidos · revisão de repetição concluída · revalidar disponibilidade ao efetivar o envio", 58, 238, 1648, 27, 15)
    d.lane("sistema", "SISTEMA", "Experiência + mock", 290, 256)
    d.lane("loja", "LOJA", "Resultado e continuidade", 546, 420, "#FFFFFF")
    d.continuation("r-from", "F01.2\nEnvio liberado", 245, 368, "sistema", 190, 76)
    d.task("r-process", "Revalidar loja e\nprocessar o envio", 510, 364, 240, 84, "sistema", "system")
    d.decision("r-result", "Qual foi\no resultado?", 870, 344, 180, 124, "sistema")
    d.task("r-created", "Disponibilizar\ncontato pendente", 1300, 364, 280, 84, "sistema", "success")
    d.task("r-known-failure", "Informar falha ou pausa\ne preservar rascunho", 560, 624, 260, 84, "loja", "attention")
    d.task("r-uncertain", "Informar resultado incerto\ne preservar rascunho", 910, 624, 270, 84, "loja", "attention")
    d.task("r-watch", "Mostrar acompanhamento\ne oferecer salvar contato", 1300, 624, 280, 84, "loja", "success")
    d.continuation("r-retry", "Nova tentativa\ndo mesmo envio", 754, 824, "loja", 270, 82)
    d.continuation("r-complete", "F01.1\nSolicitação criada", 1320, 824, "loja", 240, 82)
    d.edge("r-e01", "r-from", "r-process")
    d.edge("r-e02", "r-process", "r-result")
    d.edge("r-e03", "r-result", "r-created", "Criação confirmada", tone="teal")
    d.edge("r-e04", "r-result", "r-known-failure", "Falha conhecida / loja pausada", exit=(.25,1), entry=(.5,0), points=[(915,580),(690,580)])
    d.edge("r-e05", "r-result", "r-uncertain", "Sem resposta conclusiva", exit=(.75,1), entry=(.5,0), points=[(1005,578),(1045,578)])
    d.edge("r-e06", "r-created", "r-watch", exit=(.5,1), entry=(.5,0), tone="teal")
    d.edge("r-e07", "r-watch", "r-complete", exit=(.5,1), entry=(.5,0), tone="teal")
    d.edge("r-e08", "r-known-failure", "r-retry", "Quando disponível", exit=(.5,1), entry=(.25,0), points=[(690,770),(821.5,770)])
    d.edge("r-e09", "r-uncertain", "r-retry", "Tentar novamente", exit=(.5,1), entry=(.75,0), points=[(1045,770),(956.5,770)])
    d.note("r-idempotency", "CONTRATO PARA A ENGENHARIA", "A nova tentativa retorna ao processamento desta página. Reconhecer o mesmo envio para impedir duplicação; reenvio consciente é outra solicitação.", 56, 1001, 790, "blue")
    d.note("r-limits", "SEM SUCESSO ANTECIPADO", "Bloquear clique repetido durante o envio. Salvar preferência é independente da criação. Loja pausada precisa estar disponível antes de tentar de novo.", 920, 1001, 784)
    return d


def main():
    (ROOT/"originais").mkdir(parents=True, exist_ok=True)
    (ROOT/"exports").mkdir(exist_ok=True)
    diagrams = [overview(), main_flow(), validation(), delivery_result()]
    items = [d.save() for d in diagrams]
    book = ET.Element("mxfile", host="app.diagrams.net", agent="Chama documentation", version="29.0.0")
    for d in diagrams: book.append(d.file.find("diagram"))
    ET.indent(book, space="  ")
    (ROOT/"originais/chama-marco-01.drawio").write_text(ET.tostring(book, encoding="unicode"), encoding="utf-8")
    (ROOT/"diagramas.json").write_text(json.dumps(dict(version="0.4", milestone="01", approved=False,
        notation="Fluxograma com raias; não reivindica conformidade BPMN 2.0", diagrams=items), ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(dict(diagrams=len(items), pages=len(book), output=str(ROOT)), ensure_ascii=False))


if __name__ == "__main__":
    main()
