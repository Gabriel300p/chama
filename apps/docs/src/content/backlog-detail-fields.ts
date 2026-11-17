/** Field names and anchors are shared by the detail view and deep-link behavior. */
export const BacklogDetailFields = [
	{ id: "problema", label: "Problema", key: "problem" },
	{ id: "publicos", label: "Públicos envolvidos", key: "audience" },
	{ id: "beneficio", label: "Benefício esperado", key: "benefit" },
	{ id: "comportamento", label: "Comportamento pretendido", key: "behavior" },
	{ id: "situacao-atual", label: "Situação atual", key: "current" },
	{ id: "dependencias", label: "Dependências", key: "dependencies" },
] as const;
export const BacklogDetailAnchors: ReadonlySet<string> = new Set([
	...BacklogDetailFields.map((field) => field.id),
	"perguntas",
]);
