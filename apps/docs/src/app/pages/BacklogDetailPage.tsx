import { ArrowLeftIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link, useLocation } from "@tanstack/react-router";
import returnBriefing from "../../../../../docs/product/briefing-finalizacao-contato.md?raw";
import returnBriefingUrl from "../../../../../docs/product/briefing-finalizacao-contato.md?url&no-inline";
import returnHistoryUrl from "../../../../../docs/product/briefing-finalizacao-contato-v2-historico.md?url&no-inline";
import { DocumentContent } from "../../shared/components/DocumentContent/DocumentContent";
import { NotFound } from "../../shared/components/NotFound";
import { BacklogGroups } from "../../shared/content/backlog";
import { BacklogDetailAnchors } from "../../shared/content/backlog-detail-fields";
import { BacklogHighlights } from "../../shared/content/backlog-highlights";
import {
	BACKLOG_PATH,
	backlogRouteAt,
} from "../../shared/content/backlog-routes";
import { SupportSpecification } from "./BacklogDetailPage/SupportSpecification";
import { CaseScreen } from "./BacklogDetailPage/visuals/CaseScreen";
import { ChatScreen } from "./BacklogDetailPage/visuals/ChatScreen";
import { ConfirmationScreen } from "./BacklogDetailPage/visuals/ConfirmationScreen";
import { CorrectionScreen } from "./BacklogDetailPage/visuals/CorrectionScreen";
import { MobileScreen } from "./BacklogDetailPage/visuals/MobileScreen";
import { OperationScreen } from "./BacklogDetailPage/visuals/OperationScreen";
import { ParticipantsScreen } from "./BacklogDetailPage/visuals/ParticipantsScreen";
import { PeriodScreen } from "./BacklogDetailPage/visuals/PeriodScreen";
import { ProfileScreen } from "./BacklogDetailPage/visuals/ProfileScreen";
import { PushScreen } from "./BacklogDetailPage/visuals/PushScreen";
import { PwaScreen } from "./BacklogDetailPage/visuals/PwaScreen";
import { ResearchScreen } from "./BacklogDetailPage/visuals/ResearchScreen";
import { StoreReviewScreen } from "./BacklogDetailPage/visuals/StoreReviewScreen";
import { StoresScreen } from "./BacklogDetailPage/visuals/StoresScreen";
import { SupportScreen } from "./BacklogDetailPage/visuals/SupportScreen";
import { ThemesScreen } from "./BacklogDetailPage/visuals/ThemesScreen";
import { BacklogContainer } from "./BacklogPage/BacklogContainer";
import { BacklogDetails } from "./BacklogPage/BacklogDetails";

const Screens = {
	B11: StoreReviewScreen,
	B10: ChatScreen,
	B04: SupportScreen,
	B09: ConfirmationScreen,
	B01: ProfileScreen,
	B06: ThemesScreen,
	B02: ParticipantsScreen,
	B05: CorrectionScreen,
	B08: PeriodScreen,
	V01: ResearchScreen,
	V02: MobileScreen,
	O01: OperationScreen,
	B03: StoresScreen,
	B07: CaseScreen,
	H01: PwaScreen,
	H02: PushScreen,
};
const Captions = {
	B11: "Regra revisada: o entregador informa o retorno; a Loja finaliza ou reabre. Se não decidir em 24 horas, o sistema encerra como Loja não confirmou.",
	B10: "Uma conversa com o contexto do pedido e espaço para explorar o auxílio da IA. Mensagens ilustrativas; a integração ainda é uma evolução futura.",
	B04: "Do contexto do entregador à orientação da operação. O canal, a disponibilidade e as regras do auxílio ainda precisam ser definidos.",
	B09: "Antecedente da decisão atual. B11 revisado mantém o deslize direto e atribui a decisão final à Loja, com prazo e encerramento automático identificado.",
	B01: "Identidade, contexto profissional e preferências em um espaço próprio. Os campos ilustram a direção; o cadastro de cada perfil ainda será definido.",
	B06: "O mesmo pedido em duas condições de leitura. As superfícies ilustram a alternância futura nos apps, preservando conteúdo e hierarquia.",
	B02: "Pessoas e vínculos organizados no mesmo contexto. As ações e permissões de gestão ainda dependem de detalhamento.",
	B05: "Cena histórica de correção. B11 agora especifica reabertura pela Loja em até 24 horas, com descrição obrigatória e preservação do histórico; a implementação integra a mesma entrega B11.",
	B08: "Um recorte de datas com resultados no mesmo espaço. Datas e registros são exemplos; limites e fuso ainda precisam de decisão.",
	V01: "Três públicos, três tarefas para observar. A composição é uma proposta de investigação, sem resultados de pesquisa atribuídos.",
	V02: "Leitura e ações essenciais em telas menores. A cena orienta os testes de uso móvel; não substitui validação em aparelhos reais.",
	O01: "Acesso, dados e continuidade como frentes de preparação. A operação real ainda exige decisões e validação além do protótipo.",
	B03: "Um entregador associado a várias lojas. O cenário com três lojas e vínculos predefinidos já está publicado; gestão dinâmica pertence a B02.",
	B07: "Uma narrativa que conecta problema, decisões, experiência e evidências. A Central distingue o que foi construído do que foi validado.",
	H01: "Da navegação no navegador ao acesso instalado. O PWA está publicado; há relato de instalação no Android, enquanto iPhone e retomada em aparelhos reais aguardam validação.",
	H02: "Uma notificação fora da janela do app. O Web Push está publicado; recebimento com tela bloqueada no Android e o ciclo no iPhone ainda precisam de evidência física.",
};
export function BacklogDetailPage() {
	const path = useLocation({ select: (location) => location.pathname });
	const hash = useLocation({ select: (location) => location.hash });
	const route = backlogRouteAt(path);
	const item = BacklogGroups.flatMap((group) => group.items).find(
		(item) => item.id === route?.id,
	);
	if (!route || !item) return <NotFound />;
	const highlight = BacklogHighlights.find(
		(highlight) => highlight.id === item.id,
	);
	const Screen = Screens[route.id];
	return (
		<BacklogContainer>
			<Link
				to={BACKLOG_PATH}
				hash={`ideia-${item.id.toLowerCase()}`}
				className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none"
			>
				<ArrowLeftIcon size={16} aria-hidden="true" /> Voltar ao mosaico
			</Link>
			<header className="mb-8 mt-5 sm:mb-10">
				<p className="text-xs font-medium uppercase tracking-widest text-editorial">
					{highlight?.label ?? "Evolução do produto"} · {item.id}
				</p>
				<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display text-editorial-foreground mt-4 max-w-4xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
					{highlight?.title ?? route.label}
				</h1>
				<p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
					{highlight?.promise ?? item.benefit}
				</p>
				<p className="mt-5 inline-flex rounded-full bg-secondary px-3 py-1.5 text-xs text-muted-foreground">
					{item.status}
				</p>
			</header>
			{Screen && (
				<figure className="m-0" aria-labelledby={`concept-${item.id}`}>
					<div
						data-concept-screen={item.id}
						aria-hidden={item.id === "B11" ? undefined : true}
						className="rounded-3xl border border-border bg-secondary/50 p-3 sm:p-6 lg:p-8"
					>
						<Screen />
					</div>
					<figcaption
						id={`concept-${item.id}`}
						className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground"
					>
						{Captions[route.id]}
					</figcaption>
				</figure>
			)}
			<section
				id="direcao"
				aria-label="Direção da evolução"
				className="my-10 grid gap-8 border-y border-border py-8 md:grid-cols-2 sm:my-12"
			>
				<div>
					<p className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-editorial">
						<ArrowUpRightIcon size={17} aria-hidden="true" /> Comportamento
					</p>
					<h2 className="themed:font-brand-heading themed:font-display font-display text-xl font-medium">
						{item.title}
					</h2>
					<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
						{item.behavior}
					</p>
				</div>
				<div>
					<h2 className="themed:font-brand-heading themed:font-display text-xs font-medium uppercase tracking-wider text-muted-foreground">
						O que existe hoje
					</h2>
					<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
						{item.current}
					</p>
					<p className="mt-4 text-xs leading-relaxed text-muted-foreground">
						<span className="font-semibold text-foreground">Para quem · </span>
						{item.audience}
					</p>
				</div>
			</section>
			{item.id === "B04" && <SupportSpecification />}
			{item.id === "B11" && (
				<section
					id="briefing"
					aria-labelledby="briefing-title"
					className="my-10 scroll-mt-24 sm:my-12"
				>
					<h2 id="briefing-title" className="font-display text-2xl font-medium">
						Briefing e dimensionamento
					</h2>
					<p className="my-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
						<a
							className="text-brand-link underline underline-offset-4"
							href={returnBriefingUrl}
							download="briefing-finalizacao-contato.md"
						>
							Baixar briefing em Markdown
						</a>
						<a
							className="text-brand-link underline underline-offset-4"
							href={returnHistoryUrl}
							download="briefing-finalizacao-contato-v2-historico.md"
						>
							Versão anterior · histórico
						</a>
						<a
							className="text-brand-link underline underline-offset-4"
							href="https://github.com/WeLearn-Academy/Gabriel300p-engenheiro-de-produto/tree/main/docs/evidence/chama-confirmacao-loja"
						>
							Validação desta revisão ↗
						</a>
						<a
							className="text-brand-link underline underline-offset-4"
							href="https://github.com/WeLearn-Academy/Gabriel300p-engenheiro-de-produto/blob/main/docs/product/briefing-finalizacao-contato.md"
						>
							Abrir no repositório ↗
						</a>
					</p>
					<DocumentContent markdown={returnBriefing} />
				</section>
			)}
			<details
				open={BacklogDetailAnchors.has(hash)}
				className="group rounded-2xl border border-border px-5 sm:px-7"
			>
				<summary className="flex min-h-20 cursor-pointer items-center justify-between gap-4 py-5 font-display text-lg font-medium">
					<span>Ficha e pontos em aberto</span>
					<span
						aria-hidden="true"
						className="text-brand-link group-open:rotate-45 motion-safe:transition-transform"
					>
						+
					</span>
				</summary>
				<div className="pb-7">
					<BacklogDetails item={item} />
				</div>
			</details>
		</BacklogContainer>
	);
}
