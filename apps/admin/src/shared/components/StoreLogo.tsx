import holy from "@chama/assets/stores/holy-burger.svg";
import osnir from "@chama/assets/stores/osnir-40.webp";
import osnir2x from "@chama/assets/stores/osnir-80.webp";
import zdeli from "@chama/assets/stores/zdeli-40.webp";
import zdeli2x from "@chama/assets/stores/zdeli-80.webp";
import { cn } from "@chama/ui/cn";

const stores: Record<
	string,
	{ src: string; srcSet?: string; background: string }
> = {
	esquina: {
		src: zdeli,
		srcSet: `${zdeli} 1x, ${zdeli2x} 2x`,
		background: "bg-white",
	},
	central: { src: holy, background: "bg-[#edddb9]" },
	jardim: {
		src: osnir,
		srcSet: `${osnir} 1x, ${osnir2x} 2x`,
		background: "bg-[#ad242a]",
	},
};

function StoreLogo({ id, name }: { id: string; name: string }) {
	const logo = stores[id];
	return (
		<span
			aria-hidden="true"
			className={cn(
				"flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/50 text-sm font-semibold",
				logo?.background ?? "bg-secondary",
			)}
		>
			{logo ? (
				<img
					src={logo.src}
					srcSet={logo.srcSet}
					decoding="async"
					alt=""
					width={40}
					height={40}
					className="size-full object-contain p-1"
				/>
			) : (
				name.slice(0, 1)
			)}
		</span>
	);
}
export { StoreLogo };
