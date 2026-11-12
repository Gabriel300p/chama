import { ArrowRight, CircleHelp } from "lucide-react";
import { Button } from "#/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
	DialogTrigger,
} from "#/components/ui/dialog";

function HelpDialog({ compact = false }: { compact?: boolean }) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button
					variant="ghost"
					className="help-button"
					aria-label="Como funciona"
				>
					<CircleHelp size={17} />
					{compact ? null : "Como funciona"}
				</Button>
			</DialogTrigger>
			<DialogContent className="chama-dialog">
				<DialogTitle>Uma conversa, três perspectivas.</DialogTitle>
				<DialogDescription>
					Use o seletor de perfil no topo para experimentar o fluxo completo
					nesta aba.
				</DialogDescription>
				<ol className="help-steps">
					<li>
						<b>01 · Solicitante</b>
						<span>Informe uma referência livre e peça um retorno.</span>
					</li>
					<li>
						<b>02 · Entregador</b>
						<span>
							Confira o aviso simulado e confirme o atendimento depois de
							retornar o contato.
						</span>
					</li>
					<li>
						<b>03 · Admin</b>
						<span>
							Acompanhe os mesmos contatos, filtre o atendimento e configure a
							operação.
						</span>
					</li>
				</ol>
				<p className="notice">
					<ArrowRight size={16} aria-hidden="true" /> A demonstração começa
					vazia. Os dados são compartilhados entre os perfis nesta aba e são
					apagados ao recarregar. Nenhuma mensagem externa é enviada.
				</p>
			</DialogContent>
		</Dialog>
	);
}

export { HelpDialog };
