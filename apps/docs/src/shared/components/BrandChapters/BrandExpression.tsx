import curves from "@chama/assets/brand/graphics/grafismo-encontro.svg";
import pattern from "@chama/assets/brand/graphics/padrao-chama.svg";
import hero from "@chama/assets/brand/photos/hero-bairro-v21.webp";
import shop from "@chama/assets/brand/photos/loja-editorial-v21.webp";
import { Link } from "@tanstack/react-router";
import { illustrations } from "../AppCards/illustrations/layers";
import { kit } from "./assets";
import { BrandLayout } from "./BrandLayout";
import { BrandSection } from "./BrandSection";

export function BrandExpression() {
	return (
		<BrandLayout
			title="O encontro ganha expressão."
			description="Curvas, cenas do bairro e objetos com volume ampliam a identidade. Cada elemento tem uma função: aproximar, contextualizar e deixar a mensagem aparecer."
			sections={[
				{ id: "grafismos", label: "Grafismos" },
				{ id: "imagens", label: "Imagens" },
				{ id: "ilustracoes", label: "Ilustrações" },
				{ id: "movimento", label: "Movimento" },
				{ id: "uso", label: "Em uso" },
			]}
		>
			<BrandSection
				id="grafismos"
				title="Linhas que se aproximam."
				description="Curvas de encontro e repetição espaçada do símbolo. Use em capas, fundos e áreas de apoio, preservando a leitura e a proteção da assinatura."
			>
				<div className="grid gap-5 sm:grid-cols-2">
					{[
						{
							src: curves,
							file: "grafismo-encontro.svg",
							label: "Linhas de encontro",
						},
						{
							src: pattern,
							file: "padrao-chama.svg",
							label: "Repetição com respiro",
						},
					].map((item) => (
						<figure
							key={item.file}
							className="overflow-hidden rounded-xl bg-card"
						>
							<img
								className="aspect-[4/3] w-full object-cover"
								src={item.src}
								width="1448"
								height="1086"
								alt={item.label}
							/>
							<figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-muted-foreground">
								{item.label}
								<a
									className="inline-flex min-h-11 items-center text-brand-link underline underline-offset-4"
									href={kit(`aplicacoes/${item.file}`)}
									download
								>
									Baixar SVG ↘
								</a>
							</figcaption>
						</figure>
					))}
				</div>
			</BrandSection>
			<BrandSection
				id="imagens"
				title="O bairro como contexto."
				description="Gente em ação, comércio próximo e luz natural. Enquadramentos deixam espaço para títulos, com a identidade aplicada a partir dos vetores oficiais."
			>
				<div className="grid gap-5 sm:grid-cols-2">
					<figure>
						<img
							className="aspect-[4/3] w-full rounded-xl object-cover"
							src={hero}
							width="1448"
							height="1086"
							loading="lazy"
							alt="Entregador de bicicleta pelo bairro, cena criada com IA"
						/>
						<figcaption className="pt-3 text-xs text-muted-foreground">
							Movimento na rua
						</figcaption>
					</figure>
					<figure>
						<img
							className="aspect-[4/3] w-full rounded-xl object-cover"
							src={shop}
							width="1122"
							height="1402"
							loading="lazy"
							alt="Lojista na porta do comércio, cena criada com IA"
						/>
						<figcaption className="pt-3 text-xs text-muted-foreground">
							Proximidade no comércio
						</figcaption>
					</figure>
				</div>
				<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
					Fotografias e bases de mockup criadas com IA. As cenas não retratam
					pessoas ou estabelecimentos reais; logos e textos são aplicações dos
					arquivos aprovados.
				</p>
			</BrandSection>
			<BrandSection
				id="ilustracoes"
				title="Três papéis, a mesma linguagem."
				description="Volumes suaves e materiais foscos traduzem os contextos da Loja, do Entregador e da Operação. A composição estática permanece disponível quando o movimento é reduzido."
			>
				<div className="grid gap-5 sm:grid-cols-3">
					{[
						{ app: illustrations.loja, label: "Loja" },
						{ app: illustrations.entregador, label: "Entregador" },
						{ app: illustrations.admin, label: "Operação" },
					].map((item) => (
						<figure key={item.label}>
							<div className="rounded-xl bg-card p-4">
								<img
									className="aspect-square w-full object-contain"
									src={item.app.original}
									width="1254"
									height="1254"
									loading="lazy"
									alt={`Ilustração 3D do contexto ${item.label}`}
								/>
							</div>
							<figcaption className="pt-3 text-sm text-muted-foreground">
								{item.label}
							</figcaption>
						</figure>
					))}
				</div>
			</BrandSection>
			<BrandSection
				id="movimento"
				title="Um gesto para cada momento."
				description="Abertura para começar, loop para uma espera, encerramento para assinar e uma variação curta para conteúdo social. As peças da home acompanham a rolagem, com uma alternativa estática para movimento reduzido."
			>
				<div className="rounded-xl bg-identity-teal p-6 text-identity-cream sm:p-8">
					<h3 className="themed:font-brand-heading themed:font-display font-display text-2xl font-medium">
						A marca também se move.
					</h3>
					<p className="mt-4 max-w-xl text-sm leading-relaxed">
						Veja as quatro versões em funcionamento, controle a reprodução e
						escolha o contexto. A assinatura mantém o desenho, as cores e o
						respiro.
					</p>
					<Link
						className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
						to="/brand/movimento"
					>
						Abrir a galeria de movimento →
					</Link>
				</div>
			</BrandSection>
			<BrandSection
				id="uso"
				title="A mensagem vem primeiro."
				description="Combine poucos elementos por peça. Preserve áreas tranquilas para títulos e informações; reserve grafismos e movimento para momentos em que ajudam a contar a história."
			>
				<Link
					className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					to="/brand/aplicacoes"
				>
					Ver aplicações da linguagem →
				</Link>
			</BrandSection>
		</BrandLayout>
	);
}
