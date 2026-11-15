import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "#/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "#/components/ui/dialog";
import type { RequestData, RequestInput } from "#/domain/chama/schema";
import { requestSchema } from "#/domain/chama/schema";
import type { Pair } from "../../domain/contracts";
import { useCreateContact } from "../../hooks/useCreateContact";
import { errorMessage, PrototypeError } from "../../services/PrototypeService";
import { RequestField } from "../RequestField";
import { Styles } from "./styles";

function RequestForm({
	pair,
	sessionId,
	paused,
	unavailable,
	onExisting,
}: {
	pair: Pair;
	sessionId: string;
	paused: boolean;
	unavailable: boolean;
	onExisting: (id: string) => void;
}) {
	const defaults = {
		reference: "",
		message: "",
		contactName: "",
		phone: pair.phone,
	};
	const form = useForm<RequestInput, unknown, RequestData>({
		resolver: zodResolver(requestSchema),
		defaultValues: defaults,
		mode: "onBlur",
		reValidateMode: "onChange",
	});
	const mutation = useCreateContact();
	const attempt = useRef<{
		signature: string;
		id: string;
		allowDuplicate: boolean;
	} | null>(null);
	const [success, setSuccess] = useState<string | null>(null);
	const duplicate =
		mutation.error instanceof PrototypeError &&
		mutation.error.code === "DUPLICATE";
	const send = (data: RequestData, force = false) => {
		if (mutation.isPending || paused || unavailable) return;
		const signature = JSON.stringify({ sessionId, storeId: pair.id, data });
		const sameAttempt = attempt.current?.signature === signature;
		const allowDuplicate =
			force || (sameAttempt && attempt.current?.allowDuplicate === true);
		if (!sameAttempt || force)
			attempt.current = { signature, id: crypto.randomUUID(), allowDuplicate };
		const operationId = attempt.current?.id ?? crypto.randomUUID();
		setSuccess(null);
		mutation.mutate(
			{ sessionId, storeId: pair.id, operationId, allowDuplicate, data },
			{
				onSuccess: (contact) => {
					setSuccess(contact.code);
					form.reset(defaults);
					attempt.current = null;
				},
			},
		);
	};
	return (
		<section className="form-panel" aria-labelledby="request-title">
			<div className="section-heading">
				<span className="step-marker">01</span>
				<div>
					<h2 id="request-title">Conte o que aconteceu</h2>
					<p>
						{pair.courierName.split(" ")[0]} receberá o contexto e seu telefone
						para retornar.
					</p>
				</div>
			</div>
			{success && (
				<div className="success-notice" aria-live="polite">
					<CheckCircle2 aria-hidden="true" />
					<div>
						<strong>Solicitação registrada · {success}</strong>
						<p>Você já pode acompanhar o contato ao lado.</p>
					</div>
				</div>
			)}
			{paused && (
				<div className="notice" aria-live="polite">
					<div>
						<strong>Novas solicitações estão pausadas nesta loja.</strong>
						<p>Seus dados e os contatos anteriores continuam aqui.</p>
					</div>
				</div>
			)}
			<form
				className={Styles.form}
				onSubmit={form.handleSubmit((data) => send(data))}
				noValidate
			>
				<RequestField
					control={form.control}
					name="reference"
					label="Referência do pedido"
					help="Use a referência que ajuda a identificar essa entrega."
					placeholder="Ex.: 1042"
					maxLength={40}
				/>
				<RequestField
					control={form.control}
					name="message"
					label="O que o entregador precisa saber?"
					help="Explique em poucas palavras. Até 500 caracteres."
					placeholder="Ex.: precisamos combinar o acesso pela entrada lateral."
					maxLength={500}
					multiline
				/>
				<div className={Styles.row}>
					<RequestField
						control={form.control}
						name="contactName"
						label="Seu nome (opcional)"
						placeholder="Como podemos chamar você?"
						maxLength={60}
					/>
					<RequestField
						control={form.control}
						name="phone"
						label="Telefone com DDD"
						help="O retorno será por este número."
						maxLength={22}
					/>
				</div>
				{mutation.isError && !duplicate && (
					<div className="notice" role="alert">
						<div>
							<strong>{errorMessage(mutation.error)}</strong>
						</div>
					</div>
				)}
				<div className="form-bottom">
					<p>Seu pedido vai direto para o entregador vinculado à loja.</p>
					<Button
						id="send-request"
						type="submit"
						disabled={mutation.isPending || paused || unavailable}
						className={Styles.submit}
					>
						{mutation.isPending ? (
							<LoaderCircle className="animate-spin" aria-hidden="true" />
						) : (
							<Send aria-hidden="true" />
						)}
						{mutation.isPending ? "Enviando…" : "Solicitar contato"}
					</Button>
				</div>
			</form>
			<Dialog
				open={duplicate}
				onOpenChange={(open) => {
					if (!open) mutation.reset();
				}}
			>
				<DialogContent showCloseButton={false}>
					<DialogHeader>
						<DialogTitle>
							Esta referência já está aguardando retorno
						</DialogTitle>
						<DialogDescription>
							Você pode consultar o contato existente ou enviar outra
							solicitação. O texto que preencheu será preservado ao consultar.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<DialogClose asChild>
							<Button variant="ghost">Voltar ao formulário</Button>
						</DialogClose>
						<Button
							variant="outline"
							onClick={() => {
								const id =
									mutation.error instanceof PrototypeError
										? mutation.error.existingId
										: undefined;
								mutation.reset();
								if (id) onExisting(id);
							}}
						>
							Consultar contato <ArrowUpRight aria-hidden="true" />
						</Button>
						<Button
							disabled={mutation.isPending}
							onClick={() => {
								mutation.reset();
								void form.handleSubmit((data) => send(data, true))();
							}}
						>
							Enviar novamente
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</section>
	);
}
export { RequestForm };
