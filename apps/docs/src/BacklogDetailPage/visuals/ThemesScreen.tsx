import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function ThemesScreen() {
	return (
		<ScreenFrame
			title="A mesma experiência, outra luz"
			subtitle="Comparação ilustrativa dos modos claro e escuro"
		>
			{/* Both fixed surfaces are intentional: this concept compares the two themes in any Central appearance. */}
			<div className="grid gap-5 sm:grid-cols-2">
				{[false, true].map((dark) => (
					<div
						key={String(dark)}
						className={
							dark
								? "rounded-2xl bg-stone-900 p-6 text-stone-100"
								: "rounded-2xl bg-stone-100 p-6 text-stone-900"
						}
					>
						<div className="flex items-center gap-2 text-sm font-medium">
							{dark ? <MoonIcon size={20} /> : <SunIcon size={20} />}
							{dark ? "Escuro" : "Claro"}
						</div>
						<p className="mt-8 font-display text-2xl">Pedir retorno</p>
						<p
							className={
								dark
									? "mt-2 text-sm text-stone-400"
									: "mt-2 text-sm text-stone-600"
							}
						>
							Uma conversa com contexto.
						</p>
						<div
							className={
								dark
									? "mt-6 space-y-5 rounded-xl bg-stone-800 p-5"
									: "mt-6 space-y-5 rounded-xl bg-white p-5"
							}
						>
							<div>
								<p className="text-xs opacity-75">Referência do pedido</p>
								<p className="mt-2 text-sm">1234</p>
							</div>
							<div>
								<p className="text-xs opacity-75">Mensagem</p>
								<p className="mt-2 text-sm leading-relaxed">
									Podemos combinar um detalhe do pedido?
								</p>
							</div>
							<span
								data-concept-action
								className="block rounded-xl bg-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground"
							>
								Solicitar contato
							</span>
						</div>
					</div>
				))}
			</div>
		</ScreenFrame>
	);
}
