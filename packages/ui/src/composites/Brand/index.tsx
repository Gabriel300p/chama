function Brand({
	compact = false,
	linked = true,
}: {
	compact?: boolean;
	linked?: boolean;
}) {
	const Component = linked ? "a" : "span";
	return (
		<Component
			className="brand"
			href={linked ? "/" : undefined}
			aria-label={linked ? "Chama — início" : undefined}
			translate="no"
		>
			{compact ? "c" : "chama"}
			<span aria-hidden="true">.</span>
		</Component>
	);
}
export { Brand };
