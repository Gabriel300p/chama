import { cn } from "@chama/ui/utils";

export function TypeBoard() {
	return (
		<div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
			{[
				{
					name: "Bricolage Grotesque",
					role: "Títulos e destaques",
					display: true,
				},
				{ name: "Manrope", role: "Texto, rótulos e números", display: false },
			].map((family) => (
				<section
					key={family.name}
					aria-label={family.name}
					className="p-5 sm:p-8"
				>
					<div className="mb-6 flex flex-wrap items-center justify-between gap-3">
						<h3 className="text-lg">{family.name}</h3>
						<p className="text-xs text-muted-foreground">
							{family.role} · variável
						</p>
					</div>
					<div className="grid items-start gap-6 sm:grid-cols-3">
						<p
							aria-hidden="true"
							className={cn(
								"text-8xl leading-none tracking-tight text-editorial sm:text-9xl",
								family.display
									? "font-display font-brand-heading"
									: "font-sans font-normal",
							)}
						>
							Ag
						</p>
						<div
							className={cn(
								"min-w-0 space-y-4 sm:col-span-2",
								family.display
									? "font-display font-brand-heading"
									: "font-sans",
							)}
						>
							<p className="break-words text-xl leading-relaxed sm:text-2xl">
								A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
							</p>
							<p className="break-words text-xl leading-relaxed sm:text-2xl">
								a b c d e f g h i j k l m n o p q r s t u v w x y z
							</p>
							<p className="text-xl leading-relaxed sm:text-2xl">
								Á À Â Ã É Ê Í Ó Ô Õ Ú Ü Ç<br />á à â ã é ê í ó ô õ ú ü ç
							</p>
							<p className="break-words text-xl leading-relaxed sm:text-2xl">
								0 1 2 3 4 5 6 7 8 9<br />@ # % &amp; + = ! ? ( ) R$
							</p>
						</div>
					</div>
				</section>
			))}
		</div>
	);
}
