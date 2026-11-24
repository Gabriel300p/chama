import {
	ChartBarIcon,
	CodeIcon,
	CubeIcon,
	FlameIcon,
	PaletteIcon,
	PathIcon,
	PresentationChartIcon,
	RulerIcon,
	SquaresFourIcon,
} from "@phosphor-icons/react";

const Icons: Record<string, typeof CubeIcon> = {
	presentation: PresentationChartIcon,
	product: CubeIcon,
	design: PaletteIcon,
	engineering: CodeIcon,
	brand: FlameIcon,
	foundations: RulerIcon,
	components: SquaresFourIcon,
	experience: PathIcon,
	processes: PaletteIcon,
};
export function navigationIcon(key: string) {
	return Icons[key] ?? ChartBarIcon;
}
