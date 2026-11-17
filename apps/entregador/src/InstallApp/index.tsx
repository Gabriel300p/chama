import { DownloadSimpleIcon, XIcon } from "@phosphor-icons/react";
import { useId, useState } from "react";
import { pwaInstaller } from "./installer";
import { useInstallState } from "./useInstallState";
import "./styles.css";

export function InstallApp({
	variant = "button",
}: {
	variant?: "button" | "header";
}) {
	const state = useInstallState();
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
	if (variant === "header")
		return (
			<>
				<button
					type="button"
					className="courier-install-trigger grid size-12 shrink-0 place-items-center rounded-full border-0 bg-(--surface-raised) p-0 text-[#bbc2be] hover:bg-(--surface-hover) hover:text-[#e4e8e5] disabled:opacity-60"
					aria-label={state.busy ? "Abrindo instalação…" : "Instalar app"}
					title="Instalar app"
					aria-describedby={help || message ? helpId : undefined}
					disabled={state.busy}
					onClick={() => void install()}
				>
					<DownloadSimpleIcon
						className="courier-download-icon size-5 stroke-none"
						weight="bold"
						aria-hidden="true"
					/>
				</button>
				{(help || message) && (
					<div className="absolute inset-x-4 top-full z-20 flex items-start gap-3 rounded-xl bg-(--surface-raised) p-4 text-sm leading-relaxed text-(--text) shadow-lg">
						<output id={helpId} className="grow" aria-live="polite">
							{message ||
								(apple
									? "No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início."
									: "No menu do Chrome ou Edge, escolha Instalar app ou Adicionar à tela inicial.")}
						</output>
						<button
							type="button"
							className="grid size-11 shrink-0 place-items-center rounded-full"
							aria-label="Fechar orientação de instalação"
							onClick={() => {
								setHelp(false);
								setMessage("");
							}}
						>
							<XIcon className="size-5 stroke-none" aria-hidden="true" />
						</button>
					</div>
				)}
			</>
		);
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
