import emptyArt from "@chama/assets/courier/empty-3d.webp";
import { motion } from "framer-motion";
import { type Ref, useEffect, useRef, useState } from "react";

export function EmptyState({
	reduced,
	hasPending,
	headingRef,
}: {
	reduced: boolean;
	hasPending: boolean;
	headingRef?: Ref<HTMLHeadingElement>;
}) {
	const image = useRef<HTMLImageElement>(null);
	const [ready, setReady] = useState(false);
	const [failed, setFailed] = useState(false);
	useEffect(() => {
		const node = image.current;
		if (!node) return;
		let alive = true;
		const finish = async () => {
			try {
				await node.decode();
			} catch {
				/* Render text even if decoding is unavailable. */
			}
			if (alive) setReady(true);
		};
		const fail = () => {
			if (alive) {
				setFailed(true);
				setReady(true);
			}
		};
		node.addEventListener("load", finish);
		node.addEventListener("error", fail);
		if (node.complete) {
			if (node.naturalWidth) void finish();
			else fail();
		}
		return () => {
			alive = false;
			node.removeEventListener("load", finish);
			node.removeEventListener("error", fail);
		};
	}, []);
	return (
		<motion.section
			className={
				"empty-card text-center px-4 pb-6.75 min-h-73 [&_img]:w-47.5 [&_img]:h-43.75 [&_img]:object-contain [&_img]:block [&_h1]:text-size-3xl [&_h1]:tracking-[-1px] [&_h1]:leading-[1.1] [&_p]:text-size-xs [&_p]:text-(--muted) [&_p]:leading-[1.6] [&_p]:mt-2.25 pt-4 [&_img]:m-auto"
			}
			aria-busy={!ready}
			exit={{ opacity: 0, y: reduced ? 0 : -6 }}
			transition={{ duration: reduced ? 0 : 0.16 }}
		>
			{!ready && (
				<output
					className={
						"sr-only absolute w-0.25 h-0.25 overflow-hidden whitespace-nowrap"
					}
				>
					Preparando seus contatos…
				</output>
			)}
			<motion.div
				initial={{ opacity: 0, y: reduced ? 0 : 12 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: reduced ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
			>
				<img
					ref={image}
					src={emptyArt}
					alt=""
					width={240}
					height={240}
					decoding="async"
					loading="eager"
					hidden={failed}
					style={{
						opacity: ready ? 1 : 0,
						transition: reduced ? "none" : "opacity .2s ease",
					}}
				/>
				<h1
					className="max-760:text-size-2xl themed:font-brand-heading themed:font-display"
					id="empty-heading"
					ref={headingRef}
					tabIndex={-1}
				>
					{hasPending ? "Escolha uma conversa." : "Por aqui, tudo em dia."}
				</h1>
				<p>
					{hasPending ? (
						<>
							Selecione um contato na lista
							<br />
							para ver os detalhes.
						</>
					) : (
						<>
							Nenhum contato pendente.
							<br />
							Se uma loja chamar, você vê por aqui.
						</>
					)}
				</p>
			</motion.div>
		</motion.section>
	);
}
