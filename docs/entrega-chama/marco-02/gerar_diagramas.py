"""Marco 02: autoria documental; reaproveita o padrão aprovado sem reescrevê-lo."""
from pathlib import Path
import importlib.util
import json
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("chama_diagram_style", ROOT.parent/"diagramas-v04/gerar_diagramas.py")
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)
base.ROOT = ROOT
C = base.COLORS


class Diagram(base.Diagram):
    def __init__(self, key, title, subtitle, code, category, subject):
        super().__init__(key, title, subtitle, code+"  /  MARCO 02", code+" · "+subject)
        self.code, self.category, self.subject = code, category, subject
        self.set_value("revision", "MARCO 02  ·  v0.5  ·  PARA REVISÃO")
        self.set_value("footer", "15 NOV 2026  /  PADRÃO APROVADO  /  CONTEÚDO PARA REVISÃO")

    def set_value(self, key, value):
        self.root.find(f"mxCell[@id='{key}']").set("value", value)
        self.boxes[key]["label"] = value

    def context(self, value):
        self.text("context", value, 58, 238, 1648, 28, 15)

    def notes(self, left, right):
        self.note("note-left", left[0], left[1], 56, 1005, 790, left[2] if len(left)>2 else "muted")
        self.note("note-right", right[0], right[1], 920, 1005, 784, right[2] if len(right)>2 else "muted")

    def group(self, key, label, x, y, w, h, fill="#FAFCFD"):
        self.vertex(key,"",x,y,w,h,f"rounded=0;fillColor={fill};strokeColor={C['border']};",semantic="container")
        self.lanes[key]=(x,y)
        self.text(key+"-title",label,20,16,w-40,32,17,color=C['ink'],bold=True,parent=key)

    def save(self):
        result=super().save()
        result.update(code=self.code,category=self.category,subject=self.subject,status="conteudo-para-revisao")
        return result


def f021():
    d=Diagram("f02-1-leitura-retorno","Ler, escolher e retornar à loja","F02 · leitura em curso tem precedência sobre a chegada de novos contatos.","F02.1","entregador","Leitura e retorno")
    d.context("ENTRADA  /  Entregador selecionado · consulta da loja vinculada · aparelho parado para interação")
    d.lane("sistema","SISTEMA","Recorte e atualização",290,230)
    d.lane("entregador","ENTREGADOR","Leitura e ligação",520,438,"#FFFFFF")
    d.event("start","Consultar contatos",252,400,"sistema")
    d.decision("pending","Há contatos\npendentes?",340,338,lane="sistema")
    d.task("oldest","Destacar o pendente\nmais antigo",650,358,230,84,"sistema","system")
    d.task("read","Ler contexto e\ntelefone de retorno",1000,578,240,84,"entregador")
    d.task("dial","Abrir o discador",1390,578,230,84,"entregador")
    d.task("empty","Informar ausência\nde pendências",309,592,220,84,"entregador")
    d.continuation("attended","Consultar atendidos",309,804,"entregador",220)
    d.task("choose","Manter destaque ou\nescolher na lista",650,578,230,84,"entregador")
    d.continuation("return","F02.2\nVoltar ao mesmo contato",1370,804,"entregador",270,82)
    d.edge("e01","start","pending")
    d.edge("e02","pending","oldest","Sim")
    d.edge("e03","pending","empty","Não",exit=(.5,1),entry=(.5,0))
    d.edge("e04","empty","attended",exit=(.5,1),entry=(.5,0))
    d.edge("e05","oldest","choose",exit=(.5,1),entry=(.5,0))
    d.edge("e06","choose","read","Contato escolhido")
    d.edge("e07","read","dial")
    d.edge("e08","dial","return","Ao retornar",exit=(.5,1),entry=(.5,0))
    d.notes(("CONTINUIDADE","Lista abre por botão ou gesto. Novo contato atualiza aviso sem trocar a seleção nem a leitura atual."),("EVIDÊNCIA LIMITADA","Abrir discador não comprova ligação realizada e não muda o contato para atendido.","teal"))
    return d


def f022():
    d=Diagram("f02-2-confirmacao","Confirmar a conversa com segurança","F02 · cancelar ou falhar mantém o contato pendente; só o entregador confirma a conversa.","F02.2","entregador","Confirmação da conversa")
    d.context("ENTRADA  /  Mesmo contato preservado após o discador · situação reconciliada antes da ação")
    d.lane("entregador","ENTREGADOR","Confirmação explícita",290,260)
    d.lane("sistema","SISTEMA","Registro e resultado",550,408,"#FFFFFF")
    d.continuation("from","F02.1\nContato em leitura",246,368,"entregador",200,76)
    d.task("action","Acionar\n“Já conversei”",520,364,220,84,"entregador","accent")
    d.decision("confirm","Confirmar\na conversa?",865,344,180,124,"entregador")
    d.continuation("cancel","Cancelar\nContinuar pendente",1200,368,"entregador",300,76)
    d.task("persist","Registrar confirmação\nsem evento repetido",835,620,240,84,"sistema","system")
    d.decision("success","Registro\nconfirmado?",1190,600,180,124,"sistema")
    d.task("done","Mostrar atendido\ne preservar histórico",1440,620,210,84,"sistema","success")
    d.continuation("failure","Falha: manter pendente\ne permitir nova tentativa",1000,812,"sistema",300,82)
    d.edge("e01","from","action")
    d.edge("e02","action","confirm")
    d.edge("e03","confirm","cancel","Não")
    d.edge("e04","confirm","persist","Sim",exit=(.5,1),entry=(.5,0))
    d.edge("e05","persist","success")
    d.edge("e06","success","done","Sim")
    d.edge("e07","success","failure","Não",exit=(.5,1),entry=(.5,0),points=[(1280,780),(1150,780)])
    d.notes(("DEPOIS DO SUCESSO","Mostrar primeiro o resultado do contato atual; só depois oferecer a próxima pendência."),("SEM DEPENDÊNCIA DE APOIO","A confirmação não exige pedido de apoio nem ciência do Admin. Apoio deixa de exigir ação ao atender.","teal"))
    return d


def f03():
    d=Diagram("f03-apoio-ciencia","Pedir apoio sem bloquear o atendimento","F03 · pedido único por contato; ciência opcional; histórico preservado após a conversa.","F03","entregador","Apoio e ciência")
    d.context("ENTRADA  /  Contato pendente · ações são válidas somente enquanto o contato continuar pendente")
    d.lane("entregador","ENTREGADOR","Escolha de apoio",290,216)
    d.lane("operacao","OPERAÇÃO","Ciência opcional",506,228,"#FFFFFF")
    d.lane("sistema","SISTEMA","Sinais e histórico",734,224)
    d.event("start","Contato pendente",250,396,"entregador")
    d.task("ask","Solicitar apoio\nse necessário",330,354,220,84,"entregador")
    d.task("request","Registrar pedido único\ne avisar a operação",650,794,250,84,"sistema","system")
    d.task("ack","Registrar ciência\nse desejar",1020,566,240,84,"operacao")
    d.task("ack-record","Guardar ciência\numa única vez",1015,794,250,84,"sistema","system")
    d.continuation("talk","F02.2\nConfirmar conversa",1390,354,"entregador",250,84)
    d.task("close","Encerrar necessidade\nde apoio; manter eventos",1390,794,250,84,"sistema","success")
    d.edge("e01","start","ask","Opcional")
    d.edge("e02","ask","request","Após sucesso",exit=(.5,1),entry=(0,.5),points=[(440,836)])
    d.edge("e03","request","ack","Se o Admin agir",exit=(1,.5),entry=(0,.5),points=[(950,836),(950,608)])
    d.edge("e04","ack","ack-record",exit=(.5,1),entry=(.5,0))
    d.edge("e05","start","talk","Pode confirmar sem apoio ou ciência",exit=(.5,0),entry=(.5,0),points=[(250,322),(1515,322)],label_offset=(0,-12))
    d.edge("e06","talk","close","Atendimento confirmado",exit=(.5,1),entry=(.5,0),tone="teal")
    d.notes(("O QUE CADA PESSOA VÊ","Entregador: “Apoio solicitado”. Loja: “Operação avisada”. Ciência não comprova ajuda externa."),("GUARDAS E RECUPERAÇÃO","Falha não antecipa sucesso. Sem apoio ou ciência repetidos; contato atendido não aceita ações tardias.","amber"))
    return d


def f041():
    d=Diagram("f04-1-busca-filtros","Localizar contatos na operação","F04 · busca por referência e filtros separados combinam resultados sem mudar o cenário.","F04.1","operacao","Busca e filtros")
    d.context("ENTRADA  /  Admin selecionado · referência vazia e filtros em “Todos” no estado inicial")
    d.lane("admin","OPERAÇÃO","Busca e filtros",290,250)
    d.lane("sistema","SISTEMA","Recorte da consulta",540,418,"#FFFFFF")
    d.event("start","Abrir consulta",250,400,"admin")
    d.task("filter","Informar referência,\nstatus, loja e entregador",330,358,260,84,"admin")
    d.task("query","Combinar os filtros\nsem alterar registros",700,604,240,84,"sistema","system")
    d.decision("found","Consulta\nbem-sucedida?",1060,584,180,124,"sistema")
    d.task("results","Mostrar resultados\nou vazio da combinação",1390,604,250,84,"sistema")
    d.continuation("retry","Falha de consulta\nOferecer tentar novamente",1020,808,"sistema",300,82)
    d.continuation("detail","F04.2\nAbrir detalhe",1400,358,"admin",230,84)
    d.edge("e01","start","filter")
    d.edge("e02","filter","query","Aplicar consulta",exit=(1,.5),entry=(0,.5),points=[(635,400),(635,646)])
    d.edge("e03","query","found")
    d.edge("e04","found","results","Sim")
    d.edge("e05","found","retry","Não",exit=(.5,1),entry=(.5,0))
    d.edge("e06","results","detail","Escolher resultado",exit=(.5,0),entry=(.5,1))
    d.notes(("COMBINAÇÃO SEM VÍNCULO","Mostrar vazio; não corrigir filtros silenciosamente. “Limpar filtros” restaura referência vazia e “Todos”."),("INDICADORES E CONTAGEM","Indicadores do cenário não mudam por acidente. Identificar o recorte e informar a quantidade de resultados."))
    return d


def f042():
    d=Diagram("f04-2-detalhe-retorno","Inspecionar o histórico e voltar à consulta","F04 · fatos registrados na linha do tempo; retorno preserva o contexto da operação.","F04.2","operacao","Detalhe e retorno")
    d.context("ENTRADA  /  Contato escolhido nos resultados de F04.1 · busca, filtros, foco e posição preservados")
    d.lane("admin","OPERAÇÃO","Inspeção do contato",290,260)
    d.lane("sistema","SISTEMA","Conteúdo e continuidade",550,408,"#FFFFFF")
    d.continuation("from","F04.1\nContato escolhido",245,368,"admin",200,76)
    d.task("inspect","Ler contexto, responsáveis\ne linha do tempo",540,364,270,84,"admin")
    d.decision("action","Há ação\nnecessária?",950,344,180,124,"admin")
    d.continuation("support","F03 · ciência opcional\nF05 · disponibilidade",1360,368,"admin",280,76)
    d.task("close","Receber fechamento\ndo detalhe",565,654,220,84,"sistema")
    d.task("restore","Restaurar busca, filtros,\nfoco e posição da lista",950,654,300,84,"sistema","system")
    d.event("back","Mesma consulta",1470,696,"sistema",True)
    d.edge("e01","from","inspect")
    d.edge("e02","inspect","action")
    d.edge("e03","action","support","Sim")
    d.edge("e04","action","close","Fechar após consulta",exit=(.5,1),entry=(.5,0),points=[(1040,600),(675,600)])
    d.edge("e05","close","restore")
    d.edge("e06","restore","back",tone="teal")
    d.notes(("FATOS, SEM INFERÊNCIA","Não inventar leitura, ligação realizada, ajuda prestada ou solução da entrega. Mostrar ator e horário dos eventos."),("APÓS UMA AÇÃO","Ação concluída ou cancelada retorna ao detalhe e permite fechá-lo preservando o contexto. Falha tem recuperação própria."))
    return d


def f05():
    d=Diagram("f05-disponibilidade","Pausar ou retomar uma loja","F05 · disponibilidade muda somente após confirmação do registro; outras lojas seguem independentes.","F05","operacao","Disponibilidade da loja")
    d.context("ENTRADA  /  Uma loja selecionada pelo Admin · contatos anteriores continuam disponíveis")
    d.lane("admin","OPERAÇÃO","Uma loja por ação",290,250)
    d.lane("sistema","SISTEMA","Disponibilidade e eventos",540,418,"#FFFFFF")
    d.event("start","Selecionar loja",250,400,"admin")
    d.task("review","Escolher pausar/retomar\ne conferir o efeito",335,358,260,84,"admin")
    d.decision("confirm","Confirmar\na alteração?",760,338,180,124,"admin")
    d.continuation("cancel","Cancelar\nManter disponibilidade",1220,358,"admin",310,84)
    d.task("persist","Registrar mudança\nsomente da loja escolhida",730,624,260,84,"sistema","system")
    d.decision("success","Registro\nconfirmado?",1110,604,180,124,"sistema")
    d.task("changed","Atualizar disponibilidade\ne guardar evento",1390,624,260,84,"sistema","success")
    d.continuation("failure","Falha: manter estado\ne permitir nova tentativa",1050,818,"sistema",300,82)
    d.edge("e01","start","review");d.edge("e02","review","confirm");d.edge("e03","confirm","cancel","Não")
    d.edge("e04","confirm","persist","Sim",exit=(.5,1),entry=(.5,0))
    d.edge("e05","persist","success");d.edge("e06","success","changed","Sim")
    d.edge("e07","success","failure","Não",exit=(.5,1),entry=(.5,0))
    d.notes(("PAUSAR NÃO APAGA","Bloquear novas solicitações nessa loja; preservar rascunho e contatos. Retomar libera envio sem recriar registros."),("PAUSA COM FORMULÁRIO ABERTO","Revalidar disponibilidade ao enviar. Se a loja foi pausada, recusar sem perder dados. Outra loja não é afetada.","amber"))
    return d


def f00():
    d=Diagram("f00-entrada-independente","Entrar e trocar identidade sem interferência","F00 · cada experiência seleciona sua identidade fictícia e mantém o próprio contexto.","F00","continuidade","Entrada independente")
    d.context("ENTRADA  /  Abrir o app da Loja, Entregador ou Operação · não existe seletor global de papel")
    d.lane("pessoa","PESSOA","No app escolhido",290,240)
    d.lane("sistema","SISTEMA","Recorte e isolamento",530,428,"#FFFFFF")
    d.event("start","Abrir experiência",250,400,"pessoa")
    d.task("choose","Selecionar identidade\nfictícia desse app",340,358,260,84,"pessoa")
    d.task("invalidate","Invalidar consulta\ndo contexto anterior",730,604,260,84,"sistema","system")
    d.task("load","Carregar sessão\ne recorte corretos",1120,604,250,84,"sistema","system")
    d.continuation("ready","Exibir a tarefa\ndo público escolhido",1440,604,"sistema",220,84)
    d.task("change","Trocar identidade\nneste app",1100,358,260,84,"pessoa")
    d.edge("e01","start","choose")
    d.edge("e02","choose","invalidate","Confirmar escolha",exit=(1,.5),entry=(0,.5),points=[(650,400),(650,646)])
    d.edge("e03","invalidate","load");d.edge("e04","load","ready")
    d.edge("e05","change","invalidate","Após nova escolha",exit=(.5,1),entry=(.5,0),points=[(1230,568),(860,568)])
    d.text("exit-rule","Ao sair: limpar este contexto\ne voltar à seleção.",730,360,300,84,16)
    d.notes(("ISOLAMENTO","Identidade, saída e tema de um app não alteram os outros. Cache antigo não aparece como consulta atualizada."),("IDENTIDADE DE DEMONSTRAÇÃO","Participantes são predefinidos no cenário; não há cadastro nem autenticação de produção nesta entrega."))
    return d


def f06():
    d=Diagram("f06-contato-habitual","Salvar um contato sem alterar a solicitação","F06 · preferência local por loja e navegador; o telefone de um envio pode ser diferente.","F06","continuidade","Contato habitual")
    d.context("ENTRADA  /  Oferta após envio confirmado quando cabível, ou configurações da loja selecionada")
    d.lane("loja","LOJA","Escolha de preferência",290,250)
    d.lane("sistema","SISTEMA","Persistência local",540,418,"#FFFFFF")
    d.event("start","Editar contato",250,400,"loja")
    d.task("edit","Conferir nome\ne telefone habitual",335,358,250,84,"loja")
    d.decision("save","Salvar\nalterações?",760,338,180,124,"loja")
    d.continuation("cancel","Cancelar / Agora não\nManter preferência anterior",1210,358,"loja",320,84)
    d.task("persist","Validar e salvar\npara esta loja/navegador",730,624,260,84,"sistema","system")
    d.decision("success","Preferência\nsalva?",1110,604,180,124,"sistema")
    d.task("done","Confirmar preferência\nsem alterar o contato criado",1390,624,260,84,"sistema","success")
    d.continuation("failure","Preservar edição\ne oferecer nova tentativa",1050,818,"sistema",300,82)
    d.edge("e01","start","edit");d.edge("e02","edit","save");d.edge("e03","save","cancel","Não")
    d.edge("e04","save","persist","Sim",exit=(.5,1),entry=(.5,0));d.edge("e05","persist","success")
    d.edge("e06","success","done","Sim");d.edge("e07","success","failure","Não",exit=(.5,1),entry=(.5,0))
    d.notes(("DUAS INFORMAÇÕES DIFERENTES","Editar telefone pontualmente no formulário não sobrescreve a preferência. Salvar é uma escolha explícita."),("SEM EFEITO RETROATIVO","Falha ao salvar não desfaz solicitação confirmada. Trocar loja não reaproveita o contato habitual da outra.","teal"))
    return d


def f07():
    d=Diagram("f07-aparencia","Escolher aparência em cada experiência","F07 · Sistema, Claro e Escuro preservam a informação e o contexto de uso.","F07","continuidade","Aparência independente")
    d.context("ENTRADA  /  Configurações do app em uso · escolha de aparência independente por experiência")
    d.lane("pessoa","PESSOA","Preferência de aparência",290,250)
    d.lane("sistema","SISTEMA","Tema e continuidade",540,418,"#FFFFFF")
    d.event("start","Abrir aparência",250,400,"pessoa")
    d.decision("mode","Qual\naparência?",380,338,180,124,"pessoa")
    d.task("system","Sistema\nAcompanhar dispositivo",730,358,270,84,"pessoa")
    d.task("explicit","Claro ou Escuro\nEscolha explícita",1220,358,270,84,"pessoa")
    d.task("follow","Atualizar quando o tema\ndo dispositivo mudar",730,624,270,84,"sistema","system")
    d.task("apply","Aplicar e guardar\npreferência deste app",1220,624,270,84,"sistema","system")
    d.continuation("continue","Continuar no mesmo contexto\nsem afetar os demais apps",1010,824,"sistema",380,82)
    d.edge("e01","start","mode");d.edge("e02","mode","system","Sistema")
    d.edge("e03","mode","explicit","Claro / Escuro",exit=(.5,0),entry=(.5,0),points=[(470,312),(1355,312)],label_offset=(0,-12))
    d.edge("e04","system","follow",exit=(.5,1),entry=(.5,0))
    d.edge("e05","follow","apply","Enquanto Sistema estiver ativo")
    d.edge("e06","explicit","apply",exit=(.5,1),entry=(.5,0))
    d.edge("e07","apply","continue",exit=(.5,1),entry=(.5,0),points=[(1355,778),(1200,778)])
    d.notes(("MESMA EXPERIÊNCIA","Tema não troca identidade, rascunho, seleção, foco ou filtros. Os estados comunicam o mesmo significado."),("DIREÇÃO VISUAL POSTERIOR","O comportamento do tema está especificado; cores finais, componentes e telas ainda não foram aprovados."))
    return d


def f081():
    d=Diagram("f08-1-conexao-recuperacao","Recuperar conexão sem esconder a situação","F08 · consulta falha, lista vazia e última consulta desatualizada são situações diferentes.","F08.1","continuidade","Conexão e recuperação")
    d.context("ENTRADA  /  Uma consulta ou ação ficou indisponível · não existe promessa de fila offline de mutações")
    d.lane("sistema","SISTEMA","Situação dos dados",290,260)
    d.lane("pessoa","PESSOA","Continuidade e tentativa",550,408,"#FFFFFF")
    d.event("start","Falha / sem conexão",250,400,"sistema")
    d.decision("cached","Há consulta\nanterior válida?",380,338,180,124,"sistema")
    d.task("stale","Manter última consulta\ncom aviso de desatualização",760,358,290,84,"sistema","attention")
    d.task("error","Ver falha, sem uma\nfalsa lista vazia",349,634,240,84,"pessoa","attention")
    d.task("retry","Tentar novamente\nquando houver conexão",1150,634,280,84,"pessoa")
    d.continuation("reconcile","Aguardar reconciliação\nantes de retomar ações",1150,824,"pessoa",300,82)
    d.edge("e01","start","cached");d.edge("e02","cached","stale","Sim")
    d.edge("e03","cached","error","Não",exit=(.5,1),entry=(.5,0))
    d.edge("e04","stale","retry",exit=(1,.5),entry=(.5,0),points=[(1290,400)])
    d.edge("e05","error","retry","Dados preservados")
    d.edge("e06","retry","reconcile",exit=(.5,1),entry=(.5,0))
    d.notes(("SEM ENVIO FANTASMA","Preservar rascunho e bloquear mutações indisponíveis. Não reenviar automaticamente após reconectar."),("RESPOSTA INCERTA","Antes de repetir uma ação, reconhecer a mesma tentativa. Sucesso só com confirmação do mock; ver F01.3."))
    return d


def f082():
    d=Diagram("f08-2-mudanca-sessao","Reconhecer uma nova sessão do cenário","F08 · registros operacionais em memória não têm garantia de persistência entre reinícios.","F08.2","continuidade","Mudança de sessão")
    d.context("ENTRADA  /  Serviço mockado reiniciado · a sessão retornada difere daquela da última consulta")
    d.lane("sistema","CONSULTA","Resposta recebida",290,270)
    d.lane("pessoa","APP EM USO","Reconciliação e aviso",560,398,"#FFFFFF")
    d.event("start","Resposta do cenário",250,410,"sistema")
    d.decision("same","Mesma\nsessão?",380,348,180,124,"sistema")
    d.task("normal","Atualizar consulta\nno recorte atual",800,368,260,84,"sistema","system")
    d.task("invalidate","Invalidar registros\ne cache da sessão antiga",350,644,260,84,"pessoa","attention")
    d.task("notify","Informar mudança\nde sessão do cenário",800,644,260,84,"pessoa")
    d.task("reload","Recarregar dados\nno contexto válido",1270,644,280,84,"pessoa","system")
    d.continuation("ready","Continuar com dados\nda sessão atual",1270,824,"pessoa",280,82)
    d.edge("e01","start","same");d.edge("e02","same","normal","Sim")
    d.edge("e03","same","invalidate","Não",exit=(.5,1),entry=(.5,0))
    d.edge("e04","invalidate","notify");d.edge("e05","notify","reload");d.edge("e06","reload","ready",exit=(.5,1),entry=(.5,0))
    d.notes(("PREFERÊNCIAS PERTINENTES","Tema por app e contato habitual por loja/navegador permanecem. Preferências não restauram contatos operacionais."),("CONTEXTO ANTIGO NÃO É ATUAL","Seleção ou detalhe de registro antigo precisa ser reconciliado; nenhum atendimento é recriado por preferência local."))
    return d


def states_contact():
    d=Diagram("s01-contato-apoio","Contato e apoio têm ciclos diferentes","S01 · atendimento muda por confirmação do entregador; apoio é um sinal paralelo.","S01","estados","Contato e apoio")
    d.context("NOTAÇÃO  /  Caixas representam estados; setas nomeiam os eventos que produzem a transição")
    d.lane("contact","CONTATO","Estado do atendimento",290,240)
    d.lane("support","APOIO","Sinal paralelo",530,428,"#FFFFFF")
    d.event("created","Criação confirmada",250,402,"contact")
    d.task("pending","Pendente",440,360,260,84,"contact")
    d.task("attended","Atendida",1320,360,260,84,"contact","success")
    d.task("none","Sem pedido",300,616,240,84,"support")
    d.task("asked","Apoio solicitado",710,616,250,84,"support")
    d.task("ack","Ciência registrada",1160,616,250,84,"support")
    d.task("closed","Sem ação de apoio exigida\nHistórico preservado",920,824,360,84,"support","success")
    d.edge("e01","created","pending")
    d.edge("e02","pending","attended","Entregador confirma que conversou",tone="teal")
    d.edge("e03","none","asked","Entregador pede apoio")
    d.edge("e04","asked","ack","Admin registra ciência (opcional)")
    d.edge("e05","asked","closed","Atendimento confirmado",exit=(.5,1),entry=(.25,0),points=[(835,770),(1010,770)])
    d.edge("e06","ack","closed","Atendimento confirmado",exit=(.5,1),entry=(.75,0),points=[(1285,770),(1190,770)])
    d.notes(("NÃO SÃO TRANSIÇÕES DE ATENDIMENTO","Ler, abrir discador, solicitar apoio e registrar ciência mantêm o contato pendente."),("GUARDAS","Um pedido e uma ciência por contato. Atendida não aceita apoio ou ciência tardia. Não há reabertura nesta versão."))
    return d


def states_store():
    d=Diagram("s02-disponibilidade","Disponível e pausada: efeitos da mudança","S02 · pausa bloqueia novas criações; não modifica o ciclo dos contatos já registrados.","S02","estados","Disponibilidade da loja")
    d.context("NOTAÇÃO  /  Estados confirmados; ações canceladas ou falhas não produzem transição")
    d.group("store","DISPONIBILIDADE DA LOJA ESCOLHIDA",56,300,1648,410)
    d.task("available","Disponível\nPode solicitar novo contato",310,460,350,100,"store","success")
    d.task("paused","Pausada\nNovas solicitações bloqueadas",1120,460,350,100,"store","attention")
    d.edge("e01","available","paused","Admin confirma pausa + registro bem-sucedido",exit=(.5,0),entry=(.5,0),points=[(485,412),(1295,412)],label_offset=(0,-12))
    d.edge("e02","paused","available","Admin confirma retomada + registro bem-sucedido",exit=(.5,1),entry=(.5,1),points=[(1295,640),(485,640)],label_offset=(0,14))
    d.note("preserve","O QUE PERMANECE","Contatos anteriores, histórico e rascunho da loja. Outras lojas não mudam de disponibilidade.",56,780,790,"teal")
    d.note("race","AÇÃO EM ANDAMENTO","Formulário aberto não garante envio. Revalidar disponibilidade no registro e preservar dados se houver recusa.",920,780,784,"amber")
    d.notes(("SEM TRANSIÇÃO","Cancelar a confirmação ou receber falha mantém o estado anterior."),("REFERÊNCIA","F05 descreve escolha, confirmação e recuperação. Não há pausa automática por tempo ou quantidade."))
    return d


def states_query():
    d=Diagram("s03-estados-consulta","Consulta vazia não é consulta com falha","S03 · o estado informa o que sabemos sobre os dados e quando podemos agir.","S03","estados","Estados de consulta")
    d.context("NOTAÇÃO  /  Estados de consulta; um resultado atualizado pode conter zero registros")
    d.task("loading","Carregando\nAguardando resposta",260,350,280,94,tone="system")
    d.task("fresh","Atualizada\nCom ou sem resultados",1150,350,310,94,tone="success")
    d.task("failed","Falha\nSem consulta anterior válida",260,730,310,94,tone="attention")
    d.task("stale","Desatualizada\nÚltima consulta identificada",1150,730,310,94,tone="attention")
    d.edge("e01","loading","fresh","Resposta válida")
    d.edge("e02","loading","failed","Falha sem dados prévios",exit=(.5,1),entry=(.5,0))
    d.edge("e03","fresh","stale","Perda de atualização / conexão",exit=(.5,1),entry=(.5,0))
    d.edge("e04","failed","loading","Tentar novamente",exit=(0,.5),entry=(0,.5),points=[(180,777),(180,397)],label_offset=(-8,0))
    d.edge("e05","stale","fresh","Reconciliação bem-sucedida",exit=(1,.5),entry=(1,.5),points=[(1550,777),(1550,397)],label_offset=(5,0))
    d.edge("e06","loading","stale","Falha com dados prévios",exit=(1,1),entry=(0,0),points=[(830,550),(1080,550)],label_offset=(0,-15))
    d.notes(("VAZIO É RESULTADO VÁLIDO","“Nenhum resultado” pertence a Atualizada. Não esconder erro atrás de uma lista vazia."),("NOVA SESSÃO","Registros da sessão anterior não são uma consulta válida da sessão atual. F08.2 invalida e recarrega o contexto."))
    return d


def blueprint():
    d=Diagram("b01-blueprint","Onde a experiência depende da operação","B01 · blueprint proposto: ações no produto, processamento e trabalho fora do aplicativo.","B01","jornadas","Blueprint do serviço")
    d.context("LEITURA  /  Colunas são etapas; linhas separam camadas. Apoio é opcional, sem bloquear a confirmação.")
    xs=[256,626,996,1366];widths=[346,346,346,338]
    for i,(label,x,w) in enumerate(zip(["SOLICITAR","LER E RETORNAR","APOIAR, SE PRECISAR","CONFIRMAR"],xs,widths)):
        d.text("phase-"+str(i),label,x,290,w,40,15,bold=True,color=C['ink'])
    rows=[("visible","NO PRODUTO",350,144,["Loja preenche e envia;\nacompanha pendência.","Entregador lê contexto,\nescolhe contato e abre discador.","Entregador pede apoio.\nAdmin pode registrar ciência.","Entregador confirma conversa.\nLoja vê contato atendido."]),
          ("system","SISTEMA",494,144,["Validar, reconhecer tentativa\ne registrar no mock.","Disponibilizar consulta e aviso\ninterno simulado.","Registrar sinais únicos\ncom ator e horário.","Registrar atendimento, atualizar\nconsultas e manter histórico."]),
          ("outside","FORA DO APP",638,144,["Ocorrência e contexto\nexistem na operação da loja.","Ligação e conversa\nacontecem fora do produto.","Ajuda operacional externa\nnão é comprovada pela ciência.","Resolver a entrega continua\nfora do escopo do piloto."]),
          ("recovery","RECUPERAÇÃO",782,144,["Preservar dados se houver\npausa, erro ou resposta incerta.","Preservar leitura ao chegar\nnovo aviso ou voltar do discador.","Não antecipar sucesso nem\nrepetir pedido ou ciência.","Cancelar ou falhar mantém\no contato pendente."])]
    for key,label,y,h,cells in rows:
        d.lane(key,label,"Camada do serviço",y,h,"#FFFFFF" if key in ["system","recovery"] else "#FAFCFD")
        for i,(text,x,w) in enumerate(zip(cells,xs,widths)):
            d.text(key+str(i),text,x-56+12,24,w-24,88,18,color=C['ink'] if key=="visible" else C['muted'],parent=key)
    d.notes(("PROPOSTA, NÃO PESQUISA OBSERVADA","Jornadas são hipóteses documentadas. Não atribuir emoções, médias de tempo ou resultados de entrevistas inexistentes."),("SEM PROMESSAS EXTERNAS","Não há chat, push externo comprovado ou solução de entrega registrada. Ciência não equivale a ajuda prestada."))
    return d


def navigation():
    d=Diagram("a01-navegacao","Três experiências, três pontos de entrada","A01 · mapa de navegação proposto; não são telas nem rotas já implementadas.","A01","arquitetura","Navegação por público")
    d.context("LEITURA  /  Cada coluna é um app; áreas secundárias retornam à tarefa principal preservando o contexto")
    cols=[("loja","LOJA · WEB DESKTOP RESPONSIVA",56,[("Solicitar e acompanhar",370),("Detalhe do contato",555),("Contato habitual / Aparência",740)]),
          ("courier","ENTREGADOR · PWA NO CELULAR",620,[("Contato em destaque + lista",370),("Detalhe / Discador / Confirmação",555),("Apoio / Aparência / Instalação",740)]),
          ("admin","OPERAÇÃO · WEB DESKTOP RESPONSIVA",1184,[("Agora e contatos",370),("Detalhe e linha do tempo",555),("Atividade / Loja / Aparência",740)])]
    for key,label,x,tasks in cols:
        d.group(key,label,x,300,520,658)
        for i,(label,y) in enumerate(tasks):d.task(key+str(i),label,x+76,y,368,94,key,"accent" if i==0 else "default")
        d.edge(key+"e1",key+"0",key+"1","Abrir detalhe",exit=(.5,1),entry=(.5,0))
        d.edge(key+"e2",key+"0",key+"2",exit=(1,.5),entry=(1,.5),points=[(x+480,417),(x+480,787)])
        d.text(key+"identity","Entrada própria → identidade fictícia deste app",x+25,888,470,36,15,align="center")
    d.notes(("RETORNOS PRESERVADOS","Loja: rascunho. Entregador: leitura e seleção. Operação: busca, filtros, foco e posição. Áreas secundárias têm retorno explícito."),("INDEPENDÊNCIA","Não há troca global de papel. A coluna do Admin consulta o cenário sem assumir a identidade de outra pessoa."))
    return d


def architecture():
    d=Diagram("a02-arquitetura-alvo","Compartilhar contratos, separar contextos","A02 · arquitetura alvo para engenharia futura; o piloto atual ainda tem um único app.","A02","arquitetura","Separação dos apps")
    d.context("LEITURA  /  Contínua: acesso ao mock. Tracejada: dependência de código. Nenhum transporte ou deploy foi escolhido.")
    for key,label,x in [("loja","LOJA",56),("courier","ENTREGADOR",620),("admin","OPERAÇÃO",1184)]:
        d.group(key,label+" · APP PRÓPRIO",x,300,520,250)
        d.task(key+"-runtime","Identidade e navegação\nQueryClient e tema próprios",x+60,370,400,104,key,"system")
        d.text(key+"-pref","Preferências com namespace do app",x+30,490,460,30,15,align="center")
    d.group("shared","CÓDIGO REUTILIZÁVEL · NÃO É ESTADO DE APRESENTAÇÃO COMPARTILHADO",56,650,1648,280)
    d.task("ui","UI: shadcn e composições\nSem acesso aos dados",110,748,400,104,"shared")
    d.task("domain","Domínio e contratos\nValidação, eventos e regras",630,748,400,104,"shared")
    d.task("mock","Cliente + serviço mockado\nRegistros em memória por sessão",1150,748,480,104,"shared","system")
    d.edge("e01","loja-runtime","ui","Importa UI",exit=(.5,1),entry=(.5,0),dashed=True)
    d.edge("e02","courier-runtime","domain","Importa contratos",exit=(.5,1),entry=(.5,0),dashed=True)
    d.edge("e03","admin-runtime","mock","Consulta / ação",exit=(.5,1),entry=(.5,0))
    d.notes(("DEPENDÊNCIAS DOS TRÊS APPS","Todos podem usar UI, domínio e cliente do mock. Setas mostram exemplos, não dependências exclusivas por público."),("REFERÊNCIA B-BOSS","Aproveitar separação apps/pacotes e providers; adaptar namespace e atualização. Não copiar auth, banco ou marca."))
    return d


def sequence():
    d=Diagram("a03-sequencia-confirmacao","Uma confirmação só produz efeito após registro","A03 · sequência proposta de uma ação; chamadas representam responsabilidades, não endpoints.","A03","arquitetura","Sequência da confirmação")
    d.context("CENÁRIO  /  Entregador confirma conversa · cancelar o diálogo encerra antes de enviar a ação")
    d.rect("success-fragment",190,666,1400,220,fill="none",stroke=C["teal"])
    d.text("success-guard","SE a confirmação foi registrada com sucesso",210,670,1120,30,14,color=C["teal"],bold=True)
    actors=[("person","ENTREGADOR",340),("app","APP DO ENTREGADOR",880),("mock","MOCK DO CENÁRIO",1420)]
    for key,label,cx in actors:
        d.task(key,label,cx-175,300,350,72,tone="system" if key!="person" else "default")
        d.vertex(key+"-end","",cx,948,1,1,"fillColor=none;strokeColor=none;",semantic="anchor")
        d.edge(key+"-life",key,key+"-end",exit=(.5,1),entry=(.5,0),dashed=True)
        d.root.find(f"mxCell[@id='{key}-life']").set("style",d.root.find(f"mxCell[@id='{key}-life']").get("style").replace("endArrow=block","endArrow=none"))
    messages=[("m1","person","app",430,"Confirmar “Já conversei”",False),
              ("m2","app","mock",525,"Validar sessão, vínculo e ação; registrar uma vez",False),
              ("m3","mock","app",620,"Retornar resultado confirmado ou falha",True),
              ("m4","app","mock",715,"Após sucesso: atualizar consultas pertinentes",False),
              ("m5","app","person",810,"Mostrar atendido; preservar histórico",True)]
    positions={key:cx for key,_,cx in actors}
    for key,source,target,y,label,dashed in messages:
        for suffix,actor in [("s",source),("t",target)]:d.vertex(key+suffix,"",positions[actor],y,1,1,"fillColor=none;strokeColor=none;",semantic="anchor")
        d.edge(key,key+"s",key+"t",label,dashed=dashed,label_offset=(0,-20))
    d.notes(("CAMINHO DE FALHA","Sem confirmação do mock: manter pendente e oferecer recuperação. Não executar o trecho “após sucesso” nem mostrar atendido."),("CONTRATO, SEM WIRE FORMAT","Reconhecer tentativas repetidas para não duplicar eventos. API, transporte e estratégia de atualização serão definidos na engenharia."))
    return d


def main():
    (ROOT/"originais").mkdir(parents=True,exist_ok=True)
    (ROOT/"exports").mkdir(exist_ok=True)
    diagrams=[f021(),f022(),f03(),f041(),f042(),f05(),f00(),f06(),f07(),f081(),f082(),states_contact(),states_store(),states_query(),blueprint(),navigation(),architecture(),sequence()]
    records=[d.save() for d in diagrams]
    # Livros por assunto, sem consolidar uma apresentação final do produto.
    for category in dict.fromkeys(r['category'] for r in records):
        book=ET.Element("mxfile",host="app.diagrams.net",agent="Chama documentation",version="29.0.0")
        for d in diagrams:
            if d.category==category:book.append(d.file.find('diagram'))
        ET.indent(book,space='  ')
        (ROOT/'originais'/(category+'.drawio')).write_text(ET.tostring(book,encoding='unicode'))
    (ROOT/'diagramas.json').write_text(json.dumps(dict(version="0.5",milestone="02",patternApproved=True,contentApproved=False,diagrams=records),ensure_ascii=False,indent=2))
    print(json.dumps({'pages':len(records),'categories':list(dict.fromkeys(r['category'] for r in records))},ensure_ascii=False))


if __name__=='__main__':main()
