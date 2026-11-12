import { zodResolver } from "@hookform/resolvers/zod";
import {
	Check,
	LoaderCircle,
	RotateCcw,
	Save,
	ShieldCheck,
	Store,
	Truck,
} from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "#/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "#/components/ui/dialog";
import type { SettingsData, SettingsInput } from "#/domain/chama/schema";
import { settingsSchema } from "#/domain/chama/schema";
import { chamaService, InitialSettings } from "#/domain/chama/service";
import { AppShell } from "#/presentation/components/AppShell";
import { useChama } from "#/presentation/hooks/useChama";
import { Styles } from "./styles";

function SettingsPage() {
	const { settings } = useChama();
	const [isSaved, setIsSaved] = useState(false);
	const [resetOpen, setResetOpen] = useState(false);
	const {
		control,
		handleSubmit,
		reset,
		setError,
		formState: { errors, isSubmitting, isDirty },
	} = useForm<SettingsInput, undefined, SettingsData>({
		resolver: zodResolver(settingsSchema),
		defaultValues: settings,
	});
	async function save(data: SettingsData) {
		try {
			await chamaService.updateSettings(data);
			reset(data);
			setIsSaved(true);
		} catch (error) {
			setError("root", {
				message:
					error instanceof Error
						? error.message
						: "Não foi possível salvar. Tente novamente.",
			});
		}
	}
	const saveStatus = isDirty
		? "Você tem alterações para salvar."
		: "Tudo atualizado.";
	return (
		<AppShell profile="admin">
			<div className="page-heading">
				<div>
					<p className="eyebrow">DO SEU JEITO</p>
					<h1>
						Uma operação
						<br />
						bem <em>combinada.</em>
					</h1>
					<p>Defina o contexto dos próximos contatos da demonstração.</p>
				</div>
			</div>
			<div className="settings-layout">
				<section
					className="surface settings-panel"
					aria-labelledby="settings-title"
				>
					<div className="section-heading">
						<div>
							<h2 id="settings-title">Configurações da operação</h2>
							<p>As alterações valem para novos contatos nesta sessão.</p>
						</div>
					</div>
					<form
						className={Styles.form}
						noValidate
						onSubmit={handleSubmit(save)}
						onChange={() => setIsSaved(false)}
					>
						<h3 className="form-section-title">
							<Store size={17} />
							Sua loja
						</h3>
						<div className={Styles.field}>
							<label htmlFor="storeName">Nome da loja</label>
							<Controller
								name="storeName"
								control={control}
								render={({ field }) => (
									<input
										{...field}
										className={Styles.input}
										id="storeName"
										maxLength={60}
										aria-invalid={Boolean(errors.storeName)}
										aria-describedby="store-error"
									/>
								)}
							/>
							{errors.storeName ? (
								<p id="store-error" className={Styles.error}>
									{errors.storeName.message}
								</p>
							) : null}
						</div>
						<h3 className="form-section-title">
							<Truck size={18} />
							Entregador da demonstração
						</h3>
						<p className="field-explanation">
							Os novos contatos vão diretamente para este entregador. A
							referência do pedido não altera o destino.
						</p>
						<div className="form-two-columns">
							<div className={Styles.field}>
								<label htmlFor="driverName">Nome do entregador</label>
								<Controller
									name="driverName"
									control={control}
									render={({ field }) => (
										<input
											{...field}
											id="driverName"
											className={Styles.input}
											maxLength={60}
											aria-invalid={Boolean(errors.driverName)}
											aria-describedby="driver-name-error"
										/>
									)}
								/>
								{errors.driverName ? (
									<p id="driver-name-error" className={Styles.error}>
										{errors.driverName.message}
									</p>
								) : null}
							</div>
							<div className={Styles.field}>
								<label htmlFor="driverPhone">Telefone interno</label>
								<Controller
									name="driverPhone"
									control={control}
									render={({ field }) => (
										<input
											{...field}
											id="driverPhone"
											className={Styles.input}
											type="tel"
											maxLength={22}
											aria-invalid={Boolean(errors.driverPhone)}
											aria-describedby="driver-phone-error"
										/>
									)}
								/>
								{errors.driverPhone ? (
									<p id="driver-phone-error" className={Styles.error}>
										{errors.driverPhone.message}
									</p>
								) : null}
							</div>
						</div>
						<p className="privacy-note">
							<ShieldCheck size={14} />O telefone interno fica restrito à visão
							administrativa.
						</p>
						<div className="availability-setting">
							<div>
								<strong>Receber novos contatos</strong>
								<p>
									Ao pausar, novos envios ficam indisponíveis.
									<br />
									Os contatos existentes continuam acessíveis.
								</p>
							</div>
							<Controller
								name="acceptingRequests"
								control={control}
								render={({ field }) => (
									<input
										type="checkbox"
										className="availability-toggle"
										role="switch"
										aria-checked={field.value}
										id="acceptingRequests"
										aria-label="Receber novos contatos"
										checked={field.value}
										onChange={field.onChange}
										onBlur={field.onBlur}
										ref={field.ref}
									/>
								)}
							/>
						</div>
						{errors.root ? (
							<p className="error-banner" role="alert">
								{errors.root.message}
							</p>
						) : null}
						<div className="settings-save">
							<output>
								{isSaved ? (
									<span className="saved-note">
										<Check size={15} />
										Alterações salvas nesta sessão.
									</span>
								) : (
									saveStatus
								)}
							</output>
							<Button
								className="primary-button"
								type="submit"
								disabled={isSubmitting || !isDirty}
							>
								{isSubmitting ? (
									<LoaderCircle className="animate-spin" size={16} />
								) : (
									<Save size={16} />
								)}
								{isSubmitting ? "Salvando…" : "Salvar alterações"}
							</Button>
						</div>
					</form>
				</section>
				<aside className="settings-aside">
					<div className="surface settings-info">
						<span className="section-icon">
							<ShieldCheck size={23} />
						</span>
						<h2>
							Clareza desde
							<br />o primeiro contato.
						</h2>
						<p>Aviso recebido e atendimento realizado são coisas diferentes.</p>
						<p>
							O status só muda quando o entregador confirma que retornou o
							contato.
						</p>
						<span className="soft-tag">
							Notificação no aplicativo · simulada
						</span>
					</div>
					<div className="reset-panel">
						<RotateCcw size={18} />
						<h3>Começar de novo</h3>
						<p>
							Limpe os contatos e restaure as configurações para uma nova
							demonstração.
						</p>
						<Button
							variant="outline"
							className="secondary-button"
							onClick={() => setResetOpen(true)}
							disabled={isSubmitting}
						>
							Reiniciar demonstração
						</Button>
					</div>
				</aside>
			</div>
			<Dialog open={resetOpen} onOpenChange={setResetOpen}>
				<DialogContent className="chama-dialog">
					<DialogTitle>Reiniciar a demonstração?</DialogTitle>
					<DialogDescription>
						Todos os contatos desta aba serão apagados e as configurações
						voltarão ao início. Essa ação não pode ser desfeita.
					</DialogDescription>
					<div className="dialog-actions">
						<Button
							variant="outline"
							className="secondary-button"
							onClick={() => setResetOpen(false)}
						>
							Manter os dados
						</Button>
						<Button
							className="primary-button"
							onClick={() => {
								chamaService.reset();
								reset(InitialSettings);
								setIsSaved(false);
								setResetOpen(false);
							}}
						>
							Sim, reiniciar
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</AppShell>
	);
}

export { SettingsPage };
