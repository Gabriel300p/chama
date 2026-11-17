import { DownloadSimpleIcon, XIcon } from "@phosphor-icons/react";
import { useId, useState } from "react";
import { pwaInstaller } from "./installer";
import { useInstallState } from "./useInstallState";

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
					className="courier-install-trigger grid size-12 shrink-0 place-items-center rounded-full border-0 bg-(--surface-raised) p-0 text-inherit hover:bg-(--surface-hover) disabled:opacity-60"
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
		<div className={"pwa-install mt-4"} data-install-ready={state.canPrompt}>
			<button
				type="button"
				className={
					"pwa-install-button flex items-center justify-center gap-2.5 w-full min-h-12 py-3 px-4 border-0 rounded-[14px] bg-[#2b322e] text-[#e3e9e6] text-size-sm font-[650] cursor-pointer transition-[background-color] duration-160 ease-[ease] hover:bg-[#38423b] disabled:opacity-65 disabled:cursor-wait [&_svg]:text-[#84cbb7] [&_svg]:stroke-[none] [&_svg]:shrink-0 motion-reduce:transition-none"
				}
				onClick={() => void install()}
				disabled={state.busy}
				aria-describedby={help ? helpId : undefined}
			>
				<DownloadSimpleIcon size={20} weight="bold" aria-hidden="true" />
				{state.busy ? "Abrindo instalação…" : "Instalar app"}
			</button>
			{help && (
				<div
					id={helpId}
					className={
						"pwa-install-help mt-3 p-3.5 rounded-[14px] bg-[#1c211e] text-[#bbc4bd] text-size-label leading-[1.65] [&_strong]:text-[#e3e9e6] [&_strong]:font-semibold [&_ol]:list-decimal [&_ol]:mt-2 [&_ol]:mx-0 [&_ol]:mb-0 [&_ol]:pl-4.5 [&_li_+_li]:mt-1.5"
					}
				>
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
			<output
				className={
					"pwa-install-status block text-[#bbc4bd] text-size-xs leading-[1.6] [&:not(:empty)]:mt-2.5"
				}
				aria-live="polite"
			>
				{message}
			</output>
		</div>
	);
}
