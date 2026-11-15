import {
	formatPhone,
	type RequestData,
	type RequestInput,
} from "@chama/domain";
import { Button } from "@chama/ui";
import { PencilSimpleIcon, PhoneIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { type UseFormReturn, useWatch } from "react-hook-form";
import { RequestField } from "../RequestField";

function ReturnDetails({
	form,
}: {
	form: UseFormReturn<RequestInput, unknown, RequestData>;
}) {
	const editButton = useRef<HTMLButtonElement>(null);
	const [editing, setEditing] = useState(false);
	const reduced = useReducedMotion();
	const [phone, name] = useWatch({
		control: form.control,
		name: ["phone", "contactName"],
	});
	const hasError = Boolean(
		form.formState.errors.phone || form.formState.errors.contactName,
	);
	const open = editing || hasError;
	return (
		<section className="return-details" aria-label="Dados para o retorno">
			<div className="return-summary">
				<PhoneIcon size={20} aria-hidden="true" />
				<div>
					<span>Retorno para {name || "a loja"}</span>
					<strong>
						{formatPhone(phone.replace(/\D/g, "")) || "Informe o telefone"}
					</strong>
				</div>
				<Button
					ref={editButton}
					type="button"
					variant="ghost"
					onClick={() => setEditing(true)}
					aria-expanded={open}
					aria-controls="return-fields"
				>
					<PencilSimpleIcon size={16} aria-hidden="true" />
					Alterar
				</Button>
			</div>
			<AnimatePresence initial={false}>
				{open && (
					<motion.div
						id="return-fields"
						className="return-fields"
						initial={reduced ? false : { opacity: 0, y: -4 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0 }}
						transition={{ duration: reduced ? 0 : 0.18 }}
					>
						<div className="field-pair">
							<RequestField
								control={form.control}
								name="contactName"
								label="Seu nome (opcional)"
								placeholder="Ex.: Marina…"
							/>
							<RequestField
								control={form.control}
								name="phone"
								label="Telefone com DDD"
							/>
						</div>
						<Button
							type="button"
							variant="outline"
							onClick={async () => {
								if (
									await form.trigger(["phone", "contactName"], {
										shouldFocus: true,
									})
								) {
									setEditing(false);
									editButton.current?.focus();
								}
							}}
						>
							Concluir edição
						</Button>
					</motion.div>
				)}
			</AnimatePresence>
		</section>
	);
}
export { ReturnDetails };
