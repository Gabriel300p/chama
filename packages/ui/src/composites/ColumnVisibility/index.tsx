import { CheckIcon, ColumnsIcon, GearSixIcon } from "@phosphor-icons/react";
import { DropdownMenu } from "radix-ui";
import { Button } from "../../primitives/Button";
import { Styles } from "./styles";

interface VisibleColumn {
	id: string;
	label: string;
	visible: boolean;
	required?: boolean;
}
function ColumnVisibility({
	columns,
	onChange,
	onReset,
	modal = true,
	iconOnly = false,
}: {
	columns: VisibleColumn[];
	onChange: (id: string, visible: boolean) => void;
	onReset: () => void;
	modal?: boolean;
	iconOnly?: boolean;
}) {
	return (
		<DropdownMenu.Root modal={modal}>
			<DropdownMenu.Trigger asChild>
				<Button
					type="button"
					variant="secondary"
					size={iconOnly ? "icon" : "default"}
					className="min-h-12 min-w-12"
					aria-label={iconOnly ? "Colunas" : undefined}
					title={iconOnly ? "Colunas" : undefined}
				>
					{iconOnly ? (
						<GearSixIcon aria-hidden="true" />
					) : (
						<ColumnsIcon aria-hidden="true" />
					)}
					{!iconOnly && "Colunas"}
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content
					align="end"
					sideOffset={8}
					className={Styles.content}
					aria-label="Colunas da tabela"
				>
					{columns.map((column) => (
						<DropdownMenu.CheckboxItem
							key={column.id}
							checked={column.visible}
							disabled={column.required}
							className={Styles.item}
							onSelect={(event) => event.preventDefault()}
							onCheckedChange={(checked) =>
								onChange(column.id, checked === true)
							}
						>
							<span className={Styles.indicator}>
								<DropdownMenu.ItemIndicator>
									<CheckIcon aria-hidden="true" />
								</DropdownMenu.ItemIndicator>
							</span>
							{column.label}
						</DropdownMenu.CheckboxItem>
					))}
					<DropdownMenu.Item className={Styles.item} onSelect={onReset}>
						Restaurar colunas
					</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	);
}
export { ColumnVisibility };
export type { VisibleColumn };
