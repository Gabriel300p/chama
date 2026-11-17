import { usePushInvitation } from "@chama/data";
import type { Participant } from "@chama/domain";
import { HttpPushService } from "@chama/transport";
import { Button } from "@chama/ui";
import { CheckIcon, CopyIcon, QrCodeIcon, XIcon } from "@phosphor-icons/react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";
import { Drawer } from "vaul";
import { InstallApp } from "../../installation/index";

const service = new HttpPushService();
export function QrDrawer({ pair }: { pair: Participant }) {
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
					className="courier-qr-trigger grid size-12 shrink-0 place-items-center rounded-full border-0 bg-(--surface-raised) p-0 text-size-base font-normal leading-normal text-inherit hover:bg-(--surface-hover) hover:text-inherit"
					aria-label="Instalar app ou abrir QR Code"
					title="Instalar app ou abrir QR Code"
				>
					<QrCodeIcon
						className="courier-qr-icon size-5 stroke-none"
						weight="bold"
						aria-hidden="true"
					/>
				</Button>
			</Drawer.Trigger>
			<Drawer.Portal>
				<Drawer.Overlay
					className={
						"courier-drawer-overlay fixed inset-0 z-30 backdrop-blur-[4px] bg-[#000c]"
					}
				/>
				<Drawer.Content
					className={
						"courier-drawer qr-drawer fixed z-31 bottom-0 left-[50%] w-full max-w-120 max-h-[88dvh] flex flex-col pt-3 px-5.5 pb-[calc(24px_+_env(safe-area-inset-bottom))] [&_h2]:font-[family-name:Manrope,_system-ui,_sans-serif] [&_svg]:stroke-[none] [&_.store-logo]:w-11 [&_.store-logo]:h-11 [&_.store-logo_svg]:stroke-current motion-reduce:duration-80 bg-(--surface) text-(--text) font-[family-name:var(--font-body)] shadow-[0_-16px_64px_#0008] rounded-[28px_28px_0_0] [&_.drawer-heading_h2]:font-[family-name:var(--font-display)] [&_.drawer-heading_h2]:text-size-[25px] [&_.drawer-heading_h2]:font-[650] [&_.drawer-heading_p]:text-[#aaafac] [&_.drawer-heading]:items-start [&_.drawer-heading]:gap-5 [&_.drawer-heading]:mb-5.5 [&_.drawer-heading_p]:max-w-[36ch] [&_.drawer-heading_p]:mt-2 [&_.drawer-heading_p]:text-size-sm [&_.drawer-heading_p]:leading-[1.65]"
					}
					aria-describedby="qr-description"
				>
					<Drawer.Handle
						className={
							"courier-drawer-handle w-10.5 h-1.25 shrink-0 mt-0 mx-auto mb-5.5 bg-[#606b65]"
						}
						aria-label="Arrastar para fechar QR Code"
					/>
					<div
						className={
							"drawer-heading flex shrink-0 items-center justify-between mb-6 [&_h2]:font-[family-name:ChamaBricolage,_sans-serif] [&_h2]:text-size-[27px] [&_h2]:font-semibold [&_p]:text-size-xs [&_p]:text-[#c1b5ac] [&_p]:mt-1.25"
						}
					>
						<div>
							<Drawer.Title>No seu celular</Drawer.Title>
							<Drawer.Description id="qr-description">
								Instale o Entregador neste aparelho ou use o QR Code para abrir
								em outro.
							</Drawer.Description>
						</div>
						<Drawer.Close
							className={
								"icon-button grid place-items-center w-11 h-11 border border-solid border-[#ffffff20] rounded-full bg-[#ffffff05] text-(--text)"
							}
							aria-label="Fechar QR Code"
						>
							<XIcon aria-hidden="true" />
						</Drawer.Close>
					</div>
					<div
						className={
							"qr-drawer-body min-h-0 overflow-y-auto overscroll-contain pb-1"
						}
					>
						{isPending ? (
							<output
								className={
									"qr-feedback block min-h-5 mt-3 text-[#aab2ad] text-size-xs leading-[1.6]"
								}
							>
								Preparando o link…
							</output>
						) : error ? (
							<p
								role="alert"
								className={
									"qr-feedback block min-h-5 mt-3 text-[#aab2ad] text-size-xs leading-[1.6]"
								}
							>
								Não foi possível preparar o link. Feche e abra a gaveta para
								tentar novamente.
							</p>
						) : data ? (
							<>
								<div
									className={
										"qr-image w-60 max-w-full p-3 mt-0 mx-auto mb-7 bg-white rounded-[18px]"
									}
								>
									<QRCodeSVG
										value={url.href}
										size={216}
										marginSize={2}
										title="QR Code para abrir o Entregador"
										style={{ width: "100%", height: "auto", stroke: "none" }}
									/>
								</div>
								<label
									className={
										"qr-link-label block mb-2.25 text-[#bac2bd] text-size-xs font-semibold"
									}
									htmlFor="courier-invitation-link"
								>
									Link do Entregador
								</label>
								<div
									className={
										"qr-link-field flex items-center gap-1 pt-1 pr-1 pb-1 pl-3.5 bg-(--surface-raised) rounded-[14px] [&_input]:w-full [&_input]:min-w-0 [&_input]:py-2.5 [&_input]:px-0 [&_input]:border-0 [&_input]:bg-transparent [&_input]:text-[#e3e8e5] [&_input]:text-size-label [&_input]:outline-offset-2"
									}
								>
									<input
										id="courier-invitation-link"
										readOnly
										value={url.href}
										onFocus={(event) => event.currentTarget.select()}
									/>
									<button
										type="button"
										className={
											"qr-copy-button grid place-items-center shrink-0 w-11 h-11 border-0 rounded-[10px] bg-(--surface-hover) text-[#d9e2dc] [&_svg]:w-5 [&_svg]:h-5 [&_svg]:stroke-[none] hover:bg-[#3b3e40]"
										}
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
								<output
									className={
										"qr-feedback block min-h-5 mt-3 text-[#aab2ad] text-size-xs leading-[1.6]"
									}
									aria-live="polite"
								>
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
