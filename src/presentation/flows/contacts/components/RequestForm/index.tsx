import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	Check,
	CheckCheck,
	LoaderCircle,
	MessageSquare,
	ShieldCheck,
	Sparkles,
} from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "#/components/ui/button";
import { formatPhone } from "#/domain/chama/format";
import type { RequestData, RequestInput } from "#/domain/chama/schema";
import { requestSchema } from "#/domain/chama/schema";
import { chamaService } from "#/domain/chama/service";
import type { ContactRequest } from "#/domain/chama/types";
import { useChama } from "#/presentation/hooks/useChama";
import { Styles } from "./styles";

const EmptyForm = { reference: "", contactName: "", phone: "", message: "" };

function RequestForm() {
	const { settings } = useChama();
	const [receipt, setReceipt] = useState<ContactRequest | null>(null);
	const {
		control,
		handleSubmit,
		reset,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<RequestInput, undefined, RequestData>({
		resolver: zodResolver(requestSchema),
		defaultValues: EmptyForm,
	});
	async function submit(data: RequestData) {
		try {
			const request = await chamaService.create(data);
			setReceipt(request);
		} catch (error) {
			setError("root", {
				message:
					error instanceof Error
						? error.message
						: "Não foi possível enviar. Seus dados foram mantidos. Tente novamente.",
			});
		}
	}
	if (receipt)
		return (
			<section
				className="surface receipt"
				aria-labelledby="receipt-title"
				aria-live="polite"
			>
				<span className="receipt-check">
					<CheckCheck size={35} />
				</span>
				<p className="eyebrow">PODE DEIXAR COM A GENTE</p>
				<h2 id="receipt-title">
					Seu pedido de contato
					<br />
					chegou ao entregador.
				</h2>
				<p>
					O aviso foi simulado com sucesso. Agora é aguardar o retorno pelo
					telefone que você informou.
				</p>
				<dl className="receipt-summary">
					<div>
						<dt>Solicitação</dt>
						<dd>{receipt.code}</dd>
					</div>
					<div>
						<dt>Referência do pedido</dt>
						<dd>{receipt.reference}</dd>
					</div>
					<div>
						<dt>Telefone de retorno</dt>
						<dd>{formatPhone(receipt.phone)}</dd>
					</div>
				</dl>
				<Button
					className="primary-button"
					onClick={() => {
						reset(EmptyForm);
						setReceipt(null);
					}}
				>
					Fazer nova solicitação
					<ArrowRight size={17} />
				</Button>
				<Link
					to="/entregador"
					search={{ status: "todos", busca: "", periodo: "todos" }}
					className="text-link"
				>
					Ver o aviso como Entregador <ArrowRight size={14} />
				</Link>
			</section>
		);
	return (
		<section className="surface form-panel" aria-labelledby="form-title">
			<div className="panel-heading">
				<span className="section-icon">
					<MessageSquare size={21} strokeWidth={1.8} />
				</span>
				<div>
					<h2 id="form-title">Solicitar contato</h2>
					<p>Um pouco de contexto faz toda a diferença.</p>
				</div>
				<span className="step-label">01 / 01</span>
			</div>
			<form className={Styles.form} noValidate onSubmit={handleSubmit(submit)}>
				<div className={Styles.field}>
					<label htmlFor="reference">
						Referência do pedido <span aria-hidden="true">*</span>
					</label>
					<Controller
						name="reference"
						control={control}
						render={({ field }) => (
							<input
								{...field}
								id="reference"
								required
								className={Styles.input}
								placeholder="Ex.: PED-1042"
								maxLength={40}
								aria-invalid={Boolean(errors.reference)}
								aria-describedby="reference-help reference-error"
								autoComplete="off"
							/>
						)}
					/>
					<small id="reference-help">
						Qualquer código de referência. Não precisa estar cadastrado.
					</small>
					{errors.reference ? (
						<p id="reference-error" className={Styles.error}>
							{errors.reference.message}
						</p>
					) : null}
				</div>
				<div className="form-two-columns">
					<div className={Styles.field}>
						<label htmlFor="contactName">
							Seu nome <span className="optional">opcional</span>
						</label>
						<Controller
							name="contactName"
							control={control}
							render={({ field }) => (
								<input
									{...field}
									id="contactName"
									className={Styles.input}
									placeholder="Como podemos chamar você?"
									maxLength={60}
									autoComplete="name"
									aria-invalid={Boolean(errors.contactName)}
									aria-describedby="name-error"
								/>
							)}
						/>
						{errors.contactName ? (
							<p id="name-error" className={Styles.error}>
								{errors.contactName.message}
							</p>
						) : null}
					</div>
					<div className={Styles.field}>
						<label htmlFor="phone">
							Telefone para retorno <span aria-hidden="true">*</span>
						</label>
						<Controller
							name="phone"
							control={control}
							render={({ field }) => (
								<input
									{...field}
									id="phone"
									required
									className={Styles.input}
									type="tel"
									inputMode="tel"
									placeholder="(11) 90000-0001"
									maxLength={22}
									autoComplete="tel-national"
									aria-invalid={Boolean(errors.phone)}
									aria-describedby="phone-error"
								/>
							)}
						/>
						{errors.phone ? (
							<p id="phone-error" className={Styles.error}>
								{errors.phone.message}
							</p>
						) : null}
					</div>
				</div>
				<div className={Styles.field}>
					<label htmlFor="message">
						Como o entregador pode ajudar? <span aria-hidden="true">*</span>
					</label>
					<Controller
						name="message"
						control={control}
						render={({ field }) => (
							<>
								<textarea
									{...field}
									id="message"
									required
									className={Styles.textarea}
									placeholder="Conte o que aconteceu e sobre o que você precisa conversar…"
									rows={4}
									maxLength={500}
									aria-invalid={Boolean(errors.message)}
									aria-describedby="message-help message-error"
								/>
								<div id="message-help" className="field-hint-row">
									<span>Seja breve. O entregador receberá essa mensagem.</span>
									<span>{field.value.length}/500</span>
								</div>
							</>
						)}
					/>
					{errors.message ? (
						<p id="message-error" className={Styles.error}>
							{errors.message.message}
						</p>
					) : null}
				</div>
				{errors.root ? (
					<p className="error-banner" role="alert">
						{errors.root.message}
					</p>
				) : null}
				{!settings.acceptingRequests ? (
					<p className="error-banner" aria-live="polite">
						A operação está pausada para novos contatos. O Admin pode retomar o
						recebimento nas configurações.
					</p>
				) : null}
				<div className="form-submit">
					<p>
						<ShieldCheck size={17} aria-hidden="true" />
						<span>
							Seu contato é compartilhado apenas
							<br className="desktop-only" /> para o retorno desta solicitação.
						</span>
					</p>
					<Button
						type="submit"
						className="primary-button"
						disabled={isSubmitting || !settings.acceptingRequests}
					>
						{isSubmitting ? (
							<LoaderCircle className="animate-spin" size={17} />
						) : null}
						{isSubmitting ? "Enviando…" : "Solicitar contato"}
						{isSubmitting ? null : <ArrowRight size={17} />}
					</Button>
				</div>
				<button
					type="button"
					className="example-button"
					disabled={isSubmitting}
					onClick={() =>
						reset({
							reference: "PED-1042",
							contactName: "Marina",
							phone: "(11) 90000-0001",
							message:
								"O cliente informou um novo ponto de referência. Pode retornar para combinarmos a entrega?",
						})
					}
				>
					<Sparkles size={14} aria-hidden="true" /> Preencher com dados de
					exemplo <Check size={13} />
				</button>
			</form>
		</section>
	);
}

export { RequestForm };
