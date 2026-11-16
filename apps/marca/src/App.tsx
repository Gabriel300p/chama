import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Applications } from "./sections/Applications";
import { Brand } from "./sections/Brand";
import { BrandKit } from "./sections/BrandKit";
import { Context } from "./sections/Context";
import { Graphics } from "./sections/Graphics";
import { Hero } from "./sections/Hero";
import { Palette } from "./sections/Palette";
import { Personality } from "./sections/Personality";
import { StyleGuide } from "./sections/StyleGuide";
import { Typography } from "./sections/Typography";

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
