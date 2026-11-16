import { usePushInvitation } from "@chama/data";
import type { Participant } from "@chama/domain";
import { HttpPushService } from "@chama/transport";
import { Button } from "@chama/ui";
import {
	CheckIcon,
	CopyIcon,
	DownloadSimpleIcon,
	QrCodeIcon,
	XIcon,
} from "@phosphor-icons/react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";
import { Drawer } from "vaul";
import { InstallApp } from "../InstallApp";

const service = new HttpPushService();
export function QrCode({ pair }: { pair: Participant }) {
	const [open, setOpen] = useState(false);
	const [copy, setCopy] = useState("");
	const { data, error, isPending, mutate } = usePushInvitation(service);
	useEffect(() => {
		if (!open || !data || isPending || error) return;
		const timer = setTimeout(
			() => {
				setCopy("");
				mutate(pair.id);
			},
			Math.max(0, data.expiresAt - Date.now()) + 50,
		);
		return () => clearTimeout(timer);
	}, [open, data, isPending, error, mutate, pair.id]);
	const url = new URL(import.meta.env.BASE_URL, location.origin);
	if (data) {
		url.searchParams.set("participant", data.participant);
		url.hash = `convite=${data.token}`;
	}
	async function copyLink() {
		try {
			await navigator.clipboard.writeText(url.href);
			setCopy("Link copiado.");
		} catch {
			setCopy("Selecione o link para copiar.");
		}
	}
	return (
		<Drawer.Root
			open={open}
			onOpenChange={(value) => {
				setOpen(value);
				if (value) {
					setCopy("");
					mutate(pair.id);
				}
			}}
			shouldScaleBackground={false}
		>
			<Drawer.Trigger asChild>
				<Button
					variant="ghost"
					className="courier-qr-trigger grid size-12 shrink-0 place-items-center rounded-full border-0 bg-(--surface-raised) p-0 text-[#bbc2be] hover:bg-(--surface-hover) hover:text-[#e4e8e5]"
					aria-label="Instalar app ou abrir QR Code"
					title="Instalar app ou abrir QR Code"
				>
					<DownloadSimpleIcon
						className="courier-download-icon hidden size-5 stroke-none max-[640px]:block"
						weight="bold"
						aria-hidden="true"
					/>
					<QrCodeIcon
						className="courier-qr-icon size-5 stroke-none max-[640px]:hidden"
						weight="bold"
						aria-hidden="true"
					/>
				</Button>
			</Drawer.Trigger>
			<Drawer.Portal>
				<Drawer.Overlay className="courier-drawer-overlay" />
				<Drawer.Content
					className="courier-drawer qr-drawer"
					aria-describedby="qr-description"
				>
					<Drawer.Handle
						className="courier-drawer-handle"
						aria-label="Arrastar para fechar QR Code"
					/>
					<div className="drawer-heading">
						<div>
							<Drawer.Title>No seu celular</Drawer.Title>
							<Drawer.Description id="qr-description">
								Instale o Entregador neste aparelho ou use o QR Code para abrir
								em outro.
							</Drawer.Description>
						</div>
						<Drawer.Close className="icon-button" aria-label="Fechar QR Code">
							<XIcon aria-hidden="true" />
						</Drawer.Close>
					</div>
					<div className="qr-drawer-body">
						{isPending ? (
							<output className="qr-feedback">Preparando o link…</output>
						) : error ? (
							<p role="alert" className="qr-feedback">
								Não foi possível preparar o link. Feche e abra a gaveta para
								tentar novamente.
							</p>
						) : data ? (
							<>
								<div className="qr-image">
									<QRCodeSVG
										value={url.href}
										size={216}
										marginSize={2}
										title="QR Code para abrir o Entregador"
										style={{ width: "100%", height: "auto", stroke: "none" }}
									/>
								</div>
								<label
									className="qr-link-label"
									htmlFor="courier-invitation-link"
								>
									Link do Entregador
								</label>
								<div className="qr-link-field">
									<input
										id="courier-invitation-link"
										readOnly
										value={url.href}
										onFocus={(event) => event.currentTarget.select()}
									/>
									<button
										type="button"
										className="qr-copy-button"
										aria-label="Copiar link"
										title="Copiar link"
										onClick={() => void copyLink()}
									>
										{copy === "Link copiado." ? (
											<CheckIcon weight="bold" aria-hidden="true" />
										) : (
											<CopyIcon aria-hidden="true" />
										)}
									</button>
								</div>
								<output className="qr-feedback" aria-live="polite">
									{copy || "Link temporário, renovado automaticamente."}
								</output>
							</>
						) : null}
						<InstallApp />
					</div>
				</Drawer.Content>
			</Drawer.Portal>
		</Drawer.Root>
	);
}
