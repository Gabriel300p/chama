import { brandAsset } from "../../assets";

type DeviceMockupProps = {
	device: "phone" | "tablet";
	id?: string;
	screen?: { src: string; alt: string };
};

/** The scene owns the crop; future app screenshots only replace the screen. */
export function DeviceMockup({ device, id, screen }: DeviceMockupProps) {
	const isPhone = device === "phone";
	return (
		<div
			className={
				'device-mockup block relative aspect-[4_/_3] overflow-hidden [&_>_.scene-base]:w-full [&_>_.scene-base]:h-full [&_>_.scene-base]:object-cover [&_>_.scene-base]:block [&_[data-screen-slot]]:absolute [&_[data-screen-slot]]:overflow-hidden [&_[data-screen-slot]]:flex [&_[data-screen-slot]]:items-center [&_[data-screen-slot]]:justify-center [&[data-device="phone"]_[data-screen-slot]]:left-[35.98%] [&[data-device="phone"]_[data-screen-slot]]:top-[5.39%] [&[data-device="phone"]_[data-screen-slot]]:w-[27.68%] [&[data-device="phone"]_[data-screen-slot]]:h-[82.7%] [&[data-device="phone"]_[data-screen-slot]]:rounded-[11%_/_5%] [&[data-device="phone"]_[data-screen-slot]]:bg-[#121212] [&[data-device="tablet"]_[data-screen-slot]]:left-[20.15%] [&[data-device="tablet"]_[data-screen-slot]]:top-[21.27%] [&[data-device="tablet"]_[data-screen-slot]]:w-[59.7%] [&[data-device="tablet"]_[data-screen-slot]]:h-[49.75%] [&[data-device="tablet"]_[data-screen-slot]]:rounded-[2%_/_3%] [&[data-device="tablet"]_[data-screen-slot]]:bg-[#121212] [&_[data-screen-slot]:after]:content-[""] [&_[data-screen-slot]:after]:absolute [&_[data-screen-slot]:after]:inset-0 [&_[data-screen-slot]:after]:pointer-events-none [&_[data-screen-slot]:after]:z-4 [&_[data-screen-slot]:after]:bg-[linear-gradient(115deg,_#ffffff07,_transparent_60%)] [&_[data-app-screen]]:absolute [&_[data-app-screen]]:inset-0 [&_[data-app-screen]]:w-full [&_[data-app-screen]]:h-full [&_[data-app-screen]]:object-cover [&_[data-app-screen]]:z-3'
			}
			data-device={device}
			id={id}
		>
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
				<div
					className={
						'screen-art w-full h-full flex flex-col items-center justify-center relative gap-[6%] p-[7%] text-[#f5f5f5] [&_img]:w-[82%] [&_img]:h-auto [&_img]:relative [&_img]:z-1 [&_p]:font-[550] [&_p]:text-size-[2cqw] [&_p]:leading-[1.4] [&_p]:font-[family-name:Manrope,_sans-serif] [&_p]:text-center [&_p]:relative [&_p]:z-1 [&:after]:content-[""] [&:after]:w-[160%] [&:after]:h-[50%] [&:after]:absolute [&:after]:bottom-[-30%] [&:after]:border [&:after]:border-solid [&:after]:border-[#a7c4b5] [&:after]:rounded-full [&_.screen-symbol]:w-[22%] [&_.screen-symbol]:absolute [&_.screen-symbol]:bottom-[8%] [&_.screen-symbol]:right-[7%] [&_.screen-symbol]:opacity-8'
					}
				>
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
