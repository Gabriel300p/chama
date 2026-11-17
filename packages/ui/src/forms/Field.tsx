import type { FieldProps } from "./types";

function Field({ id, label, description, error, children }: FieldProps) {
	return (
		<div className={"grid min-w-0 gap-2"}>
			<label className={"text-sm font-semibold text-foreground"} htmlFor={id}>
				{label}
			</label>
			{children}
			<p
				id={`${id}-help`}
				className={
					error
						? "text-xs leading-relaxed text-destructive"
						: "text-xs leading-relaxed text-muted-foreground empty:hidden"
				}
				role={error ? "alert" : undefined}
			>
				{error ?? description}
			</p>
		</div>
	);
}
export { Field };
