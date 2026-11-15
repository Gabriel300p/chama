import type { RequestData, RequestInput } from "@chama/domain";
import { Input } from "@chama/ui";
import { type Control, Controller } from "react-hook-form";

function RequestField({
	control,
	name,
	label,
	help,
	placeholder,
	multiline = false,
}: {
	control: Control<RequestInput, unknown, RequestData>;
	name: keyof RequestInput;
	label: string;
	help?: string;
	placeholder?: string;
	multiline?: boolean;
}) {
	const id = `request-${name}`;
	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => (
				<div className="form-field">
					<label htmlFor={id}>{label}</label>
					{multiline ? (
						<textarea
							{...field}
							id={id}
							placeholder={placeholder}
							rows={4}
							maxLength={500}
							aria-invalid={fieldState.invalid}
							aria-describedby={`${id}-help`}
						/>
					) : (
						<Input
							{...field}
							id={id}
							variant="form"
							placeholder={placeholder}
							type={name === "phone" ? "tel" : "text"}
							spellCheck={name === "reference" ? false : undefined}
							maxLength={name === "reference" ? 40 : 60}
							autoComplete={
								name === "phone"
									? "tel-national"
									: name === "contactName"
										? "name"
										: "off"
							}
							aria-invalid={fieldState.invalid}
							aria-describedby={`${id}-help`}
						/>
					)}
					<p
						id={`${id}-help`}
						className={fieldState.error ? "field-error" : "field-help"}
						role={fieldState.error ? "alert" : undefined}
					>
						{fieldState.error?.message ?? help}
					</p>
				</div>
			)}
		/>
	);
}
export { RequestField };
