import { Pagination } from "@chama/ui/pagination";

import { useId, useState } from "react";

export function PaginationDemo() {
	const [page, setPage] = useState(1);
	const [total, setTotal] = useState(25);
	const id = useId();
	return (
		<div
			className={
				'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
			}
		>
			<label htmlFor={id}>Quantidade de contatos fictícios</label>
			<select
				className={
					'ui-select themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)'
				}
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
