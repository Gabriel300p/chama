import horizontalLight from "@chama/assets/logos/chama-horizontal-colorido.svg";
import horizontalDark from "@chama/assets/logos/chama-horizontal-reverso.svg";
import symbolLight from "@chama/assets/logos/chama-simbolo-colorido.svg";
import symbolDark from "@chama/assets/logos/chama-simbolo-colorido.svg";

type BrandProps = {
	href?: string;
	compact?: boolean;
	linked?: boolean;
	variant?: "legacy" | "approved";
};
function Brand({
	compact = false,
	href = "/",
	linked = true,
	variant = "legacy",
}: BrandProps) {
	const Element = linked ? "a" : "span";
	const linkProps = linked ? { href, "aria-label": "Chama — início" } : {};
	if (variant === "approved") {
		return (
			<Element
				className="brand-approved"
				data-compact={compact}
				{...linkProps}
				translate="no"
			>
				<img
					className="brand-on-light"
					src={compact ? symbolLight : horizontalLight}
					alt="chama"
					width={compact ? 32 : 132}
					height={compact ? 32 : 40}
				/>
				<img
					className="brand-on-dark"
					src={compact ? symbolDark : horizontalDark}
					alt="chama"
					width={compact ? 32 : 132}
					height={compact ? 32 : 40}
				/>
			</Element>
		);
	}
	return (
		<Element className="brand" {...linkProps} translate="no">
			{compact ? "c" : "chama"}
			<span aria-hidden="true">.</span>
		</Element>
	);
}
export { Brand };
export type { BrandProps };
