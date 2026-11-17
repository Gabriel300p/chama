import { ArrowDownIcon, StorefrontIcon } from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function StoresScreen() {
	return (
		<ScreenFrame
			title="Um entregador, mais de uma loja"
			subtitle="Relação já representada no cenário fictício"
		>
			<div className="grid gap-4 sm:grid-cols-3">
				{["Z Deli", "Holy Burger", "Osnir Hamburger"].map((store) => (
					<div key={store} className="rounded-2xl bg-card p-6 text-center">
						<StorefrontIcon className="mx-auto text-editorial" size={34} />
						<p className="mt-4 text-sm font-medium">{store}</p>
					</div>
				))}
			</div>
			<div className="my-6 flex justify-around text-muted-foreground">
				<ArrowDownIcon size={25} />
				<ArrowDownIcon size={25} />
				<ArrowDownIcon size={25} />
			</div>
			<div className="mx-auto flex max-w-sm items-center gap-4 rounded-2xl bg-editorial-soft p-6">
				<span className="grid size-14 shrink-0 place-items-center rounded-full bg-card font-display text-2xl">
					G
				</span>
				<div>
					<p className="font-display text-2xl">Gabriel</p>
					<p className="mt-1 text-sm text-muted-foreground">
						O mesmo entregador no cenário
					</p>
				</div>
			</div>
			<p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
				Participantes fictícios. A gestão dinâmica dessas associações continua
				em outra oportunidade.
			</p>
		</ScreenFrame>
	);
}
