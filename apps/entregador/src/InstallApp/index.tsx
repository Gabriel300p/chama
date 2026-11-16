import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { useId, useState, useSyncExternalStore } from "react";
import { pwaInstaller } from "./installer";
import "./styles.css";

export function InstallApp() {
	const state = useSyncExternalStore(
		pwaInstaller.subscribe,
		pwaInstaller.getSnapshot,
		pwaInstaller.getServerSnapshot,
	);
	const [help, setHelp] = useState(false);
	const [message, setMessage] = useState("");
	const helpId = useId();
	const apple =
		/iPhone|iPad|iPod/.test(navigator.userAgent) ||
		(navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
	async function install() {
		const outcome = await pwaInstaller.prompt();
		if (outcome === "busy") return;
		setHelp(outcome === "unavailable");
		setMessage(
			outcome === "accepted"
				? "Instalação solicitada. Conclua no navegador."
				: outcome === "dismissed"
					? "Você pode instalar depois pelo menu do navegador."
					: "",
		);
	}
	if (state.installed) return null;
	return (
		<div className="pwa-install" data-install-ready={state.canPrompt}>
			<button
				type="button"
				className="pwa-install-button"
				onClick={() => void install()}
				disabled={state.busy}
				aria-describedby={help ? helpId : undefined}
			>
				<DownloadSimpleIcon size={20} weight="bold" aria-hidden="true" />
				{state.busy ? "Abrindo instalação…" : "Instalar app"}
			</button>
			{help && (
				<div id={helpId} className="pwa-install-help">
					{apple ? (
						<>
							<strong>Adicione à tela de início</strong>
							<ol>
								<li>No Safari, toque em Compartilhar.</li>
								<li>
									Escolha Adicionar à Tela de Início e confirme em Adicionar.
								</li>
							</ol>
						</>
					) : (
						<p>
							No menu do Chrome ou Edge, procure <strong>Instalar app</strong>{" "}
							ou <strong>Adicionar à tela inicial</strong>. Se a opção não
							aparecer neste navegador, abra o link no Chrome.
						</p>
					)}
				</div>
			)}
			<output className="pwa-install-status" aria-live="polite">
				{message}
			</output>
		</div>
	);
}
