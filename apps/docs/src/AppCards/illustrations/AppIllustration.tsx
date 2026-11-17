import { useState } from "react";
import { useMotionPreference } from "../../BrandMotion/useMotionPreference";
import { type IllustrationKey, illustrations } from "./layers";
import { SceneLayers } from "./SceneLayers";
import { ScrollScene } from "./ScrollScene";

export function AppIllustration({ app }: { app: IllustrationKey }) {
	const reduced = useMotionPreference();
	const [failed, setFailed] = useState(false);
	if (failed)
		return (
			<img
				className="h-full min-h-0 w-full object-contain"
				src={illustrations[app].original}
				width="1254"
				height="1254"
				alt=""
				decoding="async"
				data-static-scene={app}
			/>
		);
	if (reduced)
		return (
			<SceneLayers app={app} staticScene onError={() => setFailed(true)} />
		);
	return <ScrollScene app={app} onError={() => setFailed(true)} />;
}
