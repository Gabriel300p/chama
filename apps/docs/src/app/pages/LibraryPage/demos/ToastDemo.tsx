import { ToastProvider } from "@chama/ui/toast";
import { ToastControls } from "./ToastControls";

function ToastDemo() {
	return (
		<ToastProvider>
			<ToastControls />
		</ToastProvider>
	);
}
export { ToastDemo };
