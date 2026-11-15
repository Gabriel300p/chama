import type { Control } from "react-hook-form";
import { Controller } from "react-hook-form";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { Textarea } from "#/components/ui/textarea";
import type { RequestData, RequestInput } from "#/domain/chama/schema";

function RequestField({
	control,
	name,
	label,
	help,
	multiline = false,
	placeholder,
	maxLength,
}: {
	control: Control<RequestInput, unknown, RequestData>;
	name: keyof RequestInput;
	label: string;
	help?: string;
	multiline?: boolean;
	placeholder?: string;
	maxLength: number;
}) {
	const id = `request-${name}`;
	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => (
				<Field data-invalid={fieldState.invalid}>
					<FieldLabel htmlFor={id}>{label}</FieldLabel>
					{multiline ? (
						<Textarea
							{...field}
							id={id}
							rows={4}
							maxLength={maxLength}
							placeholder={placeholder}
							aria-invalid={fieldState.invalid}
							aria-describedby={`${id}-help ${id}-error`}
						/>
					) : (
						<Input
							{...field}
							id={id}
							maxLength={maxLength}
							placeholder={placeholder}
							type={name === "phone" ? "tel" : "text"}
							autoComplete={
								name === "phone"
									? "tel-national"
									: name === "contactName"
										? "name"
										: "off"
							}
							aria-invalid={fieldState.invalid}
							aria-describedby={`${id}-help ${id}-error`}
						/>
					)}
					{help && (
						<FieldDescription id={`${id}-help`}>{help}</FieldDescription>
					)}
					<FieldError id={`${id}-error`} errors={[fieldState.error]} />
				</Field>
			)}
		/>
	);
}
export { RequestField };
