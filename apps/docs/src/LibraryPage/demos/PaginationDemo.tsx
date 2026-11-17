import { Pagination } from "@chama/ui/pagination";

import { useId, useState } from "react";

export function PaginationDemo() {
	const [page, setPage] = useState(1);
	const [total, setTotal] = useState(25);
	const id = useId();
	return (
		<div className="docs-component-demo">
			<label htmlFor={id}>Quantidade de contatos fictícios</label>
			<select
				id={id}
				value={total}
				onChange={(e) => {
					setTotal(Number(e.target.value));
					setPage(1);
				}}
			>
				{[0, 7, 25].map((value) => (
					<option key={value} value={value}>
						{value} contatos
					</option>
				))}
			</select>
			<Pagination page={page} total={total} onChange={setPage} />
			<output aria-live="polite">
				{total > 10
					? `Página demonstrada: ${page}`
					: `Lista com ${total} contatos, sem paginação.`}
			</output>
		</div>
	);
}
