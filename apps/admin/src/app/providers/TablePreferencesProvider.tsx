import { type ReactNode, useState } from "react";
import { TablePreferencesContext } from "../../shared/preferences/context";
import {
	DEFAULT_TABLE_PREFERENCES,
	type TablePreferences,
} from "../../shared/preferences/schema";
import {
	readTablePreferences,
	writeTablePreferences,
} from "../../shared/preferences/storage";

function TablePreferencesProvider({ children }: { children: ReactNode }) {
	const [preferences, setPreferences] = useState(() => {
		try {
			return readTablePreferences(localStorage);
		} catch {
			return DEFAULT_TABLE_PREFERENCES;
		}
	});
	const save = (value: TablePreferences) => {
		const saved = writeTablePreferences(localStorage, value);
		setPreferences(saved);
	};
	return (
		<TablePreferencesContext.Provider value={{ preferences, save }}>
			{children}
		</TablePreferencesContext.Provider>
	);
}
export { TablePreferencesProvider };
