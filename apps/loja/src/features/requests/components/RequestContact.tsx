import { formatPhone, type RequestData } from "@chama/domain";
import { PhoneIcon, UserIcon } from "@phosphor-icons/react";

function RequestContact({
	data,
}: {
	data: Pick<RequestData, "contactName" | "phone">;
}) {
	const name = data.contactName || "Equipe da loja";
	return (
		<dl
			aria-label="Contato para retorno"
			className="flex min-w-0 max-w-full items-center gap-1.5 text-xs sm:gap-2"
		>
			<div className="min-w-0">
				<dt className="sr-only">Quem vai atender</dt>
				<dd className="flex min-w-0 items-center gap-1 rounded-full bg-secondary px-2 py-1.5 font-medium">
					<UserIcon
						size={14}
						className="shrink-0 text-muted-foreground"
						aria-hidden="true"
					/>
					<span className="truncate" title={name}>
						{name}
					</span>
				</dd>
			</div>
			<div className="shrink-0">
				<dt className="sr-only">Telefone para retorno</dt>
				<dd className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1.5 font-medium tabular-nums">
					<PhoneIcon
						size={14}
						className="shrink-0 text-muted-foreground"
						aria-hidden="true"
					/>
					<span>{formatPhone(data.phone)}</span>
				</dd>
			</div>
		</dl>
	);
}
export { RequestContact };
