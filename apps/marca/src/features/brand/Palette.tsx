export function Palette() {
	return (
		<section
			className={
				"color-section w-[min(1280px,_calc(100%_-_112px))] mx-auto pt-7.5 px-0 pb-21.25 [&_>_.wrap]:w-full max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)] max-650:pt-2.5 max-650:px-0 max-650:pb-13.75"
			}
			id="cores"
		>
			<div
				className={
					"wrap section-head w-[min(1280px,_calc(100%_-_112px))] mx-auto max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)] grid grid-cols-[1fr_1fr] gap-[10%] items-end mb-13 max-1050:gap-[7%] max-650:grid-cols-1 max-650:gap-6 max-650:mb-8"
				}
			>
				<div>
					<span
						className={
							"eyebrow text-size-2xs tracking-[0.12em] font-semibold block mb-6.25 text-(--muted) max-650:text-size-[9px] max-650:mb-5.25"
						}
					>
						04 — PALETA
					</span>
					<h2 className="themed:font-brand-heading themed:font-display">
						Cor com intenção.
						<br />
						Espaço para respirar.
					</h2>
				</div>
				<p
					className={
						"copy max-w-117.5 text-size-sm leading-[1.8] text-(--muted) [&_p_+_p]:mt-3.75 max-650:text-size-label"
					}
				>
					O laranja chama a atenção. O teal sustenta a linguagem. Sobre o
					grafite, cada cor tem um papel — sem precisar ocupar tudo.
				</p>
			</div>
			<div
				className={
					"palette grid grid-cols-[1.25fr_1fr_0.75fr_0.7fr] gap-3 max-750:grid-cols-[1fr_1fr] max-650:gap-2.5"
				}
			>
				<div
					className={
						"swatch orange h-53.75 py-6.25 px-6.75 flex flex-col [&_strong]:font-medium [&_strong]:text-size-[clamp(24px,_2.5vw,_36px)] [&_strong]:leading-[1.1] [&_strong]:font-[family-name:Bricolage,_sans-serif] [&_strong]:tracking-[-0.03em] [&_span]:text-size-2xs [&_span]:mt-3 [&_code]:mt-auto [&_code]:text-size-2xs max-1050:h-50 max-1050:p-5.75 max-750:h-47.5 max-650:h-46.25 max-650:p-5.75 max-650:[&_strong]:text-size-3xl bg-(--orange) text-[#121212]"
					}
				>
					<strong>Laranja</strong>
					<span>Principal</span>
					<code>#EA580C</code>
				</div>
				<div
					className={
						"swatch teal h-53.75 py-6.25 px-6.75 flex flex-col [&_strong]:font-medium [&_strong]:text-size-[clamp(24px,_2.5vw,_36px)] [&_strong]:leading-[1.1] [&_strong]:font-[family-name:Bricolage,_sans-serif] [&_strong]:tracking-[-0.03em] [&_span]:text-size-2xs [&_span]:mt-3 [&_code]:mt-auto [&_code]:text-size-2xs max-1050:h-50 max-1050:p-5.75 max-750:h-47.5 max-650:h-46.25 max-650:p-5.75 max-650:[&_strong]:text-size-3xl bg-(--teal) text-[#f5f5f5]"
					}
				>
					<strong>Teal</strong>
					<span>Apoio</span>
					<code>#164D49</code>
				</div>
				<div
					className={
						"swatch cream h-53.75 py-6.25 px-6.75 flex flex-col [&_strong]:font-medium [&_strong]:text-size-[clamp(24px,_2.5vw,_36px)] [&_strong]:leading-[1.1] [&_strong]:font-[family-name:Bricolage,_sans-serif] [&_strong]:tracking-[-0.03em] [&_span]:text-size-2xs [&_span]:mt-3 [&_code]:mt-auto [&_code]:text-size-2xs max-1050:h-50 max-1050:p-5.75 max-750:h-47.5 max-650:h-46.25 max-650:p-5.75 max-650:[&_strong]:text-size-3xl bg-(--cream) text-[#121212]"
					}
				>
					<strong>Creme</strong>
					<span>Respiro</span>
					<code>#FEF3C7</code>
				</div>
				<div
					className={
						"swatch sage h-53.75 py-6.25 px-6.75 flex flex-col [&_strong]:font-medium [&_strong]:text-size-[clamp(24px,_2.5vw,_36px)] [&_strong]:leading-[1.1] [&_strong]:font-[family-name:Bricolage,_sans-serif] [&_strong]:tracking-[-0.03em] [&_span]:text-size-2xs [&_span]:mt-3 [&_code]:mt-auto [&_code]:text-size-2xs max-1050:h-50 max-1050:p-5.75 max-750:h-47.5 max-650:h-46.25 max-650:p-5.75 max-650:[&_strong]:text-size-3xl bg-(--sage) text-[#121212]"
					}
				>
					<strong>Sálvia</strong>
					<span>Detalhe</span>
					<code>#A7C4B5</code>
				</div>
			</div>
			<div
				className={
					"neutral-row wrap flex gap-7 flex-wrap pt-5.75 text-size-[9px] text-(--muted) [&_>_span]:flex [&_>_span]:items-center [&_>_span]:gap-2 [&_i]:h-2.75 [&_i]:w-2.75 [&_i]:rounded-full [&_i]:inline-block [&_i]:border [&_i]:border-solid [&_i]:border-[#737373] [&_code]:text-size-[9px] max-650:gap-3.5 max-650:pt-5.25 max-650:[&_>_span]:text-size-[8px] max-650:[&_>_span]:flex-wrap max-650:[&_code]:text-size-[8px] w-[min(1280px,_calc(100%_-_112px))] mx-auto max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)]"
				}
			>
				<span>
					<i style={{ background: "#0F172A" }}></i>Navy <code>#0F172A</code>
				</span>
				<span>
					<i style={{ background: "#334155" }}></i>Slate <code>#334155</code>
				</span>
				<span>
					<i style={{ background: "#F5A261" }}></i>Laranja-luz{" "}
					<code>#F5A261</code> · somente no símbolo
				</span>
			</div>
		</section>
	);
}
