import { useState } from "react";
/** A route change derives the new branch; manual expansion belongs to the current reading location. */
export function useNavExpansion(path: string, initiallyOpen: boolean) {
	const [choice, setChoice] = useState({ path, open: initiallyOpen });
	const open = choice.path === path ? choice.open : initiallyOpen;
	return [open, () => setChoice({ path, open: !open })] as const;
}
