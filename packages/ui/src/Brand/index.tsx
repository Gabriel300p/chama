import horizontalLight from "../../../../brand/final/logos/svg/chama-horizontal-colorido.svg";
import horizontalDark from "../../../../brand/final/logos/svg/chama-horizontal-reverso.svg";
import symbolLight from "../../../../brand/final/logos/svg/chama-simbolo-colorido.svg";
import symbolDark from "../../../../brand/final/logos/svg/chama-simbolo-colorido.svg";

type BrandProps = { compact?: boolean; variant?: "legacy" | "approved" };
function Brand({ compact = false, variant = "legacy" }: BrandProps) {
	if (variant === "approved") {
		return (
			<a
				className="brand-approved"
				data-compact={compact}
				href="/"
				aria-label="Chama — início"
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
			</a>
		);
	}
	return (
		<a className="brand" href="/" aria-label="Chama — início" translate="no">
			{compact ? "c" : "chama"}
			<span aria-hidden="true">.</span>
		</a>
	);
}
export { Brand };
export type { BrandProps };
