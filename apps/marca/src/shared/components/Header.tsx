import { brandAsset } from "../../assets";

export function Header() {
	return (
		<header
			className={
				'nav w-[min(1440px,_100%)] m-auto py-0 px-14 min-h-22 flex items-center gap-8.75 bg-(--paper) relative z-10 [&_nav]:flex [&_nav]:items-center [&_nav]:gap-6.25 [&_nav_a]:text-size-caption [&_nav_a]:no-underline [&_nav_a]:flex [&_nav_a]:items-center [&_nav_a]:min-h-11 [&_nav_a:hover]:text-(--orange) max-1050:px-8 max-1050:gap-5.5 max-1050:[&_nav]:ml-auto max-1050:[&_nav]:gap-5 max-750:[&_nav_a[href="#projeto"]]:hidden max-750:[&_nav_a[href="#marca"]]:hidden max-650:px-5 max-650:min-h-18 max-650:[&_nav]:gap-4.5 max-650:[&_nav_a]:text-size-2xs max-650:[&_nav_a[href="#aplicacoes"]]:hidden max-360:[&_nav]:gap-3'
			}
		>
			<a
				className={"nav-brand w-31 shrink-0 max-650:w-26.25"}
				href="#inicio"
				aria-label="Chama, início"
			>
				<img
					src={brandAsset("kit/logos/svg/chama-horizontal-branco.svg")}
					width="124"
					height="37"
					alt="chama"
				/>
			</a>
			<span
				className={
					"nav-caption text-size-2xs tracking-[0.04em] text-(--muted) mr-auto max-1050:hidden"
				}
			>
				Identidade visual · 2026
			</span>
			<nav aria-label="Navegação principal">
				<a href="#projeto">O projeto</a>
				<a href="#marca">A marca</a>
				<a href="#aplicacoes">Aplicações</a>
				<a href="#guia-escuro">Guia</a>
				<a
					className={
						"nav-download border-l [border-left-style:solid] border-l-(--line) pl-6.25 gap-5 [&_span]:text-size-[22px] [&_span]:text-(--orange) max-650:border-0 max-650:p-0 max-650:gap-2.5"
					}
					href="#kit"
				>
					Baixar kit <span aria-hidden="true">↘</span>
				</a>
			</nav>
		</header>
	);
}
