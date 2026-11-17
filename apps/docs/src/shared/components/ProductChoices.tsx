import { ProductChoices as Choices } from "../content/product-choices";
export function ProductChoices() {
	return (
		<div className="@container">
			<div className="grid gap-6 @2xl:grid-cols-3">
				{Choices.map((choice, index) => (
					<article
						key={choice.title}
						className="rounded-xl bg-editorial-soft p-5 sm:p-6"
					>
						<span className="text-xs font-medium text-editorial">
							0{index + 1}
						</span>
						<h3 className="themed:font-brand-heading themed:font-display mt-4 font-display text-xl font-medium">
							{choice.title}
						</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							{choice.text}
						</p>
						<p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-editorial">
							{choice.consequence}
						</p>
					</article>
				))}
			</div>
		</div>
	);
}
