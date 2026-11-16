import { FieldStyles } from "./styles";
import type { FieldProps } from "./types";

function Field({ id, label, description, error, children }: FieldProps) {
	return (
		<div className={FieldStyles.root}>
			<label className={FieldStyles.label} htmlFor={id}>
				{label}
			</label>
			{children}
			<p
				id={`${id}-help`}
				className={error ? FieldStyles.error : FieldStyles.description}
				role={error ? "alert" : undefined}
			>
				{error ?? description}
			</p>
		</div>
	);
}
export { Field };
