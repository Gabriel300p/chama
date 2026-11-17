import { CaretRightIcon } from "@phosphor-icons/react";

export function ProfileConcept() {
	return (
		<div className="w-full max-w-xs space-y-4 rounded-2xl bg-secondary p-5 text-xs text-foreground shadow-sm">
			<div className="flex items-center gap-3">
				<span className="grid size-11 place-items-center rounded-full bg-editorial-soft font-display text-xl">
					G
				</span>
				<div>
					<p className="font-semibold">Gabriel</p>
					<p className="mt-1 text-muted-foreground">Meu perfil</p>
				</div>
			</div>
			{["Informações pessoais", "Preferências"].map((label) => (
				<p
					className="flex items-center justify-between gap-2 text-muted-foreground"
					key={label}
				>
					{label}
					<CaretRightIcon size={12} />
				</p>
			))}
		</div>
	);
}
