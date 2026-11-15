import { Button } from "#/components/ui/button";
import { useControl } from "../../hooks/useControl";
import { useScenario } from "../../hooks/useScenario";
import { errorMessage } from "../../services/PrototypeService";

function ScenarioControls() {
	const scenario = useScenario();
	const control = useControl();
	return (
		<main className="review-main">
			<p className="eyebrow">CHAMA · MARCO 03</p>
			<h1>Uma solicitação, duas experiências.</h1>
			<p className="review-lead">
				Prévia de estrutura e interação. Abra a loja e o entregador em abas
				diferentes para percorrer o mesmo contato.
			</p>
			<div className="review-links">
				<a href="/loja.html" target="_blank" rel="noreferrer">
					<span>01 · Web desktop responsiva</span>
					<strong>Abrir portal da loja ↗</strong>
					<p>Solicitar e acompanhar um retorno.</p>
				</a>
				<a href="/entregador.html" target="_blank" rel="noreferrer">
					<span>02 · Celular</span>
					<strong>Abrir entregador ↗</strong>
					<p>Ler, ligar e confirmar a conversa.</p>
				</a>
			</div>
			<section className="controls-panel">
				<h2>Preparar o cenário de demonstração</h2>
				<p>
					Estes controles ficam fora dos apps. Alteram somente os dados
					fictícios desta prévia; os registros vivem na memória do servidor.
				</p>
				<div className="control-actions">
					<Button
						disabled={control.isPending}
						onClick={() => control.mutate({ action: "reset" })}
					>
						Reiniciar vazio
					</Button>
					<Button
						variant="outline"
						disabled={control.isPending}
						onClick={() => control.mutate({ action: "seed" })}
					>
						Carregar exemplos
					</Button>
					{scenario.data?.pairs.map((pair) => (
						<Button
							variant="outline"
							key={pair.id}
							disabled={control.isPending}
							onClick={() =>
								control.mutate({ action: "pause", storeId: pair.id })
							}
						>
							{scenario.data?.paused.includes(pair.id) ? "Retomar" : "Pausar"}{" "}
							{pair.storeName}
						</Button>
					))}
				</div>
				<h3>Falha na próxima tentativa</h3>
				<div className="control-actions">
					<Button
						variant="outline"
						onClick={() => control.mutate({ action: "fault", fault: "create" })}
					>
						Falhar envio
					</Button>
					<Button
						variant="outline"
						onClick={() =>
							control.mutate({ action: "fault", fault: "uncertain" })
						}
					>
						Resposta incerta após registro
					</Button>
					<Button
						variant="outline"
						onClick={() =>
							control.mutate({ action: "fault", fault: "attendance" })
						}
					>
						Falhar confirmação
					</Button>
					<Button
						variant="outline"
						onClick={() => control.mutate({ action: "fault", fault: "query" })}
					>
						Falhar consulta
					</Button>
				</div>
				{control.isSuccess && <p aria-live="polite">Cenário preparado.</p>}
				{control.isError && <p role="alert">{errorMessage(control.error)}</p>}
			</section>
			<section className="review-notes">
				<h2>O que avaliar nesta rodada</h2>
				<ol>
					<li>
						Na loja, selecionar Loja da Esquina e enviar uma referência livre.
					</li>
					<li>
						No entregador, selecionar Rafael Oliveira e ler o mesmo contato.
					</li>
					<li>
						Conferir o telefone de retorno. A ligação usa o discador do
						dispositivo e não confirma a conversa.
					</li>
					<li>
						Cancelar e depois confirmar “Já conversei”. Voltar à loja e conferir
						a atualização.
					</li>
					<li>
						Trocar apenas um participante e testar a dupla Mercado Central /
						Luana.
					</li>
				</ol>
				<p>
					Aparência provisória, com componentes shadcn/ui existentes. Marca
					final, Admin, apoio, contato habitual e instalação PWA seguem em suas
					etapas próprias. O piloto original não foi substituído.
				</p>
			</section>
		</main>
	);
}
export { ScenarioControls };
