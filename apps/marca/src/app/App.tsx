import {
	Applications,
	Brand,
	BrandKit,
	Context,
	Graphics,
	Hero,
	Palette,
	Personality,
	StyleGuide,
	Typography,
} from "../features/brand/index";
import { Footer } from "../shared/components/Footer";
import { Header } from "../shared/components/Header";

export function App() {
	return (
		<>
			<a
				className={
					"skip fixed z-100 top-2 left-2 p-0 w-0.25 h-0.25 overflow-hidden bg-(--surface) focus:py-3 focus:px-5 focus:w-auto focus:h-auto"
				}
				href="#projeto"
			>
				Pular para o conteúdo
			</a>
			<Header />
			<main>
				<Hero />
				<Context />
				<Personality />
				<Brand />
				<Palette />
				<Typography />
				<Graphics />
				<Applications />
				<StyleGuide />
				<BrandKit />
			</main>
			<Footer />
		</>
	);
}
