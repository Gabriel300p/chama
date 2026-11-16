import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { useId } from "react";
import { Button } from "../../primitives/Button";
import { Select } from "../../primitives/Select";
import { Styles } from "./styles";

interface DataPaginationProps {
	page: number;
	pageSize: number;
	total: number;
	itemLabel?: string;
	onPageChange: (page: number) => void;
	onPageSizeChange: (size: number) => void;
}
function DataPagination({
	page,
	pageSize,
	total,
	itemLabel = "registros",
	onPageChange,
	onPageSizeChange,
}: DataPaginationProps) {
	const id = useId();
	const pages = Math.max(1, Math.ceil(total / pageSize));
	return (
		<div className={Styles.root}>
			<p aria-live="polite">
				{total
					? `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, total)} de ${total}`
					: "0"}{" "}
				{itemLabel}
			</p>
			<div className={Styles.controls}>
				<label htmlFor={id}>Por página</label>
				<Select
					id={id}
					aria-label={`${itemLabel.charAt(0).toUpperCase() + itemLabel.slice(1)} por página`}
					className={Styles.size}
					value={pageSize}
					onChange={(event) => onPageSizeChange(Number(event.target.value))}
				>
					{[10, 25, 50].map((size) => (
						<option key={size}>{size}</option>
					))}
				</Select>
				<nav aria-label={`Paginação de ${itemLabel}`} className={Styles.nav}>
					<Button
						variant="ghost"
						size="icon"
						className={Styles.button}
						disabled={page <= 1}
						onClick={() => onPageChange(page - 1)}
						aria-label="Página anterior"
					>
						<CaretLeftIcon />
					</Button>
					<span className={Styles.page}>
						{page} de {pages}
					</span>
					<Button
						variant="ghost"
						size="icon"
						className={Styles.button}
						disabled={page >= pages}
						onClick={() => onPageChange(page + 1)}
						aria-label="Próxima página"
					>
						<CaretRightIcon />
					</Button>
				</nav>
			</div>
		</div>
	);
}
export { DataPagination };
