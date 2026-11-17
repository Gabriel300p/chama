import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { Button } from "../primitives/Button/Button";

function Pagination({
	page,
	total,
	pageSize = 10,
	onChange,
}: {
	page: number;
	total: number;
	pageSize?: number;
	onChange: (page: number) => void;
}) {
	const pages = Math.max(1, Math.ceil(total / pageSize));
	if (total <= pageSize)
		return (
			<p className="result-count">
				{total} {total === 1 ? "contato" : "contatos"}
			</p>
		);
	return (
		<nav className="pagination" aria-label="Páginas dos contatos">
			<span>
				{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} de{" "}
				{total}
			</span>
			<div>
				<Button
					variant="outline"
					size="icon"
					aria-label="Página anterior"
					disabled={page <= 1}
					onClick={() => onChange(page - 1)}
				>
					<CaretLeftIcon />
				</Button>
				<span>
					Página {page} de {pages}
				</span>
				<Button
					variant="outline"
					size="icon"
					aria-label="Próxima página"
					disabled={page >= pages}
					onClick={() => onChange(page + 1)}
				>
					<CaretRightIcon />
				</Button>
			</div>
		</nav>
	);
}
export { Pagination };
