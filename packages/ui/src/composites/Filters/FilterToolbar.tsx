import { ArrowCounterClockwiseIcon, XIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { Button } from "../../primitives/Button";
import { Styles } from "./styles";

interface FilterChip {
	id: string;
	label: string;
	onRemove: () => void;
}
function FilterToolbar({
	children,
	chips = [],
	onReset,
}: {
	children: ReactNode;
	chips?: FilterChip[];
	onReset?: () => void;
}) {
	return (
		<div className={Styles.toolbar}>
			<div className={Styles.controls}>{children}</div>
			{chips.length > 0 && (
				<fieldset className={Styles.chips}>
					<legend className="sr-only">Filtros ativos</legend>
					{chips.map((chip) => (
						<Button
							key={chip.id}
							type="button"
							variant="secondary"
							className={Styles.chip}
							onClick={chip.onRemove}
							aria-label={`Remover filtro: ${chip.label}`}
						>
							{chip.label}
							<XIcon aria-hidden="true" />
						</Button>
					))}
					{onReset && (
						<Button type="button" variant="ghost" onClick={onReset}>
							<ArrowCounterClockwiseIcon aria-hidden="true" />
							Limpar filtros
						</Button>
					)}
				</fieldset>
			)}
		</div>
	);
}
export { FilterToolbar };
export type { FilterChip };
