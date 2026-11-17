import { logo } from "@chama/assets";
import { appPathname } from "@chama/config/navigation";
import {
	ClockCounterClockwiseIcon,
	PaperPlaneTiltIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { RequesterSearchSchema } from "../../features/requests/index";

function Header({ store }: { store: string }) {
	const path = useRouterState({
		select: (state) => appPathname(state.location.pathname),
	});
	return (
		<header className="bg-(--store-shell)">
			<div
				className={
					"mx-auto flex max-w-[1264px] flex-wrap items-center gap-x-7 px-5 pt-3 min-[700px]:min-h-[76px] min-[700px]:flex-nowrap min-[700px]:px-8 min-[700px]:pt-0"
				}
			>
				<Link
					className={"flex min-h-12 shrink-0 items-center"}
					to="/"
					search={(previous) => RequesterSearchSchema.parse(previous)}
					aria-label="Chama — início"
				>
					<img
						className={"h-auto w-[132px] min-[700px]:w-36"}
						src={logo}
						width="144"
						height="43"
						alt="Chama"
					/>
				</Link>
				<nav
					className={
						"order-3 flex min-h-14 w-full gap-7 min-[700px]:order-none min-[700px]:min-h-[76px] min-[700px]:w-auto"
					}
					aria-label="Navegação da loja"
				>
					<Link
						className={
							"flex min-h-12 items-center gap-2 border-b-2 border-transparent text-sm text-muted-foreground hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:text-foreground"
						}
						to="/"
						search={(previous) => RequesterSearchSchema.parse(previous)}
						aria-current={path === "/" ? "page" : undefined}
					>
						<PaperPlaneTiltIcon size={18} aria-hidden="true" />
						Pedir retorno
					</Link>
					<Link
						className={
							"flex min-h-12 items-center gap-2 border-b-2 border-transparent text-sm text-muted-foreground hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:text-foreground"
						}
						to="/contatos"
						search={(previous) => RequesterSearchSchema.parse(previous)}
						aria-current={path === "/contatos" ? "page" : undefined}
					>
						<ClockCounterClockwiseIcon size={18} aria-hidden="true" />
						Meus contatos
					</Link>
				</nav>
				<div className={"ml-auto flex items-center gap-3"}>
					<span
						className={
							"grid size-10 place-items-center rounded-xl bg-[#173b38] text-[#a7c4b5]"
						}
						aria-hidden="true"
					>
						<StorefrontIcon size={19} />
					</span>
					<div
						className={
							"hidden text-xs text-muted-foreground min-[1000px]:block"
						}
					>
						Solicitante
						<strong className={"block font-semibold text-foreground"}>
							{store}
						</strong>
					</div>
				</div>
			</div>
		</header>
	);
}
export { Header };
