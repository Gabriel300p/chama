import { Button, Modal } from "@chama/ui";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Styles } from "./styles";
import { useInstallApp } from "./useInstallApp";

function InstallApp() {
	const { standalone, pending, install } = useInstallApp();
	const [help, setHelp] = useState(false);
	if (standalone) return null;
	return (
		<>
			<Button
				variant="ghost"
				className={Styles.button}
				title="Instalar app"
				disabled={pending}
				onClick={() =>
					void install().then((prompted) => {
						if (!prompted) setHelp(true);
					})
				}
			>
				<DownloadSimpleIcon aria-hidden="true" />
				<span className="sr-only">Instalar app</span>
			</Button>
			<Modal
				className="push-modal"
				open={help}
				onOpenChange={setHelp}
				title="Instalar o Entregador"
				description="Tenha o Chama na tela inicial do celular. Você também pode continuar usando pelo navegador."
			>
				<div className={Styles.help}>
					<section aria-labelledby="install-android">
						<h3 id="install-android" className={Styles.title}>
							Android · Chrome
						</h3>
						<ol className={Styles.steps}>
							<li>Abra o menu de três pontos do Chrome.</li>
							<li>
								Escolha “Instalar aplicativo” ou “Adicionar à tela inicial” e
								confirme.
							</li>
						</ol>
					</section>
					<section aria-labelledby="install-iphone">
						<h3 id="install-iphone" className={Styles.title}>
							iPhone · Safari
						</h3>
						<ol className={Styles.steps}>
							<li>
								Toque em Compartilhar e escolha “Adicionar à Tela de Início”.
							</li>
							<li>
								Se aparecer “Abrir como App da Web”, mantenha ativado e toque em
								Adicionar.
							</li>
						</ol>
					</section>
					<p className={Styles.note}>
						Use o app conectado à internet. Os pedidos são compartilhados com a
						Loja e o Admin desta demonstração.
					</p>
				</div>
			</Modal>
		</>
	);
}
export { InstallApp };
