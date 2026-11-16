import { createContext, useContext } from "react";
import type { ToastContextValue } from "./types";

const ToastContext = createContext<ToastContextValue | null>(null);
function useToast() {
	const value = useContext(ToastContext);
	if (!value) throw new Error("useToast precisa de ToastProvider");
	return value;
}
export { ToastContext, useToast };
