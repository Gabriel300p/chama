function Brand({ compact = false }: { compact?: boolean }) {
	return (
		<a className="brand" href="/" aria-label="Chama — início" translate="no">
			{compact ? "c" : "chama"}
			<span aria-hidden="true">.</span>
		</a>
	);
}
export { Brand };
