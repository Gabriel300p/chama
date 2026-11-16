import {
	ChartBarIcon,
	CodeIcon,
	CubeIcon,
	FlameIcon,
	PaletteIcon,
	PathIcon,
	RulerIcon,
	SquaresFourIcon,
} from "@phosphor-icons/react";

const Icons: Record<string, typeof CubeIcon> = {
	Produto: CubeIcon,
	Design: PaletteIcon,
	Engenharia: CodeIcon,
	Marca: FlameIcon,
	Fundamentos: RulerIcon,
	Componentes: SquaresFourIcon,
	"Experiência de uso": PathIcon,
	Processos: PaletteIcon,
};
export function navigationIcon(key: string) {
	return Icons[key] ?? ChartBarIcon;
}
