import { Brand } from "@chama/ui";
import { Link, useRouterState } from "@tanstack/react-router";

function Header({ store }: { store: string }) {
	const path = useRouterState({ select: (s) => s.location.pathname });
	return (
		<header className="store-header">
			<div className="store-header-inner">
				<Brand />
				<nav aria-label="Navegação da loja">
					<Link
						to="/"
						search={(prev: Record<string, unknown>) => ({ ...prev })}
						aria-current={path === "/" ? "page" : undefined}
					>
						Pedir retorno
					</Link>
					<Link
						to="/contatos"
						search={(prev: Record<string, unknown>) => ({ ...prev })}
						aria-current={path === "/contatos" ? "page" : undefined}
					>
						Meus contatos
					</Link>
				</nav>
				<span className="store-account">{store}</span>
			</div>
		</header>
	);
}
export { Header };
