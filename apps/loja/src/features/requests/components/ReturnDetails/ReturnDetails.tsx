import { formatPhone } from "@chama/domain";
import { Button } from "@chama/ui/primitives";
import { CaretDownIcon, PhoneCallIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Collapsible } from "radix-ui";
import { useEffect, useId, useRef, useState } from "react";
import { useWatch } from "react-hook-form";
import { RequestField } from "../RequestField/RequestField";
import type { ReturnDetailsProps } from "./types";

function ReturnDetails({ form, onEdit, courier }: ReturnDetailsProps) {
	const id = useId();
	const reduced = useReducedMotion();
	const [expanded, setExpanded] = useState(true);
	const [phone, name] = useWatch({
		control: form.control,
		name: ["phone", "contactName"],
	});
	const errors = form.formState.errors;
	const invalidField = errors.contactName
		? "contactName"
		: errors.phone
			? "phone"
			: undefined;
	const open = expanded || Boolean(invalidField);
	const previouslyOpen = useRef(open);
	const firstFieldHasError = Boolean(errors.reference || errors.message);
	const { setFocus } = form;
	useEffect(() => {
		const wasClosed = !previouslyOpen.current;
		previouslyOpen.current = open;
		if (!open || !wasClosed || !invalidField || firstFieldHasError) return;
		const frame = requestAnimationFrame(() => setFocus(invalidField));
		return () => cancelAnimationFrame(frame);
	}, [open, invalidField, firstFieldHasError, setFocus]);
	const formattedPhone =
		formatPhone(phone.replace(/\D/g, "")) || phone || "Informe o telefone";
	return (
		<Collapsible.Root open={open} onOpenChange={setExpanded} asChild>
			<section
				aria-labelledby={id}
				className="rounded-2xl bg-secondary/55 p-4 sm:p-5"
			>
				<div className="flex items-start gap-3">
					<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-(--scene) text-(--scene-foreground)">
						<PhoneCallIcon size={21} aria-hidden="true" />
					</span>
					<div className="min-w-0 flex-1">
						<h2
							id={id}
							className="themed:font-brand-heading themed:font-display text-sm font-semibold"
						>
							Contato para retorno
						</h2>
						<AnimatePresence mode="wait" initial={false}>
							<motion.p
								key={open ? "hint" : "summary"}
								initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 3 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: reduced ? 0 : -3 }}
								transition={{ duration: reduced ? 0 : 0.12 }}
								className="mt-1 text-xs leading-relaxed text-muted-foreground"
							>
								{open ? (
									`${courier} usará este número para retornar.`
								) : (
									<>
										<span className="font-semibold text-foreground tabular-nums">
											{formattedPhone}
										</span>
										{name && <span> · {name}</span>}
									</>
								)}
							</motion.p>
						</AnimatePresence>
					</div>
					<Collapsible.Trigger asChild>
						<Button
							type="button"
							variant="ghost"
							size="icon"
							className="size-11 min-h-11 rounded-xl"
							aria-label={
								open
									? "Recolher contato para retorno"
									: "Expandir contato para retorno"
							}
							disabled={Boolean(invalidField)}
							title={
								invalidField
									? "Corrija os dados de contato antes de recolher."
									: undefined
							}
						>
							<motion.span
								className="inline-flex"
								animate={{ rotate: open ? 180 : 0 }}
								transition={{ duration: reduced ? 0 : 0.24 }}
							>
								<CaretDownIcon size={18} aria-hidden="true" />
							</motion.span>
						</Button>
					</Collapsible.Trigger>
				</div>
				<Collapsible.Content forceMount asChild>
					<motion.div
						data-contact-fields
						onFocusCapture={() => setExpanded(true)}
						inert={!open}
						aria-hidden={!open}
						initial={false}
						animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
						transition={{
							height: {
								duration: reduced ? 0 : 0.32,
								ease: [0.22, 1, 0.36, 1],
							},
							opacity: { duration: reduced ? 0 : 0.18 },
						}}
						className="-mx-1.5 overflow-hidden px-1.5"
					>
						<div className="grid items-start gap-4 pt-5 sm:grid-cols-2">
							<RequestField
								control={form.control}
								name="contactName"
								label="Seu nome (opcional)"
								placeholder="Ex.: Marina"
								help="Se preferir, usamos o nome da loja."
								onEdit={onEdit}
							/>
							<RequestField
								control={form.control}
								name="phone"
								label="Telefone com DDD"
								placeholder="(11) 99999-9999"
								help="DDD + número de quem vai atender."
								onEdit={onEdit}
							/>
						</div>
					</motion.div>
				</Collapsible.Content>
			</section>
		</Collapsible.Root>
	);
}

export { ReturnDetails };
