import { Link } from "@tanstack/react-router";
import { MotionPreview } from "./MotionPreview";
import type { LogoVariant } from "./types";

const variants: LogoVariant[] = ["intro", "loading", "outro", "social"];
export function BrandMotion() {
	return (
		<article className="mx-auto max-w-280 pb-10">
			<header className="max-w-3xl pt-4 pb-10 sm:pb-14">
				<p className="text-xs font-semibold text-editorial">
					Marca / Movimento
				</p>
				<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display text-editorial-foreground mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
					A marca também se move.
				</h1>
				<p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
					Um começo, um instante, uma despedida. Quatro maneiras de dar vida à
					mesma assinatura, com o calor e a calma do Chama.
				</p>
				<p className="mt-4 text-sm text-muted-foreground">
					Sem áudio. Com movimento reduzido, as prévias ficam em repouso até
					você reproduzir.
				</p>
			</header>
			<div className="grid gap-6 xl:grid-cols-2">
				{variants.map((variant, index) => (
					<MotionPreview
						key={variant}
						variant={variant}
						number={`0${index + 1}`}
					/>
				))}
			</div>
			<section
				className="mt-12 grid gap-6 border-t border-border pt-8 sm:grid-cols-2"
				aria-labelledby="motion-in-use"
			>
				<div>
					<h2
						id="motion-in-use"
						className="themed:font-brand-heading themed:font-display font-display text-2xl font-medium"
					>
						O mesmo cuidado, em uso.
					</h2>
					<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
						Na abertura da Central, a assinatura aparece uma vez por sessão. Na
						home, as peças das ilustrações acompanham a rolagem e voltam quando
						você sobe.
					</p>
					<Link
						className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
						to="/"
					>
						Ver o movimento na home →
					</Link>
				</div>
				<div>
					<h2 className="themed:font-brand-heading themed:font-display font-display text-2xl font-medium">
						O desenho permanece.
					</h2>
					<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
						As animações preservam os vetores, as cores e o respiro da
						assinatura aprovada. Escolha a versão pelo contexto e deixe o
						conteúdo respirar.
					</p>
					<Link
						className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
						to="/brand/identidade"
						hash="logotipo"
					>
						Consultar logo e proteção →
					</Link>
				</div>
			</section>
		</article>
	);
}
