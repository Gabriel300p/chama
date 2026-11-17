import { cn } from "@chama/ui/utils";

export function ShowcaseCapture({
	src,
	alt,
	caption,
	width,
	height,
}: {
	src: string;
	alt: string;
	caption: string;
	width: number;
	height: number;
}) {
	return (
		<figure>
			<a
				href={src}
				target="_blank"
				rel="noreferrer"
				aria-label={`Ampliar captura: ${caption} (abre em nova aba)`}
			>
				<img
					src={src}
					alt={alt}
					width={width}
					height={height}
					loading="lazy"
					className={cn(
						"block h-auto w-full rounded-xl border border-border",
						width < 768 && "mx-auto max-w-80",
					)}
				/>
			</a>
			<figcaption>{caption}</figcaption>
		</figure>
	);
}
