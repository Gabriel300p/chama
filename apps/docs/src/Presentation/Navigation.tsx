import { Link } from "@tanstack/react-router";
import { PresentationSteps } from "../content/presentation";

function PresentationNavigation({ position }: { position: number }) {
	return (
		<nav className="presentation-chapters" aria-label="Etapas da apresentação">
			<ol>
				{PresentationSteps.map((step, index) => (
					<li key={step.slug}>
						<Link
							className="transition-colors duration-160 ease-action motion-reduce:transition-none"
							to={`/apresentacao/${step.slug}`}
							aria-current={index === position ? "page" : undefined}
						>
							<span className="presentation-step-number">0{index + 1}</span>
							<span>{step.label}</span>
						</Link>
					</li>
				))}
			</ol>
		</nav>
	);
}
export { PresentationNavigation };
