import { ToastProvider } from "@chama/ui/composites";
import { ToastControls } from "./ToastControls";

function ToastDemo() {
	return (
		<ToastProvider>
			<ToastControls />
		</ToastProvider>
	);
}
export { ToastDemo };
