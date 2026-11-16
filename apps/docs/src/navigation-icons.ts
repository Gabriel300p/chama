import {
	BookOpenIcon,
	BracketsCurlyIcon,
	ChartBarIcon,
	CheckSquareIcon,
	CodeIcon,
	CubeIcon,
	FlameIcon,
	HouseIcon,
	LightbulbIcon,
	ListChecksIcon,
	PaletteIcon,
	PathIcon,
	RocketIcon,
	RulerIcon,
	SquaresFourIcon,
	StackIcon,
	SwatchesIcon,
	TextTIcon,
} from "@phosphor-icons/react";

const Icons: Record<string, typeof HouseIcon> = {
	"/": HouseIcon,
	Produto: CubeIcon,
	Design: PaletteIcon,
	Engenharia: CodeIcon,
	Entrega: RocketIcon,
	Marca: FlameIcon,
	Fundamentos: RulerIcon,
	Componentes: SquaresFourIcon,
	"Padrões de uso": PathIcon,
	"/product/overview": BookOpenIcon,
	"/product/journey": PathIcon,
	"/product/decisions": LightbulbIcon,
	"/rules": ListChecksIcon,
	"/product/delivery": RocketIcon,
	"/product/traceability": CheckSquareIcon,
	"/product/backlog": StackIcon,
	"/engineering/process": CodeIcon,
	"/engineering/architecture": BracketsCurlyIcon,
	"/foundations/colors": SwatchesIcon,
	"/foundations/typography": TextTIcon,
};
export function navigationIcon(key: string) {
	return (
		Icons[key] ??
		(key.startsWith("/brand")
			? FlameIcon
			: key.startsWith("/foundations")
				? RulerIcon
				: key.startsWith("/components")
					? SquaresFourIcon
					: key.startsWith("/patterns")
						? PathIcon
						: ChartBarIcon)
	);
}
