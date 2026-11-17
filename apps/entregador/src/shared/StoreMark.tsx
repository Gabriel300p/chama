import type { CSSProperties } from "react";
import holy from "../assets/store-brands/holy-burger.svg";
import osnir from "../assets/store-brands/osnir.png";
import zdeli from "../assets/store-brands/zdeli.jpg";

const marks: Record<string, { background: string; logo: string }> = {
	esquina: {
		background: "#ffffff",
		logo: zdeli,
	},
	central: {
		background: "#edddb9",
		logo: holy,
	},
	jardim: {
		background: "#ad242a",
		logo: osnir,
	},
};
export function StoreMark({
	storeId,
	store,
}: {
	storeId: string;
	store: string;
}) {
	const mark = marks[storeId];
	return (
		<span
			className="store-logo"
			aria-hidden="true"
			style={
				{
					"--store-bg": mark?.background,
				} as CSSProperties
			}
		>
			{mark ? (
				<img
					className="store-brand-image"
					src={mark.logo}
					alt=""
					width={36}
					height={36}
				/>
			) : (
				store[0]
			)}
		</span>
	);
}
