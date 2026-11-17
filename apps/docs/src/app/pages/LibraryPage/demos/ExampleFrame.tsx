import { useEffect, useRef, useSyncExternalStore } from "react";
import { getTheme, subscribeTheme } from "../../../../theme";

export function ExampleFrame({ path, title }: { path: string; title: string }) {
	const frame = useRef<HTMLIFrameElement>(null);
	const theme = useSyncExternalStore(subscribeTheme, getTheme);
	function apply() {
		const root = frame.current?.contentDocument?.documentElement;
		if (root) {
			root.dataset.docsTheme = theme;
			root.dataset.chamaTheme = theme;
		}
	}
	useEffect(() => {
		const root = frame.current?.contentDocument?.documentElement;
		if (root) {
			root.dataset.docsTheme = theme;
			root.dataset.chamaTheme = theme;
		}
	}, [theme]);
	return (
		<iframe
			className="docs-example-frame"
			ref={frame}
			onLoad={apply}
			src={`${import.meta.env.BASE_URL}examples/${path}`}
			title={title}
		/>
	);
}
