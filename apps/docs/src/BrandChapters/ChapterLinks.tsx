import { Link } from "@tanstack/react-router";

const chapterLinks = [
	["logotipo", "Logo e proteção", "Assinaturas, proporção, respiro e mínimos."],
	[
		"movimento",
		"Movimento da marca",
		"Quatro animações para começar, esperar e assinar.",
	],
	["cores", "Paleta da marca", "Cores de identidade e seus papéis."],
	["tipografia", "Tipografia", "Bricolage Grotesque e Manrope."],
	["grafismos", "Grafismos", "Curvas de encontro e repetição do símbolo."],
	["aplicacoes", "Aplicações", "Oito cenas, da tela à rua."],
	[
		"arquivos",
		"Arquivos e downloads",
		"Kit, fontes, vetores e artes editáveis.",
	],
];
export function ChapterLinks() {
	return (
		<div className="brand-chapter-grid">
			{chapterLinks.map(([path, title, text]) => (
				<Link key={path} to={`/brand/${path}`}>
					<strong>{title}</strong>
					<span>{text}</span>
					<span aria-hidden="true">↗</span>
				</Link>
			))}
		</div>
	);
}
