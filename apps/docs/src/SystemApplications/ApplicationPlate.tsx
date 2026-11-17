import { cn } from "@chama/ui/utils";
import { ArrowUpRight } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import type { SystemApplications } from "./content";

export function ApplicationPlate({
	application,
}: {
	application: (typeof SystemApplications)[number];
}) {
	const mobile = application.width < 768;
	return (
		<div>
			<figure
				className={cn(
					"overflow-hidden rounded-2xl border border-border bg-identity-navy sm:rounded-3xl",
					mobile && "grid items-center gap-8 p-6 sm:grid-cols-2 sm:p-10",
				)}
			>
				{mobile && (
					<div className="text-identity-cream">
						<p className="text-xs uppercase tracking-widest">
							No ritmo de quem entrega
						</p>
						<p className="my-8 font-display text-4xl leading-tight sm:text-5xl">
							Uma conversa.
							<br />O contexto
							<br />
							por perto.
						</p>
						<p className="max-w-xs text-sm leading-relaxed">
							O mesmo sistema se adapta à leitura e à ação no celular.
						</p>
					</div>
				)}
				<a
					href={application.src}
					target="_blank"
					rel="noreferrer"
					className="block"
					aria-label={`Ampliar captura da ${application.app === "Admin" ? "operação" : application.app} (abre em nova aba)`}
				>
					<img
						src={application.src}
						alt={application.alt}
						width={application.width}
						height={application.height}
						loading="lazy"
						className={cn(
							"block h-auto w-full",
							mobile && "mx-auto max-w-72 rounded-2xl",
						)}
					/>
				</a>
				<figcaption
					className={cn(
						"border-t border-white/15 px-5 py-4 text-xs leading-relaxed text-identity-cream",
						mobile && "sm:col-span-2",
					)}
				>
					{application.app} · Captura de demonstração. O tema da captura
					pertence ao app.
				</figcaption>
			</figure>
			<dl className="mt-6 grid gap-5 sm:grid-cols-3 sm:gap-8">
				{application.observations.map(([label, description], index) => (
					<div key={label} className="border-t border-border pt-4">
						<dt className="flex items-center gap-3 text-sm font-semibold">
							<span className="font-mono text-xs text-brand-link">
								0{index + 1}
							</span>
							{label}
						</dt>
						<dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
							{description}
						</dd>
					</div>
				))}
			</dl>
			<Link
				to={application.href}
				className="mt-4 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-brand-link underline underline-offset-4"
			>
				Explorar a experiência da{" "}
				{application.app === "Admin" ? "operação" : application.app}
				<ArrowUpRight aria-hidden="true" />
			</Link>
		</div>
	);
}
