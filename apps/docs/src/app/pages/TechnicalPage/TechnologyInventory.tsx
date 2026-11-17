import Sources from "../../../../../../docs/engineering/sources.json";
import Inventory from "../../../../../../docs/engineering/technologies.generated.json";

function TechnologyInventory() {
	const groups = [
		...new Set(Inventory.technologies.map((technology) => technology.group)),
	];
	return (
		<div className="mt-6 space-y-8">
			{groups.map((group) => (
				<div key={group}>
					<h3 className="themed:font-brand-heading themed:font-display mb-4 font-display text-lg">
						{group}
					</h3>
					<section
						className={
							"diagram-table focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-(--docs-focus) focus-visible:outline-offset-3 overflow-auto max-w-full [&_table]:w-full [&_table]:min-w-162.5 [&_table]:border-collapse [&_table]:text-size-sm [&_:is(th,_td)]:p-3.5 [&_:is(th,_td)]:border [&_:is(th,_td)]:border-solid [&_:is(th,_td)]:border-(--border) [&_:is(th,_td)]:align-top [&_:is(th,_td)]:text-left [&_th]:bg-(--secondary) rounded-lg"
						}
						aria-label={`Tecnologias: ${group}`}
						// biome-ignore lint/a11y/noNoninteractiveTabindex: the table scrolls horizontally and needs keyboard access.
						tabIndex={0}
					>
						<table>
							<thead>
								<tr>
									<th scope="col">Tecnologia / versão</th>
									<th scope="col">Uso e limite</th>
									<th scope="col">Fonte examinada</th>
								</tr>
							</thead>
							<tbody>
								{Inventory.technologies
									.filter((technology) => technology.group === group)
									.map((technology) => (
										<tr key={technology.name}>
											<th scope="row">
												<code>{technology.name}</code>
												<p className="mt-2 text-xs font-normal">
													Declarada: {technology.declared}
													<br />
													Resolvida: {technology.resolved}
												</p>
											</th>
											<td>
												{technology.role}
												<p className="mt-2 text-xs text-muted-foreground">
													{technology.limitation}
												</p>
											</td>
											<td>
												<a
													href={`${Sources.repository}/blob/${technology.revision}/${technology.usagePath}`}
												>
													Uso no código ↗
												</a>
												<p className="mt-2 text-xs">
													<a
														href={`${Sources.repository}/blob/${technology.revision}/${technology.manifestPath}`}
													>
														Manifesto ↗
													</a>{" "}
													·{" "}
													<a
														href={`${Sources.repository}/blob/${technology.revision}/package-lock.json`}
													>
														Lockfile ↗
													</a>
												</p>
												<p className="mt-2 text-xs text-muted-foreground">
													{technology.sourceId} ·{" "}
													<code>{technology.revision.slice(0, 7)}</code>
												</p>
											</td>
										</tr>
									))}
							</tbody>
						</table>
					</section>
				</div>
			))}
		</div>
	);
}
export { TechnologyInventory };
