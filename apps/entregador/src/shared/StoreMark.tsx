import holy from "@chama/assets/courier/store-brands/holy-burger.svg";
import osnir from "@chama/assets/courier/store-brands/osnir.png";
import zdeli from "@chama/assets/courier/store-brands/zdeli.jpg";
import type { CSSProperties } from "react";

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
			className={
				"store-logo relative overflow-hidden w-11.5 h-11.5 shrink-0 rounded-[15px] grid place-items-center bg-[var(--store-bg,_#d9d6b8)] text-[var(--store-ink,_#19392c)] font-[family-name:Bricolage,_sans-serif] text-size-[25px] font-[650] tracking-[-2px] shadow-[inset_0_0_0_1px_#ffffff20] [&_svg]:w-7 [&_svg]:h-7 [&_svg]:stroke-[1.6] [&_.store-brand-mark]:block [&_.store-brand-mark]:m-0 [&_.store-brand-mark]:text-inherit [&_.store-brand-mark]:w-7 [&_.store-brand-mark]:h-7 [&_.store-brand-mark]:bg-current [&_.store-brand-image]:absolute [&_.store-brand-image]:inset-1.25 [&_.store-brand-image]:w-[calc(100%_-_10px)] [&_.store-brand-image]:h-[calc(100%_-_10px)] [&_.store-brand-image]:max-w-full [&_.store-brand-image]:object-contain [&_.store-brand-image]:block max-374:w-10 max-374:h-10 max-374:rounded-[13px]"
			}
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
