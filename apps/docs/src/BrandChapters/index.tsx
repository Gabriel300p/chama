import { useLocation } from "@tanstack/react-router";
import { BrandApplications } from "./BrandApplications";
import { BrandEvolution } from "./BrandEvolution";
import { BrandExpression } from "./BrandExpression";
import { BrandFiles } from "./BrandFiles";
import { BrandIdentity } from "./BrandIdentity";
import { BrandOverview } from "./BrandOverview";

const chapters = {
	"/brand/identidade": BrandIdentity,
	"/brand/expressao": BrandExpression,
	"/brand/aplicacoes": BrandApplications,
	"/brand/arquivos": BrandFiles,
	"/brand/evolucao": BrandEvolution,
};
export function BrandChapters() {
	const path = useLocation({ select: (location) => location.pathname });
	const Chapter = chapters[path as keyof typeof chapters] ?? BrandOverview;
	return <Chapter />;
}
