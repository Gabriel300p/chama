import type { RefObject } from "react";
import type { SearchTarget } from "./types";
export interface SearchPanelProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSelect: (target: SearchTarget) => void;
	trigger: RefObject<HTMLButtonElement | null>;
}
