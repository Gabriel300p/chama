import { DemoLinks } from "./DemoLinks";
export function DemoWalkthrough() {
	return (
		<div className="mt-8">
			<h3 className="themed:font-brand-heading themed:font-display font-display text-xl font-medium">
				Experimente o mesmo contato nos três apps.
			</h3>
			<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
				Abra as experiências pelos links abaixo. Envie uma referência nova na
				Loja, encontre o contato no Entregador e acompanhe a atualização na
				Operação.
			</p>
			<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
				Antes de apresentar, abra Admin → Configurações → Reiniciar dados e
				selecione Restaurar exemplos. A base volta a 60 atendimentos concluídos,
				20 por loja nos últimos 14 dias, sem pendências. A restauração vale para
				todas as pessoas conectadas. Repita ao terminar os testes para preparar
				a próxima apresentação.
			</p>
			<DemoLinks />
			<details className="mt-5 rounded-xl border border-border px-5">
				<summary className="flex min-h-14 cursor-pointer items-center text-sm font-semibold">
					Passo a passo da demonstração
				</summary>
				<ol className="mb-5 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground">
					<li>
						Na Loja, envie uma referência e uma mensagem curta com o motivo do
						retorno.
					</li>
					<li>
						No Entregador, encontre o mesmo contato e leia o contexto. A ação de
						ligar abre o discador.
					</li>
					<li>
						Confirme a conversa pelo Entregador e acompanhe a mudança na Loja e
						no Admin.
					</li>
					<li>
						No Admin, use os filtros para localizar o registro e consultar os
						acontecimentos.
					</li>
				</ol>
				<p className="mb-5 text-xs leading-relaxed text-muted-foreground">
					A demonstração usa dados fictícios em memória. Abrir o discador não
					comprova uma ligação; a confirmação representa a declaração do
					Entregador.
				</p>
			</details>
		</div>
	);
}
