import { lazy, Suspense, useState } from "react";

const TechnicalHistory = lazy(() =>
	import("./TechnicalHistory").then((module) => ({
		default: module.TechnicalHistory,
	})),
);

function TechnicalArchive({ initiallyOpen }: { initiallyOpen: boolean }) {
	const [open, setOpen] = useState(initiallyOpen);
	return (
		<details
			open={open}
			onToggle={(event) => setOpen(event.currentTarget.open)}
		>
			<summary className="cursor-pointer py-3">
				Consultar os diagramas de origem A01–A03
			</summary>
			{open ? (
				<Suspense fallback={<output>Carregando arquivo histórico…</output>}>
					<TechnicalHistory />
				</Suspense>
			) : null}
		</details>
	);
}
export { TechnicalArchive };
