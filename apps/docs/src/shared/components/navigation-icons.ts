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
