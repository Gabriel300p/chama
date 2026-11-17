import { DeviceMobileIcon, WifiHighIcon } from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function MobileScreen() {
	return (
		<ScreenFrame
			title="A experiência precisa caber na rotina"
			subtitle="Representação dos cenários de teste móvel"
		>
			<div className="grid gap-6 md:grid-cols-2">
				{["Android", "iPhone"].map((system) => (
					<div
						key={system}
						className="mx-auto w-full max-w-xs rounded-3xl bg-secondary p-4"
					>
						<div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-muted-foreground/25" />
						<div className="rounded-2xl bg-card p-5">
							<div className="flex items-center justify-between text-xs text-muted-foreground">
								<DeviceMobileIcon size={19} />
								{system}
								<WifiHighIcon size={19} />
							</div>
							<p className="mt-8 font-display text-2xl">Um retorno por vez.</p>
							<div className="mt-6 space-y-3">
								{[
									"Ler o contexto",
									"Encontrar a próxima ação",
									"Retomar após perder conexão",
								].map((task) => (
									<p
										key={task}
										className="rounded-xl bg-secondary p-3 text-sm leading-relaxed"
									>
										{task}
									</p>
								))}
							</div>
							<p className="mt-8 text-xs text-muted-foreground">
								Instalação e uso a verificar no aparelho
							</p>
						</div>
					</div>
				))}
			</div>
		</ScreenFrame>
	);
}
