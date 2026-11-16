import { Link, useLocation } from "@tanstack/react-router";
import { ComponentDocPage } from "../ComponentDocPage";
import { DocPage } from "../DocPage";
import { LibraryEntries } from "./catalog";
import {
	BrandDemo,
	ColumnsDemo,
	ContactDemo,
	DashboardDemo,
	DataPaginationDemo,
	DataTableDemo,
	ExportDemo,
	FieldDemo,
	FilterToolbarDemo,
	HeaderDemo,
	MetricDemo,
	ModalDemo,
	PaginationDemo,
	SelectDemo,
	SelectFilterDemo,
	ServiceNoticeDemo,
	TextareaDemo,
	TextFilterDemo,
	ToastDemo,
	TransitionDemo,
} from "./demos";

const Demos = {
	DataTable: DataTableDemo,
	DataPagination: DataPaginationDemo,
	TextFilter: TextFilterDemo,
	SelectFilter: SelectFilterDemo,
	FilterToolbar: FilterToolbarDemo,
	ColumnVisibility: ColumnsDemo,
	ExportCsv: ExportDemo,
	Toast: ToastDemo,
	ServiceNotice: ServiceNoticeDemo,
	Select: SelectDemo,
	Textarea: TextareaDemo,
	Field: FieldDemo,
	Brand: BrandDemo,
	ContactDetail: ContactDemo,
	DashboardShell: DashboardDemo,
	AppHomeHeader: HeaderDemo,
	MetricCard: MetricDemo,
	Modal: ModalDemo,
	Pagination: PaginationDemo,
	StateTransition: TransitionDemo,
};
export function LibraryPage() {
	const path = useLocation({ select: (location) => location.pathname });
	const entry = LibraryEntries[path];
	if (!entry)
		return (
			<DocPage
				category="Componentes / Biblioteca"
				title="Componentes para construir."
				description="24 componentes e composições reais, organizados por tarefa. Explore exemplos interativos, estados, acessibilidade e propriedades nos dois temas."
				sections={[
					{
						id: "catalogo",
						title: "Catálogo completo",
						content: (
							<div className="library-groups">
								{[
									{
										title: "Ações e preenchimento",
										names: ["Button", "Input", "Select", "Textarea", "Field"],
									},
									{
										title: "Retornos e camadas",
										names: [
											"Status",
											"Feedback",
											"Modal",
											"StateTransition",
											"Toast",
											"ServiceNotice",
										],
									},
									{
										title: "Informação e navegação",
										names: [
											"MetricCard",
											"ContactDetail",
											"Pagination",
											"DataTable",
											"DataPagination",
											"TextFilter",
											"SelectFilter",
											"FilterToolbar",
											"ColumnVisibility",
											"ExportCsv",
										],
									},
									{
										title: "Identidade e estrutura",
										names: ["Brand", "AppHomeHeader", "DashboardShell"],
									},
								].map((group) => (
									<section key={group.title}>
										<h3>{group.title}</h3>
										<div className="brand-chapter-grid">
											{[
												["button", "Button", "Ações, variantes e estados."],
												[
													"input",
													"Input",
													"Entrada e validação na composição.",
												],
												[
													"status",
													"Status",
													"Situação do contato em texto e ícone.",
												],
												[
													"feedback",
													"Feedback",
													"Vazio, carregamento, erro e nova tentativa.",
												],
												...Object.entries(LibraryEntries).map(
													([route, item]) => [
														route.replace("/components/", ""),
														item.name,
														item.description,
													],
												),
											]
												.filter(([, name]) => group.names.includes(name))
												.map(([route, name, description]) => (
													<Link key={route} to={`/components/${route}`}>
														<strong>{name}</strong>
														<span>{description}</span>
														<span aria-hidden="true">↗</span>
													</Link>
												))}
										</div>
									</section>
								))}
							</div>
						),
					},
					{
						id: "adotar",
						title: "Reutilizar com a marca",
						content: (
							<p>
								Importe o tema opcional e ative no documento ou no contêiner que
								recebe a interface. Consulte{" "}
								<Link to="/foundations">fundamentos e tokens</Link> para
								limites, foco, contraste e adoção gradual.
							</p>
						),
					},
				]}
			/>
		);
	const Demo = Demos[entry.name as keyof typeof Demos];
	return (
		<ComponentDocPage
			{...entry}
			demo={
				<>
					<Demo />
					<pre>
						<code>{entry.code}</code>
					</pre>
				</>
			}
			related={
				<p>
					<Link to="/components">Catálogo completo</Link>
					{" · "}
					<Link to="/foundations">Fundamentos e adoção do tema</Link>
					{" · "}
					<Link to="/product/journey">Jornada do contato</Link>
				</p>
			}
		/>
	);
}
