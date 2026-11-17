import { HeadsetIcon } from "@phosphor-icons/react";

export function SupportConcept() {
	return (
		<div className="w-full max-w-xs space-y-3 rounded-2xl bg-secondary p-5 text-xs text-foreground shadow-sm">
			<div className="flex items-center gap-3">
				<span className="grid size-9 place-items-center rounded-xl bg-editorial-soft font-semibold">
					G
				</span>
				<div>
					<p className="font-semibold">Gabriel</p>
					<p className="mt-0.5 text-muted-foreground">Entregador</p>
				</div>
			</div>
			<p className="rounded-xl bg-card p-3 leading-relaxed">
				Preciso de ajuda com este contato.
			</p>
			<div className="flex items-center gap-2 pt-1 text-success">
				<HeadsetIcon size={16} />
				<span>Operação</span>
				<span className="ml-auto text-muted-foreground">
					Vamos te orientar.
				</span>
			</div>
		</div>
	);
}
