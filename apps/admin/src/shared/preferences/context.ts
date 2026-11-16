import { createContext, useContext } from "react";
import type { TablePreferences } from "./schema";

const TablePreferencesContext = createContext<{
	preferences: TablePreferences;
	save: (value: TablePreferences) => void;
} | null>(null);
function useTablePreferences() {
	const context = useContext(TablePreferencesContext);
	if (!context) throw new Error("TablePreferencesProvider ausente");
	return context;
}
export { TablePreferencesContext, useTablePreferences };
