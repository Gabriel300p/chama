import { Brand } from "@chama/ui/brand";
import { ArrowRightIcon, GlobeIcon, WifiHighIcon } from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function PwaScreen() {
	return (
		<ScreenFrame
			title="O Entregador mais perto da tela inicial"
			subtitle="Representação da instalação PWA"
		>
			<div className="grid items-center gap-5 md:grid-cols-7">
				<div className="rounded-2xl bg-card p-6 md:col-span-3">
					<GlobeIcon size={32} className="text-editorial" />
					<p className="mt-6 font-display text-2xl">Acessar no navegador.</p>
					<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
						O mesmo produto continua disponível por uma URL, com instruções de
						instalação.
					</p>
					<div className="mt-6 flex items-center gap-2 rounded-xl bg-secondary p-4 text-xs">
						<WifiHighIcon size={18} /> A experiência depende de conexão
					</div>
				</div>
				<ArrowRightIcon
					className="mx-auto rotate-90 text-editorial md:rotate-0"
					size={30}
				/>
				<div className="mx-auto w-full max-w-xs rounded-3xl bg-secondary p-5 md:col-span-3">
					<div className="mx-auto h-1.5 w-12 rounded-full bg-muted-foreground/25" />
					<div className="mt-8 rounded-2xl bg-card p-6">
						<Brand compact linked={false} variant="approved" />
						<p className="mt-4 text-sm font-medium">Chama · Entregador</p>
						<p className="mt-2 text-xs leading-relaxed text-muted-foreground">
							Um acesso na tela inicial do celular.
						</p>
					</div>
					<p className="mt-8 text-xs leading-relaxed text-muted-foreground">
						Há relato de instalação no Android. Instalação no iPhone e retomada
						em aparelhos reais ainda precisam de evidência.
					</p>
				</div>
			</div>
		</ScreenFrame>
	);
}
