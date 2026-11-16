import {
	ClockCounterClockwiseIcon,
	PaperPlaneTiltIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";
import { Link, useRouterState } from "@tanstack/react-router";
import Logo from "../../../../brand/final/logos/svg/chama-horizontal-reverso.svg";

function Header({ store }: { store: string }) {
	const path = useRouterState({ select: (s) => s.location.pathname });
	return (
		<header className="store-header">
			<div className="store-header-inner">
				<Link
					className="store-brand"
					to="/"
					search={(prev: Record<string, unknown>) => ({ ...prev })}
					aria-label="Chama — início"
				>
					<img src={Logo} width="144" height="43" alt="Chama" />
				</Link>
				<nav aria-label="Navegação da loja">
					<Link
						to="/"
						search={(prev: Record<string, unknown>) => ({ ...prev })}
						aria-current={path === "/" ? "page" : undefined}
					>
						<PaperPlaneTiltIcon size={18} aria-hidden="true" />
						Pedir retorno
					</Link>
					<Link
						to="/contatos"
						search={(prev: Record<string, unknown>) => ({ ...prev })}
						aria-current={path === "/contatos" ? "page" : undefined}
					>
						<ClockCounterClockwiseIcon size={18} aria-hidden="true" />
						Meus contatos
					</Link>
				</nav>
				<div className="store-account">
					<span className="store-avatar" aria-hidden="true">
						<StorefrontIcon size={19} />
					</span>
					<div>
						<span>Solicitante</span>
						<strong>{store}</strong>
					</div>
				</div>
			</div>
		</header>
	);
}
export { Header };
