import { useId } from "react";
import { Select } from "../../primitives/Select";
import { Styles } from "./styles";

interface FilterOption {
	value: string;
	label: string;
}
function SelectFilter({
	label,
	value,
	options,
	onChange,
}: {
	label: string;
	value: string;
	options: readonly FilterOption[];
	onChange: (value: string) => void;
}) {
	const id = useId();
	return (
		<div className={Styles.field}>
			<label htmlFor={id} className={Styles.label}>
				{label}
			</label>
			<Select
				id={id}
				value={value}
				onChange={(event) => onChange(event.target.value)}
				className={Styles.select}
			>
				{options.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</Select>
		</div>
	);
}
export { SelectFilter };
export type { FilterOption };
