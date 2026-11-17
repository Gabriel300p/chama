export function TypeBoard() {
	return (
		<div className="overflow-hidden rounded-2xl bg-identity-cream text-identity-teal sm:rounded-3xl">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b border-identity-teal/20 p-6 text-xs sm:px-10">
				<span className="font-semibold uppercase tracking-widest">
					Bricolage Grotesque
				</span>
				<span>Títulos · Personalidade</span>
			</div>
			<div className="px-6 py-10 sm:px-10 sm:py-16">
				<p className="font-display font-brand-heading text-foundation-specimen leading-none tracking-tight sm:text-8xl lg:text-9xl">
					Conversa
					<br />
					que aproxima.
				</p>
				<p className="mt-8 font-display text-2xl sm:text-4xl">
					Aa Bb Cc Çç · 0123456789
				</p>
			</div>
			<div className="grid gap-8 bg-identity-teal p-6 text-identity-cream sm:grid-cols-2 sm:p-10">
				<div>
					<p className="text-xs font-semibold uppercase tracking-widest">
						Manrope
					</p>
					<p className="mt-2 text-sm">Informação · Clareza</p>
				</div>
				<div>
					<p className="text-base leading-6">
						Uma mensagem com contexto.
						<br />
						Um telefone para retornar.
						<br />
						Uma conversa para seguir.
					</p>
					<p className="mt-6 text-xs">
						Acentos, números e palavras do dia a dia.
					</p>
				</div>
			</div>
		</div>
	);
}
