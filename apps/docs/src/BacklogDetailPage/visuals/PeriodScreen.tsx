import { CalendarBlankIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function PeriodScreen() {
	return (
		<ScreenFrame
			title="Encontrar o contato no período certo"
			subtitle="Histórico da Loja · exemplo ilustrativo de intervalo"
		>
			<div className="flex flex-wrap items-center justify-between gap-4">
				<p className="font-display text-2xl">Histórico de contatos</p>
				<span className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm">
					<CalendarBlankIcon size={20} /> Intervalo escolhido
				</span>
			</div>
			<div className="mt-6 flex flex-wrap gap-3 text-xs">
				<span className="flex items-center gap-2 rounded-xl bg-card px-4 py-3">
					<MagnifyingGlassIcon size={16} /> Pedido ou mensagem
				</span>
				<span className="rounded-xl bg-editorial-soft px-4 py-3 text-editorial">
					De: 12 nov
				</span>
				<span className="rounded-xl bg-editorial-soft px-4 py-3 text-editorial">
					Até: 16 nov
				</span>
			</div>
			<div className="mt-6 overflow-hidden rounded-2xl bg-card">
				<div className="grid grid-cols-3 gap-3 bg-secondary px-5 py-4 text-xs text-muted-foreground">
					<span>Referência</span>
					<span>Solicitado em</span>
					<span>Situação</span>
				</div>
				{[
					["1234", "16 nov", "Pendente"],
					["1228", "14 nov", "Atendida"],
					["1215", "12 nov", "Atendida"],
				].map((row) => (
					<div
						key={row[0]}
						className="grid grid-cols-3 gap-3 px-5 py-5 text-sm"
					>
						{row.map((cell) => (
							<span key={cell}>{cell}</span>
						))}
					</div>
				))}
			</div>
			<p className="mt-5 text-xs text-muted-foreground">
				Datas e registros são exemplos. Seleção, limites e fuso ainda serão
				definidos.
			</p>
		</ScreenFrame>
	);
}
