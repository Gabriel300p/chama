import type {
	ColumnDef,
	OnChangeFn,
	SortingState,
	VisibilityState,
} from "@tanstack/react-table";
import type { ReactNode } from "react";

interface DataTableProps<T> {
	density?: "comfortable" | "compact";
	visibility?: VisibilityState;
	columns: ColumnDef<T>[];
	data: T[];
	sorting: SortingState;
	onSortingChange: OnChangeFn<SortingState>;
	getRowId: (item: T, index: number) => string;
	caption: string;
	renderMobile: (item: T) => ReactNode;
	columnVisibility?: VisibilityState;
	onColumnVisibilityChange?: OnChangeFn<VisibilityState>;
}
export type { DataTableProps };
