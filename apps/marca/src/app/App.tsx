import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Applications } from "../features/brand/Applications";
import { Brand } from "../features/brand/Brand";
import { BrandKit } from "../features/brand/BrandKit";
import { Context } from "../features/brand/Context";
import { Graphics } from "../features/brand/Graphics";
import { Hero } from "../features/brand/Hero";
import { Palette } from "../features/brand/Palette";
import { Personality } from "../features/brand/Personality";
import { StyleGuide } from "../features/brand/StyleGuide";
import { Typography } from "../features/brand/Typography";

export function App() {
	return (
		<>
			<a className="skip" href="#projeto">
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
