import { Link } from "@tanstack/react-router";
import { HistoryCapture } from "../components/HistoryCapture";
import {
	FirstScreens,
	FirstVersionCommit,
	FirstVersionUrl,
	HistoryRepository,
} from "../content";

export function FirstVersionPage() {
	return (
		<article
			className="mx-auto w-full max-w-275 text-foreground"
			data-first-version
		>
			<header className="grid items-center gap-8 pb-10 pt-2 lg:grid-cols-[1.1fr_1fr]">
				<div>
					<p className="text-xs font-bold uppercase tracking-wider text-editorial">
						Apresentação · 12 de novembro de 2026
					</p>
					<h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
						O primeiro Chama.
					</h1>
					<p className="mt-5 text-lg leading-relaxed text-muted-foreground">
						O ponto de partida: uma loja solicita contato, o entregador informa
						o retorno e a operação acompanha o mesmo registro.
					</p>
					<a
						href={FirstVersionUrl}
						target="_blank"
						rel="noreferrer"
						className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
					>
						Abrir a versão de 12/11 ↗
					</a>
					<p className="mt-3 text-xs leading-relaxed text-muted-foreground">
						Requer Tailscale conectado. Build original preservado, em um
						endereço separado da versão atual.
					</p>
				</div>
				<HistoryCapture
					image={FirstScreens[0].image}
					alt={FirstScreens[0].alt}
					title="Loja · primeira versão de 12/11"
				/>
			</header>
			<section
				aria-labelledby="roteiro-title"
				className="border-y border-border py-10"
			>
				<h2 id="roteiro-title" className="font-display text-2xl font-semibold">
					Um roteiro para explorar o primeiro fluxo
				</h2>
				<ol className="mt-6 grid gap-4 md:grid-cols-3">
					{[
						[
							"Solicitar na Loja",
							"Preencha uma referência nova, uma mensagem e um contato fictício. Envie a solicitação.",
						],
						[
							"Trocar para Entregador",
							"Use o seletor de perfis no topo, na mesma aba. Encontre o contato e confirme manualmente o retorno.",
						],
						[
							"Conferir no Admin",
							"Alterne novamente pelo seletor. Consulte o registro, a situação e os indicadores da sessão.",
						],
					].map(([title, text], index) => (
						<li key={title} className="rounded-2xl bg-card p-5">
							<span className="text-xs font-semibold text-editorial">
								0{index + 1}
							</span>
							<h3 className="mt-3 font-display text-xl font-semibold">
								{title}
							</h3>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								{text}
							</p>
						</li>
					))}
				</ol>
				<p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
					Os registros vivem na memória da aba. Recarregar ou abrir outra aba
					inicia uma sessão independente. Os avisos são simulados; esta versão
					não envia ligações, SMS ou push.
				</p>
			</section>
			<section aria-labelledby="telas-title" className="py-10 sm:py-14">
				<h2 id="telas-title" className="font-display text-2xl font-semibold">
					Três perfis, uma primeira linguagem visual
				</h2>
				<p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
					Sidebar verde, base clara e uma navegação comum aos perfis. Estas são
					as capturas registradas na primeira entrega, com dados fictícios.
				</p>
				<div className="mt-7 grid gap-6 lg:grid-cols-2">
					{FirstScreens.map((screen) => (
						<section key={screen.name} className="min-w-0">
							<h3 className="mb-3 font-display text-xl font-semibold">
								{screen.name}
							</h3>
							<HistoryCapture
								image={screen.image}
								alt={screen.alt}
								title={`${screen.name} · registro de 12/11`}
							/>
						</section>
					))}
				</div>
			</section>
			<section
				aria-labelledby="evolucao-title"
				className="border-y border-border py-10"
			>
				<h2 id="evolucao-title" className="font-display text-2xl font-semibold">
					Do primeiro protótipo às experiências atuais
				</h2>
				<p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
					As revisões seguintes separaram as tarefas de cada app, desenvolveram
					a marca e acrescentaram novas regras. Acompanhe o percurso nas
					capturas e nas decisões de cada interface.
				</p>
				<div className="mt-6 grid gap-4 sm:grid-cols-3">
					{[
						[
							"Loja",
							"/design/evolution/loja",
							"Formulário, acompanhamento e decisão sobre o retorno.",
						],
						[
							"Entregador",
							"/design/evolution/entregador",
							"Conversa em foco, navegação e confirmação pelo gesto.",
						],
						[
							"Admin",
							"/design/evolution/admin",
							"Dashboard, filtros, tabela e situações do contato.",
						],
					].map(([name, to, text]) => (
						<Link
							key={name}
							to={to}
							className="rounded-2xl bg-card p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
						>
							<span className="font-display text-xl font-semibold text-brand-link">
								Evolução {name === "Loja" ? "da" : "do"} {name} →
							</span>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								{text}
							</p>
						</Link>
					))}
				</div>
			</section>
			<footer className="py-8">
				<h2 className="font-display text-xl font-semibold">
					Os materiais que deram origem a esta versão
				</h2>
				<div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
					<Link
						to="/apresentacao/processo"
						hash="materiais"
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						PDF e primeiros documentos →
					</Link>
					<a
						href={`${HistoryRepository}/commit/${FirstVersionCommit}`}
						target="_blank"
						rel="noreferrer"
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						Primeiro commit funcional · b165af1 ↗
					</a>
					<Link
						to="/apresentacao"
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						Voltar ao case →
					</Link>
				</div>
			</footer>
		</article>
	);
}
