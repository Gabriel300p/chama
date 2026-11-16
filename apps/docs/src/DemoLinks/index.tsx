import { demoOrigin, ProductApps } from "../content/presentation";

function DemoLinks() {
	return (
		<div className="demo-links">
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
