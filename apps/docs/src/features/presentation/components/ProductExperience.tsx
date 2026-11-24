import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
	DialogTrigger,
} from "@chama/ui/dialog";
import {
	ArrowUpRightIcon,
	MagnifyingGlassPlusIcon,
	XIcon,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import admin from "../../../../../../docs/evidence/chama-engineering-showcases/admin-dashboard.png";
import courier from "../../../../../../docs/evidence/chama-engineering-showcases/courier-conversation.png";
import store from "../../../../../../docs/evidence/chama-loja-central/form-desktop.png";
import { demoOrigin, ProductApps } from "../../../shared/content/product-apps";
import { CaseSectionHeading } from "./CaseSectionHeading";

const Images = { loja: store, entregador: courier, admin };
const AppDescriptions = {
	loja: "Registrar o contexto, acompanhar a solicitação e decidir se precisa de outro retorno.",
	entregador:
		"Encontrar a conversa em foco, ligar para a loja e informar o retorno pelo deslize.",
	admin:
		"Acompanhar pendências, combinar filtros e consultar a origem de cada encerramento.",
};

export function ProductExperience() {
	return (
		<section
			id="produto"
			aria-labelledby="produto-title"
			className="scroll-mt-40 border-b border-border py-12 sm:py-16"
		>
			<CaseSectionHeading
				id="produto-title"
				eyebrow="A experiência"
				title="Três interfaces para acompanhar a mesma conversa."
			>
				<p>
					Cada perfil tem uma tarefa diferente. O registro compartilhado conecta
					essas tarefas, preservando referência, mensagem, telefone de retorno,
					situação e histórico.
				</p>
			</CaseSectionHeading>
			<div className="mt-8 grid gap-6 lg:grid-cols-3">
				{ProductApps.map((app) => (
					<article
						key={app.key}
						className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-card p-4"
					>
						<Dialog>
							<DialogTrigger asChild>
								<button
									type="button"
									aria-label={`Ampliar captura da interface ${app.name}`}
									className="group block w-full overflow-hidden rounded-xl bg-secondary text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
								>
									<img
										src={Images[app.key]}
										alt={`Interface ${app.name} registrada durante a evolução do Chama`}
										loading="lazy"
										className="h-60 w-full object-contain"
									/>
									<span className="flex min-h-11 items-center justify-between gap-3 px-3 text-xs font-semibold text-muted-foreground">
										Ampliar interface{" "}
										<MagnifyingGlassPlusIcon aria-hidden="true" size={17} />
									</span>
								</button>
							</DialogTrigger>
							<DialogContent
								aria-describedby={`capture-${app.key}-description`}
								showCloseButton={false}
								className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-6xl"
							>
								<DialogTitle className="pr-12 leading-snug">
									Captura da interface {app.name}
								</DialogTitle>
								<DialogClose asChild>
									<button
										type="button"
										aria-label="Fechar captura"
										className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-lg text-foreground hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
									>
										<XIcon size={20} aria-hidden="true" />
									</button>
								</DialogClose>
								<DialogDescription id={`capture-${app.key}-description`}>
									Registro da evolução do protótipo com dados fictícios. O app
									publicado está disponível no link do cartão.
								</DialogDescription>
								<img
									src={Images[app.key]}
									alt={`Captura ampliada da interface ${app.name}`}
									className="max-h-[70dvh] w-full object-contain"
								/>
							</DialogContent>
						</Dialog>
						<h3 className="mt-5 font-display text-2xl font-semibold">
							{app.name}
						</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							{AppDescriptions[app.key]}
						</p>
						<a
							href={demoOrigin(app)}
							target="_blank"
							rel="noreferrer"
							aria-label={`Abrir ${app.name} em nova aba`}
							className="mt-auto inline-flex min-h-12 items-center gap-2 pt-5 text-sm font-semibold text-brand-link underline underline-offset-4"
						>
							Abrir {app.name} <ArrowUpRightIcon aria-hidden="true" />
						</a>
					</article>
				))}
			</div>
			<p className="mt-4 text-xs leading-relaxed text-muted-foreground">
				As capturas documentam momentos da construção. Os links abrem a versão
				publicada; números e participantes da demonstração são fictícios.
			</p>
			<h3 className="mt-10 font-display text-2xl font-medium">
				Como o percurso acontece
			</h3>
			<ol className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
				{[
					[
						"Solicitar",
						"A Loja informa pedido, mensagem e telefone para retorno.",
					],
					[
						"Retornar",
						"O Entregador recebe contexto e pode ligar para a loja.",
					],
					[
						"Informar",
						"O deslize registra a declaração de que a conversa aconteceu.",
					],
					["Decidir", "A Loja finaliza ou explica por que precisa reabrir."],
					["Acompanhar", "O Admin consulta situação, horários e histórico."],
				].map(([title, description], index) => (
					<li key={title} className="rounded-xl bg-secondary p-4">
						<span className="text-xs font-semibold text-editorial">
							0{index + 1}
						</span>
						<h4 className="mt-3 font-semibold">{title}</h4>
						<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
							{description}
						</p>
					</li>
				))}
			</ol>
			<Link
				to="/product/journey"
				className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
			>
				Explorar a jornada, os estados e as exceções →
			</Link>
		</section>
	);
}
