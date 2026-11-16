import "./styles.css";
import { Participants } from "@chama/domain";
import { useState } from "react";

function DemoControls() {
	const [participant, setParticipant] = useState("esquina");
	return (
		<main className="demo-page">
			<a href="/">← Voltar ao aplicativo</a>
			<p className="kicker">Ambiente de revisão</p>
			<h1>Três experiências. Uma nova base.</h1>
			<p>
				Dados fictícios e interações locais. Nesta etapa, alterações em um app
				não são transmitidas aos demais.
			</p>
			<nav className="demo-apps">
				<a href="http://localhost:4320">Portal da loja ↗</a>
				<a href="http://localhost:4321">Entregador ↗</a>
				<a href="http://localhost:4322">Operação ↗</a>
			</nav>
			<label htmlFor="demo-pair">Dupla de demonstração</label>
			<select
				id="demo-pair"
				value={participant}
				onChange={(e) => setParticipant(e.target.value)}
			>
				{Participants.map((p) => (
					<option key={p.id} value={p.id}>
						{p.store} / {p.courier}
					</option>
				))}
			</select>
			<h2>Cenários deste aplicativo</h2>
			<nav className="demo-apps">
				{[
					["normal", "Contatos de exemplo"],
					["empty", "Nenhum contato"],
					["loading", "Carregamento lento"],
					["error", "Falha de consulta"],
					["incoming", "Novo contato após 15 segundos"],
					["long", "Mensagem com 500 caracteres"],
				].map(([value, label]) => (
					<a
						key={value}
						href={`/?scenario=${value}&participant=${participant}`}
					>
						{label}
					</a>
				))}
			</nav>
			<p>
				Recarregar restaura os dados. A identidade visual pertence ao Chama.
				Apoio, pausa, preferências e configurações operacionais ficam para as
				próximas etapas.
			</p>
		</main>
	);
}
export { DemoControls };
