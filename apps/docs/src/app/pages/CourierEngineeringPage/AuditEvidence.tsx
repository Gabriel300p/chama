import before from "../../../../../../docs/evidence/courier-finalization/before-recovery-390.png";
import checks from "../../../../../../docs/evidence/courier-finalization/checks.json?url&no-inline";
import comparison from "../../../../../../docs/evidence/courier-finalization/performance/comparison.json?url&no-inline";
import publication from "../../../../../../docs/evidence/courier-finalization/publication.json?url&no-inline";
import after from "../../../../../../docs/evidence/courier-finalization/recovery/public/cached-empty-390.png";
import recovery from "../../../../../../docs/evidence/courier-finalization/recovery/public/report.json?url&no-inline";

export function AuditEvidence() {
	return (
		<>
			<div
				className={
					"courier-audit-figures grid grid-cols-2 gap-6 my-6 [&_figure]:m-0 [&_figure]:min-w-0 [&_img]:block [&_img]:w-[min(100%,_320px)] [&_img]:h-auto [&_img]:rounded-[18px] [&_figcaption]:mt-3 [&_figcaption]:text-(--muted-foreground) [&_figcaption]:text-size-label [&_figcaption]:leading-[1.6] max-640:grid-cols-1"
				}
			>
				<figure>
					<img
						src={before}
						width={390}
						height={844}
						loading="lazy"
						alt="Estado anterior: banner quase branco, caixa vermelha e mensagem de tudo em dia durante falha de atualização."
					/>
					<figcaption>
						Antes: três mensagens conflitantes na mesma tela.
					</figcaption>
				</figure>
				<figure>
					<img
						src={after}
						width={390}
						height={844}
						loading="lazy"
						alt="Estado atual: celular reconectando, explicação e tentativa manual, com conversas anteriores preservadas."
					/>
					<figcaption>
						Depois: um estado de recuperação, com histórico preservado.
					</figcaption>
				</figure>
			</div>
			<p>
				O antes/depois mostra a recuperação de conexão: a explicação fica em um
				só lugar e as conversas carregadas continuam disponíveis. A falha foi
				simulada no navegador para conferir esse comportamento.
			</p>
			<ul>
				<li>
					<a href={checks} download="entregador-verificacoes.json">
						Verificações técnicas e limites
					</a>
				</li>
				<li>
					<a href={comparison} download="entregador-performance.json">
						Amostras comparadas de performance
					</a>
				</li>
				<li>
					<a href={recovery} download="entregador-recuperacao.json">
						Cenários públicos de recuperação e acessibilidade
					</a>
				</li>
				<li>
					<a href={publication} download="entregador-publicacao.json">
						Revisão, hashes e destino publicado
					</a>
				</li>
			</ul>
		</>
	);
}
