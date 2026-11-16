import { Field } from "@chama/ui/forms";
import { Input, Textarea } from "@chama/ui/primitives";
import { useId } from "react";
import { Controller } from "react-hook-form";
import type { RequestFieldProps } from "./types";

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
	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => {
				const props = {
					...field,
					id,
					placeholder,
					"aria-invalid": fieldState.invalid,
					"aria-describedby": `${id}-help`,
					onChange: (
						event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
					) => {
						field.onChange(event);
						onEdit();
					},
				};
				return (
					<Field
						id={id}
						label={label}
						description={help}
						error={fieldState.error?.message}
					>
						{multiline ? (
							<Textarea {...props} rows={4} maxLength={500} />
						) : (
							<Input
								{...props}
								variant="filled"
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
							/>
						)}
					</Field>
				);
			}}
		/>
	);
}
export { RequestField };
