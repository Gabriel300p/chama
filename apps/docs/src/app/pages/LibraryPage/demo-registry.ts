import { type ComponentType, lazy } from "react";
import type { LibraryComponentId } from "../../navigation/component-registry";

const demos = {
	"data-table": lazy(() =>
		import("./demos/DataTableDemo").then(({ DataTableDemo }) => ({
			default: DataTableDemo,
		})),
	),
	"data-pagination": lazy(() =>
		import("./demos/DataPaginationDemo").then(({ DataPaginationDemo }) => ({
			default: DataPaginationDemo,
		})),
	),
	"text-filter": lazy(() =>
		import("./demos/TextFilterDemo").then(({ TextFilterDemo }) => ({
			default: TextFilterDemo,
		})),
	),
	"select-filter": lazy(() =>
		import("./demos/SelectFilterDemo").then(({ SelectFilterDemo }) => ({
			default: SelectFilterDemo,
		})),
	),
	"filter-toolbar": lazy(() =>
		import("./demos/FilterToolbarDemo").then(({ FilterToolbarDemo }) => ({
			default: FilterToolbarDemo,
		})),
	),
	"column-visibility": lazy(() =>
		import("./demos/ColumnsDemo").then(({ ColumnsDemo }) => ({
			default: ColumnsDemo,
		})),
	),
	"export-csv": lazy(() =>
		import("./demos/ExportDemo").then(({ ExportDemo }) => ({
			default: ExportDemo,
		})),
	),
	toast: lazy(() =>
		import("./demos/ToastDemo").then(({ ToastDemo }) => ({
			default: ToastDemo,
		})),
	),
	"service-notice": lazy(() =>
		import("./demos/ServiceNoticeDemo").then(({ ServiceNoticeDemo }) => ({
			default: ServiceNoticeDemo,
		})),
	),
	select: lazy(() =>
		import("./demos/SelectDemo").then(({ SelectDemo }) => ({
			default: SelectDemo,
		})),
	),
	textarea: lazy(() =>
		import("./demos/TextareaDemo").then(({ TextareaDemo }) => ({
			default: TextareaDemo,
		})),
	),
	field: lazy(() =>
		import("./demos/FieldDemo").then(({ FieldDemo }) => ({
			default: FieldDemo,
		})),
	),
	brand: lazy(() =>
		import("./demos/BrandDemo").then(({ BrandDemo }) => ({
			default: BrandDemo,
		})),
	),
	"contact-detail": lazy(() =>
		import("./demos/ContactDemo").then(({ ContactDemo }) => ({
			default: ContactDemo,
		})),
	),
	"dashboard-shell": lazy(() =>
		import("./demos/DashboardDemo").then(({ DashboardDemo }) => ({
			default: DashboardDemo,
		})),
	),
	"app-home-header": lazy(() =>
		import("./demos/HeaderDemo").then(({ HeaderDemo }) => ({
			default: HeaderDemo,
		})),
	),
	"metric-card": lazy(() =>
		import("./demos/MetricDemo").then(({ MetricDemo }) => ({
			default: MetricDemo,
		})),
	),
	modal: lazy(() =>
		import("./demos/ModalDemo").then(({ ModalDemo }) => ({
			default: ModalDemo,
		})),
	),
	pagination: lazy(() =>
		import("./demos/PaginationDemo").then(({ PaginationDemo }) => ({
			default: PaginationDemo,
		})),
	),
	"state-transition": lazy(() =>
		import("./demos/TransitionDemo").then(({ TransitionDemo }) => ({
			default: TransitionDemo,
		})),
	),
} satisfies Record<LibraryComponentId, ComponentType>;
export const DemoComponents: ReadonlyMap<string, ComponentType> = new Map(
	Object.entries(demos),
);
