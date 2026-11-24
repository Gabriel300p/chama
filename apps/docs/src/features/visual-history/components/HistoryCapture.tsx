import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
	DialogTrigger,
} from "@chama/ui/dialog";
import { MagnifyingGlassPlusIcon, XIcon } from "@phosphor-icons/react";
import { useId } from "react";

export function HistoryCapture({
	image,
	alt,
	title,
}: {
	image: string;
	alt: string;
	title: string;
}) {
	const id = useId();
	return (
		<Dialog>
			<DialogTrigger asChild>
				<button
					type="button"
					aria-label={`Ampliar: ${title}`}
					className="block w-full overflow-hidden rounded-xl bg-secondary text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
				>
					<img
						src={image}
						alt={alt}
						loading="lazy"
						className="aspect-[8/5] w-full object-contain"
					/>
					<span className="flex min-h-11 items-center justify-between gap-3 px-4 py-2 text-xs font-semibold text-muted-foreground">
						Ampliar captura{" "}
						<MagnifyingGlassPlusIcon size={18} aria-hidden="true" />
					</span>
				</button>
			</DialogTrigger>
			<DialogContent
				aria-describedby={id}
				showCloseButton={false}
				className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-6xl"
			>
				<DialogTitle className="pr-12 leading-snug">{title}</DialogTitle>
				<DialogDescription id={id}>
					{alt} Registro com dados fictícios.
				</DialogDescription>
				<DialogClose asChild>
					<button
						type="button"
						aria-label="Fechar captura"
						className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-lg hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					>
						<XIcon size={20} aria-hidden="true" />
					</button>
				</DialogClose>
				<img
					src={image}
					alt={alt}
					className="max-h-[70dvh] w-full object-contain"
				/>
				<a
					href={image}
					target="_blank"
					rel="noreferrer"
					className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
				>
					Abrir imagem original em nova aba ↗
				</a>
			</DialogContent>
		</Dialog>
	);
}
