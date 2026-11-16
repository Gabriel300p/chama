import { logo } from "@chama/assets";
import { appPathname } from "@chama/config/navigation";
import {
	ClockCounterClockwiseIcon,
	PaperPlaneTiltIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { RequesterSearchSchema } from "../../../features/requests";
import { LayoutStyles } from "../styles";

function Header({ store }: { store: string }) {
	const path = useRouterState({
		select: (state) => appPathname(state.location.pathname),
	});
	return (
		<header className={LayoutStyles.header}>
			<div className={LayoutStyles.inner}>
				<Link
					className={LayoutStyles.brand}
					to="/"
					search={(previous) => RequesterSearchSchema.parse(previous)}
					aria-label="Chama — início"
				>
					<img
						className={LayoutStyles.logo}
						src={logo}
						width="144"
						height="43"
						alt="Chama"
					/>
				</Link>
				<nav className={LayoutStyles.nav} aria-label="Navegação da loja">
					<Link
						className={LayoutStyles.link}
						to="/"
						search={(previous) => RequesterSearchSchema.parse(previous)}
						aria-current={path === "/" ? "page" : undefined}
					>
						<PaperPlaneTiltIcon size={18} aria-hidden="true" />
						Pedir retorno
					</Link>
					<Link
						className={LayoutStyles.link}
						to="/contatos"
						search={(previous) => RequesterSearchSchema.parse(previous)}
						aria-current={path === "/contatos" ? "page" : undefined}
					>
						<ClockCounterClockwiseIcon size={18} aria-hidden="true" />
						Meus contatos
					</Link>
				</nav>
				<div className={LayoutStyles.account}>
					<span className={LayoutStyles.avatar} aria-hidden="true">
						<StorefrontIcon size={19} />
					</span>
					<div className={LayoutStyles.accountText}>
						Solicitante<strong className={LayoutStyles.store}>{store}</strong>
					</div>
				</div>
			</div>
		</header>
	);
}
export { Header };
