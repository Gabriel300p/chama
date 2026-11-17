import { Input, Textarea } from "@chama/ui/primitives";
import {
	ChatTextIcon,
	HashIcon,
	PhoneIcon,
	UserIcon,
	WarningCircleIcon,
} from "@phosphor-icons/react";
import { useId } from "react";
import { Controller } from "react-hook-form";
import { PhoneInput } from "./PhoneInput";
import type { RequestFieldProps } from "./types";

const icons = {
	reference: HashIcon,
	message: ChatTextIcon,
	contactName: UserIcon,
	phone: PhoneIcon,
};

function RequestField({
	control,
	name,
	label,
	help,
	placeholder,
	multiline = false,
	onEdit,
}: RequestFieldProps) {
	const id = useId();
	const required = name !== "contactName";
	const Icon = icons[name];
	const FieldInput = name === "phone" ? PhoneInput : Input;
	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => {
				const description =
					[
						help && `${id}-help`,
						multiline && `${id}-count`,
						fieldState.error && `${id}-error`,
					]
						.filter(Boolean)
						.join(" ") || undefined;
				const props = {
					...field,
					id,
					placeholder,
					required,
					"aria-invalid": fieldState.invalid,
					"aria-describedby": description,
					"aria-errormessage": fieldState.error ? `${id}-error` : undefined,
					onChange: (
						event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
					) => {
						field.onChange(event);
						onEdit();
					},
				};
				return (
					<div className="group/field grid min-w-0 gap-2.5">
						<div className="flex items-center justify-between gap-3">
							<label
								htmlFor={id}
								className="flex min-w-0 items-center gap-2 text-sm font-semibold text-foreground"
							>
								{multiline && (
									<Icon
										size={17}
										className="shrink-0 text-muted-foreground"
										aria-hidden="true"
									/>
								)}
								<span>
									{label}
									{required && (
										<span
											className="ml-1 text-primary-hover"
											aria-hidden="true"
										>
											*
										</span>
									)}
								</span>
							</label>
						</div>
						{multiline ? (
							<Textarea
								{...props}
								variant="request"
								rows={4}
								minLength={5}
								maxLength={500}
								className="min-h-32 bg-field leading-relaxed hover:bg-secondary focus:bg-secondary"
							/>
						) : (
							<FieldInput
								{...props}
								variant="request"
								className="bg-field hover:bg-secondary focus:bg-secondary"
								leftIcon={
									<Icon
										size={18}
										className="transition-colors group-focus-within/field:text-primary-hover motion-reduce:transition-none"
									/>
								}
								type={name === "phone" ? "tel" : "text"}
								inputMode={name === "phone" ? "tel" : undefined}
								spellCheck={name === "reference" ? false : undefined}
								maxLength={
									name === "reference" ? 40 : name === "phone" ? 15 : 60
								}
								autoComplete={
									name === "phone"
										? "tel-national"
										: name === "contactName"
											? "name"
											: "off"
								}
							/>
						)}
						{(help || multiline) && (
							<div className="flex items-start justify-between gap-3 text-xs leading-relaxed text-muted-foreground">
								{help && (
									<p id={`${id}-help`} className="min-w-0">
										{help}
									</p>
								)}
								{multiline && (
									<span id={`${id}-count`} className="shrink-0 tabular-nums">
										{field.value.length}/500
										<span className="sr-only"> caracteres</span>
									</span>
								)}
							</div>
						)}
						{fieldState.error && (
							<p
								id={`${id}-error`}
								role="alert"
								className="flex items-start gap-1.5 text-xs leading-relaxed text-destructive"
							>
								<WarningCircleIcon
									size={16}
									className="mt-0.5 shrink-0"
									aria-hidden="true"
								/>
								{fieldState.error.message}
							</p>
						)}
					</div>
				);
			}}
		/>
	);
}

export { RequestField };
