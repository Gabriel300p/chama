import { demoOrigin, ProductApps } from "../content/product-apps";

function DemoLinks() {
	return (
		<div
			className={
				"demo-links grid grid-cols-3 gap-4 my-6 [&_>_a]:min-h-21 [&_>_a]:flex [&_>_a]:gap-3 [&_>_a]:justify-between [&_>_a]:items-center [&_>_a]:bg-(--card) [&_>_a]:py-4.5 [&_>_a]:px-5 [&_>_a]:rounded-lg [&_>_a]:no-underline [&_>_a]:text-(--foreground) [&_>_a:hover]:bg-(--secondary) [&_strong]:block [&_strong]:text-size-sm [&_small]:block [&_small]:mt-1.5 [&_small]:text-(--muted-foreground) [&_small]:text-size-xs [&_small]:leading-[1.6] [&_>_a_>_span[aria-hidden]]:text-(--docs-link) max-900:grid-cols-1 max-900:gap-3 max-900:[&_>_a]:min-h-18"
			}
		>
			{ProductApps.map((app) => (
				<a
					key={app.key}
					href={demoOrigin(app)}
					target="_blank"
					rel="noreferrer"
				>
					<span>
						<strong>Abrir {app.name}</strong>
						<small>{app.role}</small>
					</span>
					<span aria-hidden="true">↗</span>
					<span className="sr-only"> (nova aba)</span>
				</a>
			))}
		</div>
	);
}
export { DemoLinks };
