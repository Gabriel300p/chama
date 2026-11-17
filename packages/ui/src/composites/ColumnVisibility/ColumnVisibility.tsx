import { CheckIcon, ColumnsIcon, GearSixIcon } from "@phosphor-icons/react";
import { DropdownMenu } from "radix-ui";
import { Button } from "../../primitives/Button/Button";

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
					className={
						"z-[70] min-w-56 rounded-xl bg-card p-2 text-foreground shadow-xl ring-1 ring-border/60"
					}
					aria-label="Colunas da tabela"
				>
					{columns.map((column) => (
						<DropdownMenu.CheckboxItem
							key={column.id}
							checked={column.visible}
							disabled={column.required}
							className={
								"flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm outline-none data-[highlighted]:bg-secondary data-[disabled]:cursor-default data-[disabled]:text-muted-foreground"
							}
							onSelect={(event) => event.preventDefault()}
							onCheckedChange={(checked) =>
								onChange(column.id, checked === true)
							}
						>
							<span className={"grid size-4 place-items-center"}>
								<DropdownMenu.ItemIndicator>
									<CheckIcon aria-hidden="true" />
								</DropdownMenu.ItemIndicator>
							</span>
							{column.label}
						</DropdownMenu.CheckboxItem>
					))}
					<DropdownMenu.Item
						className={
							"flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm outline-none data-[highlighted]:bg-secondary data-[disabled]:cursor-default data-[disabled]:text-muted-foreground"
						}
						onSelect={onReset}
					>
						Restaurar colunas
					</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	);
}
export { ColumnVisibility };
export type { VisibleColumn };
