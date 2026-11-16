import {
	ChartBarIcon,
	CodeIcon,
	CubeIcon,
	FlameIcon,
	PaletteIcon,
	PathIcon,
	RocketIcon,
	RulerIcon,
	SquaresFourIcon,
} from "@phosphor-icons/react";

const Icons: Record<string, typeof CubeIcon> = {
	Produto: CubeIcon,
	Design: PaletteIcon,
	Engenharia: CodeIcon,
	Entrega: RocketIcon,
	Marca: FlameIcon,
	Fundamentos: RulerIcon,
	Componentes: SquaresFourIcon,
	"Padrões de uso": PathIcon,
	"Processo de design": PaletteIcon,
};
export function navigationIcon(key: string) {
	return Icons[key] ?? ChartBarIcon;
}
