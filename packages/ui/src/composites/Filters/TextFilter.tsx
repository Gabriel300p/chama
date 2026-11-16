import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { useId, useRef } from "react";
import { Button } from "../../primitives/Button";
import { Input } from "../../primitives/Input";
import { Styles } from "./styles";

function TextFilter({
	value,
	onChange,
	label = "Buscar",
	placeholder = "Buscar…",
}: {
	value: string;
	onChange: (value: string) => void;
	label?: string;
	placeholder?: string;
}) {
	const id = useId();
	const input = useRef<HTMLInputElement>(null);
	return (
		<div className={Styles.search}>
			<label htmlFor={id} className={Styles.label}>
				{label}
			</label>
			<div className="relative">
				<Input
					ref={input}
					id={id}
					variant="filled"
					className={Styles.input}
					value={value}
					onChange={(event) => onChange(event.target.value)}
					placeholder={placeholder}
					leftIcon={<MagnifyingGlassIcon size={18} aria-hidden="true" />}
				/>
				{value && (
					<Button
						type="button"
						variant="ghost"
						size="icon"
						className={Styles.clear}
						onClick={() => {
							onChange("");
							input.current?.focus();
						}}
						aria-label="Limpar busca"
					>
						<XIcon aria-hidden="true" />
					</Button>
				)}
			</div>
		</div>
	);
}
export { TextFilter };
