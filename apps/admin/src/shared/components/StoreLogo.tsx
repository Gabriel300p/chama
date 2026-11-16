import holy from "@chama/assets/stores/holy-burger.svg";
import osnir from "@chama/assets/stores/osnir.png";
import zdeli from "@chama/assets/stores/zdeli.jpg";
import { cn } from "@chama/ui";

const stores: Record<string, { src: string; background: string }> = {
	esquina: { src: zdeli, background: "bg-white" },
	central: { src: holy, background: "bg-[#edddb9]" },
	jardim: { src: osnir, background: "bg-[#ad242a]" },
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
