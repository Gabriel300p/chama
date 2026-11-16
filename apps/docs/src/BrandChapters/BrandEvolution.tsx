import choice from "@chama/assets/brand/evolution/01-escolha.png";
import beforeWhite from "@chama/assets/brand/evolution/02-antes-branco.svg";
import before from "@chama/assets/brand/evolution/02-antes-colorido.svg";
import applications from "@chama/assets/brand/evolution/03-aplicacoes.jpg";
import motion from "@chama/assets/brand/evolution/04-movimento.png";
import currentWhite from "@chama/assets/logos/chama-horizontal-branco.svg";
import current from "@chama/assets/logos/chama-horizontal-colorido.svg";
import { Link } from "@tanstack/react-router";
import { BrandLayout } from "./BrandLayout";
import { BrandSection } from "./BrandSection";
export function BrandEvolution() {
	return (
		<BrandLayout
			title="Cada escolha deixou uma marca."
			description="Quatro decisões visuais: da escolha da assinatura à identidade em uso. Um recorte do caminho que levou ao Chama de hoje."
			sections={[
				{ id: "escolha", label: "01 / Escolher C" },
				{ id: "refinamento", label: "02 / Refinar" },
				{ id: "aplicacoes", label: "03 / Aplicar" },
				{ id: "movimento", label: "04 / Mover" },
			]}
		>
			<BrandSection
				id="escolha"
				title="01 / Uma assinatura própria."
				description="Entre três caminhos, Gabriel escolheu C — Assinatura. A chama vertical e o nome em caixa baixa aproximaram calor e conversa; os dois “a” ganharam desenho próprio."
			>
				<figure className="overflow-hidden rounded-xl">
					<img
						className="h-auto w-full"
						src={choice}
						width="1600"
						height="1000"
						loading="lazy"
						alt="Quadro histórico com as propostas A, B e C; a proposta C foi escolhida"
					/>
					<figcaption className="mt-3 text-xs text-muted-foreground">
						Estudo histórico · a versão atual está no capítulo Identidade
						visual.
					</figcaption>
				</figure>
			</BrandSection>
			<BrandSection
				id="refinamento"
				title="02 / Mais leveza. Mais abertura."
				description="A chama ficou menor junto ao letreiro, com contorno arredondado e base aberta. O refinamento preservou a ideia escolhida e trouxe mais respiro, inclusive em uma cor."
			>
				<div className="grid gap-5 sm:grid-cols-2">
					{[
						{ label: "Antes · estudo C", color: before, white: beforeWhite },
						{
							label: "Depois · assinatura aprovada",
							color: current,
							white: currentWhite,
						},
					].map((item) => (
						<figure key={item.label} className="overflow-hidden rounded-xl">
							<div className="flex h-44 items-center justify-center bg-identity-cream p-6">
								<img
									className="max-h-full w-full object-contain"
									src={item.color}
									width="856"
									height="256"
									alt={`${item.label}, versão colorida`}
								/>
							</div>
							<div className="flex h-44 items-center justify-center bg-identity-teal p-6">
								<img
									className="max-h-full w-full object-contain"
									src={item.white}
									width="856"
									height="256"
									alt={`${item.label}, versão branca`}
								/>
							</div>
							<figcaption className="mt-3 text-sm font-semibold">
								{item.label}
							</figcaption>
						</figure>
					))}
				</div>
			</BrandSection>
			<BrandSection
				id="aplicacoes"
				title="03 / Uma identidade no bairro."
				description="A marca saiu da prancha e ganhou contexto: balcão, vitrine, roupa e entrega. Grafismos e imagens ampliaram a linguagem sem mudar a assinatura."
			>
				<img
					className="h-auto w-full rounded-xl"
					src={applications}
					width="1440"
					height="1080"
					loading="lazy"
					alt="Painel de aplicações da marca em quatro cenas do bairro"
				/>
				<Link
					className="mt-4 inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
					to="/brand/aplicacoes"
				>
					Explorar as oito aplicações →
				</Link>
			</BrandSection>
			<BrandSection
				id="movimento"
				title="04 / A mesma marca, em movimento."
				description="Abertura, loading, encerramento e social ganharam gestos próprios. Na home, as ilustrações 3D passaram a acompanhar a rolagem, com alternativa estática para movimento reduzido."
			>
				<img
					className="h-auto w-full rounded-xl"
					src={motion}
					width="1440"
					height="1000"
					loading="lazy"
					alt="Registro da galeria de animações de logo da Central, em tema escuro"
				/>
				<Link
					className="mt-4 inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
					to="/brand/movimento"
				>
					Experimentar as animações →
				</Link>
			</BrandSection>
		</BrandLayout>
	);
}
