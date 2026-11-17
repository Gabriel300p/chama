import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import type { ComponentType } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SearchPanelProps } from "./panel-types";
import type { SearchTarget } from "./types";

export function CentralSearch({
	onSelect,
}: {
	onSelect: (target: SearchTarget) => void;
}) {
	const [Panel, setPanel] = useState<ComponentType<SearchPanelProps>>();
	const [open, setOpen] = useState(false);
	const [loading, setLoading] = useState(false);
	const [failed, setFailed] = useState(false);
	const trigger = useRef<HTMLButtonElement>(null);
	const pending = useRef(false);
	const show = useCallback(async () => {
		if (pending.current) return;
		if (Panel) {
			setOpen(true);
			return;
		}
		pending.current = true;
		setLoading(true);
		setFailed(false);
		try {
			const module = await import("./SearchPanel");
			setPanel(() => module.SearchPanel);
			setOpen(true);
		} catch {
			setFailed(true);
		} finally {
			pending.current = false;
			setLoading(false);
		}
	}, [Panel]);
	useEffect(() => {
		const shortcut = (event: KeyboardEvent) => {
			if (
				(event.ctrlKey || event.metaKey) &&
				!event.altKey &&
				event.key.toLowerCase() === "k" &&
				!event.isComposing
			) {
				event.preventDefault();
				void show();
			}
		};
		document.addEventListener("keydown", shortcut);
		return () => document.removeEventListener("keydown", shortcut);
	}, [show]);
	return (
		<>
			<button
				ref={trigger}
				type="button"
				onClick={() => {
					void show();
				}}
				aria-label="Pesquisar na Central"
				aria-haspopup="dialog"
				aria-expanded={open}
				aria-keyshortcuts="Control+k Meta+k"
				aria-busy={loading}
				title="Pesquisar na Central (Ctrl / ⌘ K)"
				className="flex min-h-12 min-w-12 shrink-0 items-center justify-center gap-3 rounded-xl border border-border bg-background px-3 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none min-[1100px]:w-64 min-[1100px]:justify-start"
			>
				<MagnifyingGlassIcon size={20} aria-hidden="true" />
				<span className="hidden text-sm min-[1100px]:inline">
					Pesquisar na Central…
				</span>
				<kbd className="ml-auto hidden rounded border border-border px-1.5 py-0.5 text-[10px] min-[1100px]:inline">
					⌘ K
				</kbd>
			</button>
			{loading && <output className="sr-only">Carregando pesquisa…</output>}
			{failed && (
				<span
					role="alert"
					className="absolute right-3 top-20 max-w-64 rounded-xl border border-border bg-card p-3 text-sm text-foreground"
				>
					Não foi possível abrir a pesquisa. Clique na lupa para tentar
					novamente.
				</span>
			)}
			{Panel && (
				<Panel
					open={open}
					onOpenChange={setOpen}
					onSelect={onSelect}
					trigger={trigger}
				/>
			)}
		</>
	);
}
