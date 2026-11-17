import { DataPagination } from "@chama/ui/data-pagination";
import { useState } from "react";

function DataPaginationDemo() {
	const [page, setPage] = useState(1);
	const [size, setSize] = useState(10);
	const [empty, setEmpty] = useState(false);
	return (
		<div className="docs-component-demo">
			<label className="docs-checkbox">
				<input
					type="checkbox"
					checked={empty}
					onChange={(e) => {
						setEmpty(e.target.checked);
						setPage(1);
					}}
				/>
				Sem registros na paginação
			</label>
			<DataPagination
				page={page}
				pageSize={size}
				total={empty ? 0 : 32}
				itemLabel="exemplos"
				onPageChange={setPage}
				onPageSizeChange={(value) => {
					setSize(value);
					setPage(1);
				}}
			/>
		</div>
	);
}
export { DataPaginationDemo };
