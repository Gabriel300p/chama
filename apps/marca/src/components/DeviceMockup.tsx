import { brandAsset } from "../assets";

type DeviceMockupProps = {
	device: "phone" | "tablet";
	id?: string;
	screen?: { src: string; alt: string };
};

/** The scene owns the crop; future app screenshots only replace the screen. */
export function DeviceMockup({ device, id, screen }: DeviceMockupProps) {
	const isPhone = device === "phone";
	return (
		<div className="device-mockup" data-device={device} id={id}>
			<img
				className="scene-base"
				src={brandAsset(
					`assets/photos/${isPhone ? "celular" : "tablet"}-restaurado.webp`,
				)}
				width="1448"
				height="1086"
				loading="lazy"
				alt={
					isPhone
						? "Mockup de celular na mão de um entregador, com arte da marca"
						: "Mockup de tablet no balcão da loja, com arte da marca"
				}
			/>
			<div data-screen-slot>
				<div className="screen-art">
					<img
						src={brandAsset("kit/logos/svg/chama-horizontal-reverso.svg")}
						alt="chama"
						width="856"
						height="256"
						loading="lazy"
					/>
					<p>
						{isPhone ? (
							<>
								Gente perto.
								<br />
								Conversa aberta.
							</>
						) : (
							"A conversa começa aqui."
						)}
					</p>
					{isPhone ? null : (
						<img
							className="screen-symbol"
							src={brandAsset("kit/logos/svg/chama-simbolo-branco.svg")}
							alt=""
							width="256"
							height="256"
							loading="lazy"
						/>
					)}
				</div>
				{screen ? (
					<img
						data-app-screen
						src={screen.src}
						alt={screen.alt}
						loading="lazy"
					/>
				) : null}
			</div>
		</div>
	);
}
