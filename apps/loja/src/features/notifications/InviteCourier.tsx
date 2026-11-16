import { usePushInvitation } from "@chama/data";
import type { Participant } from "@chama/domain";
import { HttpPushService } from "@chama/transport";
import { Button, Modal } from "@chama/ui";
import { CopyIcon, DeviceMobileIcon } from "@phosphor-icons/react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";

const service = new HttpPushService();
export function InviteCourier({ pair }: { pair: Participant }) {
	const [open, setOpen] = useState(false);
	const [now, setNow] = useState(Date.now);
	const [copy, setCopy] = useState("");
	const invitation = usePushInvitation(service);
	useEffect(() => {
		if (!open) return;
		const timer = setInterval(() => setNow(Date.now()), 1000);
		return () => clearInterval(timer);
	}, [open]);
	const data = invitation.data;
	const expired = !!data && now >= data.expiresAt;
	const url = new URL(
		import.meta.env.VITE_COURIER_URL || "/entregador/",
		location.origin,
	);
	if (data) {
		url.searchParams.set("participant", data.participant);
		url.hash = `convite=${data.token}`;
	}
	function generate() {
		setNow(Date.now());
		setCopy("");
		invitation.mutate(pair.id);
	}
	async function copyLink() {
		try {
			if (!navigator.clipboard) throw new Error("Clipboard unavailable");
			await navigator.clipboard.writeText(url.href);
			setCopy("Link copiado.");
		} catch {
			setCopy("Selecione e copie o link acima.");
		}
	}
	return (
		<>
			<Button
				variant="secondary"
				className="min-h-12"
				onClick={() => {
					setOpen(true);
					if (!data || expired) generate();
				}}
			>
				<DeviceMobileIcon aria-hidden="true" /> Conectar entregador
			</Button>
			<Modal
				open={open}
				onOpenChange={setOpen}
				title="Conecte o celular do entregador"
				description={`Receba os avisos de ${pair.store} no celular de ${pair.courier.split(" ")[0]}. Os pedidos desta demonstração são fictícios.`}
			>
				<div className="space-y-5">
					{invitation.isPending && <output>Preparando um convite…</output>}
					{invitation.isError && <p role="alert">{invitation.error.message}</p>}
					{data && !expired && !invitation.isPending && (
						<>
							<div className="mx-auto flex w-fit max-w-full justify-center rounded-2xl bg-white p-3">
								<QRCodeSVG
									value={url.href}
									size={224}
									marginSize={2}
									title="Convite para conectar o celular do entregador"
									style={{ width: "min(224px, 100%)", height: "auto" }}
								/>
							</div>
							<ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
								<li>Leia o QR code com a câmera do celular.</li>
								<li>
									No iPhone, adicione o Entregador à tela inicial e abra por lá.
								</li>
								<li>Toque em “Ativar notificações” e permita os avisos.</li>
							</ol>
							<p className="text-sm text-muted-foreground">
								Convite de uso único · válido por{" "}
								{Math.max(1, Math.ceil((data.expiresAt - now) / 60000))} min. O
								vínculo dura até 2 horas.
							</p>
							<label className="block space-y-2 text-sm">
								Link do convite
								<input
									readOnly
									value={url.href}
									className="w-full min-w-0 rounded-lg bg-muted p-3 text-sm"
									onFocus={(event) => event.currentTarget.select()}
								/>
							</label>
							<Button
								variant="secondary"
								className="min-h-12 w-full"
								onClick={() => void copyLink()}
							>
								<CopyIcon aria-hidden="true" /> Copiar link
							</Button>
							<output className="text-sm text-muted-foreground">{copy}</output>
						</>
					)}
					{expired && (
						<output>Este convite expirou. Gere outro para continuar.</output>
					)}
					{(data || invitation.isError) && !invitation.isPending && (
						<Button
							variant="secondary"
							className="min-h-12 w-full"
							onClick={generate}
						>
							Gerar novo convite
						</Button>
					)}
				</div>
			</Modal>
		</>
	);
}
