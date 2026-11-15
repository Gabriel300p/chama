import { useState } from "react";
import { Button } from "#/components/ui/button";
import type { Role } from "../../domain/contracts";
import {
	readPreference,
	useAppearance,
	writePreference,
} from "../../hooks/useAppearance";
import { useScenario } from "../../hooks/useScenario";
import { AppHeader } from "../AppHeader";
import { CourierWorkspace } from "../CourierWorkspace";
import { SessionNotice } from "../SessionNotice";
import { StoreWorkspace } from "../StoreWorkspace";

function App({ role }: { role: Role }) {
	const scenario = useScenario();
	const { appearance, choose } = useAppearance(role);
	const storageKey = `chama:prototype:${role}:identity`;
	const [identity, setIdentity] = useState(
		() => readPreference(storageKey) ?? "",
	);
	const select = (id: string) => {
		writePreference(storageKey, id);
		setIdentity(id);
	};
	if (!scenario.data)
		return (
			<main className="entry-state">
				<div className="wordmark">chama</div>
				<h1>
					{scenario.isError
						? "Não conseguimos abrir sua experiência."
						: "Preparando seus contatos…"}
				</h1>
				{scenario.isError && (
					<Button onClick={() => void scenario.refetch()}>
						Tentar novamente
					</Button>
				)}
			</main>
		);
	const data = scenario.data;
	const pair = data.pairs.find(
		(item) => (role === "store" ? item.id : item.courierId) === identity,
	);
	return (
		<>
			<a className="skip-link" href="#conteudo">
				Pular para o conteúdo
			</a>
			<AppHeader
				role={role}
				pairs={data.pairs}
				identity={pair ? identity : ""}
				select={select}
				appearance={appearance}
				choose={choose}
			/>
			<main
				id="conteudo"
				className={role === "store" ? "store-main" : "courier-main"}
			>
				<SessionNotice sessionId={data.sessionId} />
				{scenario.isError && (
					<div className="notice" role="alert">
						Sem atualização do cenário. As ações estão indisponíveis até
						recuperar a conexão.
					</div>
				)}
				{!pair ? (
					<section className="entry-state">
						<p className="eyebrow">COMECE POR AQUI</p>
						<h1>
							{role === "store"
								? "Qual loja você representa?"
								: "Quem vai retornar os contatos?"}
						</h1>
						<p>
							Escolha seu nome acima para abrir os contatos desta experiência.
						</p>
					</section>
				) : role === "store" ? (
					<StoreWorkspace
						key={pair.id}
						pair={pair}
						sessionId={data.sessionId}
						paused={data.paused.includes(pair.id)}
						unavailable={scenario.isError}
					/>
				) : (
					<CourierWorkspace
						key={`${data.sessionId}:${pair.courierId}`}
						pair={pair}
						sessionId={data.sessionId}
						unavailable={scenario.isError}
					/>
				)}
			</main>
			<footer className="app-footer">Chama · um retorno com contexto.</footer>
		</>
	);
}
export { App };
