import indexUrl from "virtual:central-search-index";
import { Button } from "@chama/ui/button";
import {
	Command,
	CommandInput,
	CommandItem,
	CommandList,
} from "@chama/ui/command";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@chama/ui/dialog";
import { ArrowUpRightIcon, XIcon } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { createSearchEngine } from "./engine";
import { HighlightedText } from "./HighlightedText";
import { loadSearchIndex } from "./load-index";
import type { SearchPanelProps } from "./panel-types";

export function SearchDialog({
	open,
	onOpenChange,
	onSelect,
	trigger,
}: SearchPanelProps) {
	const [query, setQuery] = useState("");
	const selecting = useRef(false);
	const input = useRef<HTMLInputElement>(null);
	const index = useQuery({
		queryKey: ["central-search-index"],
		queryFn: async ({ signal }) =>
			createSearchEngine(await loadSearchIndex(indexUrl, signal)),
		enabled: open,
		staleTime: Infinity,
		gcTime: Infinity,
		retry: false,
	});
	const { results, total } = index.data?.(query) ?? { results: [], total: 0 };
	const searching = query.trim().length >= 2;
	return (
		<Dialog
			open={open}
			onOpenChange={(next) => {
				if (!next) setQuery("");
				onOpenChange(next);
			}}
		>
			<DialogContent
				showCloseButton={false}
				onOpenAutoFocus={(event) => {
					event.preventDefault();
					input.current?.focus();
				}}
				aria-describedby="central-search-description"
				className="top-4 max-h-[calc(100dvh-32px)] translate-y-0 flex flex-col gap-0 overflow-hidden rounded-2xl p-0 shadow-xl sm:top-24 sm:max-w-2xl motion-reduce:animate-none"
				onCloseAutoFocus={(event) => {
					event.preventDefault();
					if (!selecting.current)
						trigger.current?.focus({ preventScroll: true });
					selecting.current = false;
				}}
			>
				<div className="flex shrink-0 items-start justify-between gap-4 px-5 pb-3 pt-5 sm:px-6">
					<div>
						<DialogTitle className="font-display text-xl font-medium text-editorial-foreground">
							Encontre na Central
						</DialogTitle>
						<DialogDescription
							id="central-search-description"
							className="mt-1 text-sm text-muted-foreground"
						>
							Produto, experiência, design, engenharia e próximos passos.
						</DialogDescription>
					</div>
					<DialogClose asChild>
						<Button
							variant="ghost"
							size="icon"
							aria-label="Fechar pesquisa"
							className="min-h-11 min-w-11 shrink-0"
						>
							<XIcon size={20} aria-hidden="true" />
						</Button>
					</DialogClose>
				</div>
				<Command
					shouldFilter={false}
					label="Pesquisar na Central"
					className="h-auto min-h-0 rounded-none bg-transparent"
				>
					<CommandInput
						ref={input}
						value={query}
						onValueChange={setQuery}
						maxLength={120}
						aria-label="Pesquisar na Central"
						placeholder="Pesquisar um assunto…"
						className="min-h-14 text-base"
					/>
					<CommandList
						className="max-h-[50dvh] min-h-0 scroll-py-2 px-2 py-2"
						label="Resultados da pesquisa"
						aria-busy={index.isPending}
					>
						{index.isPending ? (
							<output className="px-4 py-8 text-sm text-muted-foreground">
								Carregando os assuntos da Central…
							</output>
						) : index.isError ? (
							<div className="px-4 py-6">
								<p role="alert" className="text-sm">
									Não foi possível carregar a pesquisa.
								</p>
								<Button
									variant="outline"
									className="mt-3"
									onClick={() => {
										void index.refetch();
									}}
								>
									Tentar novamente
								</Button>
							</div>
						) : !searching ? (
							<p className="px-4 py-8 text-sm text-muted-foreground">
								Digite pelo menos dois caracteres para encontrar páginas e
								trechos.
							</p>
						) : !results.length ? (
							<output className="px-4 py-8 text-sm text-muted-foreground">
								Nenhum resultado para “{query}”. Tente outro termo.
							</output>
						) : (
							results.map((result) => (
								<CommandItem
									key={result.key}
									value={result.key}
									onSelect={() => {
										selecting.current = true;
										setQuery("");
										onOpenChange(false);
										onSelect({
											path: result.path,
											sectionId: result.sectionId,
										});
									}}
									className="group my-1 flex cursor-pointer items-start gap-3 rounded-xl px-4 py-4 text-foreground data-[selected=true]:bg-secondary data-[selected=true]:text-foreground"
								>
									<div className="min-w-0 flex-1">
										<span className="mb-1 block text-xs text-muted-foreground">
											{result.category}
											{result.pageLabel !== result.pageTitle
												? ` / ${result.pageLabel}`
												: ""}
										</span>
										<span className="block text-sm font-semibold leading-relaxed">
											<HighlightedText text={result.pageTitle} query={query} />
											{result.sectionTitle && (
												<span className="font-normal">
													{" "}
													/{" "}
													<HighlightedText
														text={result.sectionTitle}
														query={query}
													/>
												</span>
											)}
										</span>
										<span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
											<HighlightedText text={result.excerpt} query={query} />
										</span>
									</div>
									<ArrowUpRightIcon
										size={18}
										aria-hidden="true"
										className="mt-5 shrink-0 text-brand-link"
									/>
								</CommandItem>
							))
						)}
					</CommandList>
				</Command>
				<div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3 text-xs text-muted-foreground sm:px-6">
					<output>
						{searching && index.isSuccess
							? `${total} ${total === 1 ? "trecho encontrado" : "trechos encontrados"}${total > results.length ? ` · mostrando ${results.length}; refine para ver mais` : ""}`
							: "Pesquise páginas e conteúdo"}
					</output>
					<span className="hidden sm:inline">
						↑ ↓ navegar · Enter abrir · Esc fechar
					</span>
				</div>
			</DialogContent>
		</Dialog>
	);
}
