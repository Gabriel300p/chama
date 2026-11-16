import { formatPhone } from "@chama/domain";
import { Button } from "@chama/ui/primitives";
import { PencilSimpleIcon, PhoneIcon } from "@phosphor-icons/react";
import { useId, useRef, useState } from "react";
import { useWatch } from "react-hook-form";
import { RequestStyles } from "../../styles";
import { RequestField } from "../RequestField";
import type { ReturnDetailsProps } from "./types";

function ReturnDetails({ form, onEdit }: ReturnDetailsProps) {
	const editButton = useRef<HTMLButtonElement>(null);
	const [editing, setEditing] = useState(false);
	const id = useId();
	const [phone, name] = useWatch({
		control: form.control,
		name: ["phone", "contactName"],
	});
	const hasError = Boolean(
		form.formState.errors.phone || form.formState.errors.contactName,
	);
	const open = editing || hasError;
	const finish = async () => {
		if (!(await form.trigger(["phone", "contactName"], { shouldFocus: true })))
			return;
		setEditing(false);
		editButton.current?.focus();
	};
	return (
		<section
			className={RequestStyles.returnFields}
			aria-label="Dados para o retorno"
		>
			<div className={RequestStyles.summary}>
				<PhoneIcon size={20} aria-hidden="true" />
				<div className={RequestStyles.summaryText}>
					<span className={RequestStyles.secondary}>
						Retorno para {name || "a loja"}
					</span>
					<strong className={RequestStyles.strong}>
						{formatPhone(phone.replace(/\D/g, "")) || "Informe o telefone"}
					</strong>
				</div>
				<Button
					ref={editButton}
					type="button"
					variant="ghost"
					onClick={() => setEditing(true)}
					aria-expanded={open}
					aria-controls={id}
				>
					<PencilSimpleIcon size={16} aria-hidden="true" />
					Alterar
				</Button>
			</div>
			{open && (
				<div id={id} className={RequestStyles.returnFields}>
					<div className={RequestStyles.editFields}>
						<RequestField
							control={form.control}
							name="contactName"
							label="Seu nome (opcional)"
							placeholder="Ex.: Marina…"
							onEdit={onEdit}
						/>
						<RequestField
							control={form.control}
							name="phone"
							label="Telefone com DDD"
							onEdit={onEdit}
						/>
					</div>
					<Button type="button" variant="outline" onClick={() => void finish()}>
						Concluir edição
					</Button>
				</div>
			)}
		</section>
	);
}
export { ReturnDetails };
