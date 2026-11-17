export function Palette() {
	return (
		<section className="color-section" id="cores">
			<div className="wrap section-head">
				<div>
					<span className="eyebrow">04 — PALETA</span>
					<h2>
						Cor com intenção.
						<br />
						Espaço para respirar.
					</h2>
				</div>
				<p className="copy">
					O laranja chama a atenção. O teal sustenta a linguagem. Sobre o
					grafite, cada cor tem um papel — sem precisar ocupar tudo.
				</p>
			</div>
			<div className="palette">
				<div className="swatch orange">
					<strong>Laranja</strong>
					<span>Principal</span>
					<code>#EA580C</code>
				</div>
				<div className="swatch teal">
					<strong>Teal</strong>
					<span>Apoio</span>
					<code>#134E4A</code>
				</div>
				<div className="swatch cream">
					<strong>Creme</strong>
					<span>Respiro</span>
					<code>#FEF3C7</code>
				</div>
				<div className="swatch sage">
					<strong>Sálvia</strong>
					<span>Detalhe</span>
					<code>#A7C4B5</code>
				</div>
			</div>
			<div className="neutral-row wrap">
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
