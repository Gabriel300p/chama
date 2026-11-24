import acceptance from "../../../../../docs/presentation/initial/criterios-aceite.md?raw";
import acceptanceUrl from "../../../../../docs/presentation/initial/criterios-aceite.md?url&no-inline";
import flows from "../../../../../docs/presentation/initial/fluxos.md?raw";
import flowsUrl from "../../../../../docs/presentation/initial/fluxos.md?url&no-inline";
import readme from "../../../../../docs/presentation/initial/README.md?raw";
import readmeUrl from "../../../../../docs/presentation/initial/README.md?url&no-inline";
import rules from "../../../../../docs/presentation/initial/regras.md?raw";
import rulesUrl from "../../../../../docs/presentation/initial/regras.md?url&no-inline";
import requirements from "../../../../../docs/presentation/initial/requisitos.md?raw";
import requirementsUrl from "../../../../../docs/presentation/initial/requisitos.md?url&no-inline";

export const RepositoryUrl =
	"https://github.com/WeLearn-Academy/Gabriel300p-engenheiro-de-produto";
export const InitialCommit = "ad15a2f0d55ffeabc7d2794fd6afb8da6b1e2f04";
export const InitialDocuments = [
	{
		id: "requisitos",
		title: "Requisitos",
		description: "Problema, perfis, escopo e necessidades de dados.",
		sourcePath: "docs/requisitos.md",
		markdown: requirements,
		url: requirementsUrl,
	},
	{
		id: "regras",
		title: "Regras e decisões",
		description: "Regras fixas, hipóteses e pendências P01–P04 ainda abertas.",
		sourcePath: "regras.md",
		markdown: rules,
		url: rulesUrl,
	},
	{
		id: "fluxos",
		title: "Fluxos",
		description: "Jornadas dos três perfis e comportamento esperado.",
		sourcePath: "docs/fluxos.md",
		markdown: flows,
		url: flowsUrl,
	},
	{
		id: "criterios",
		title: "Critérios de aceite",
		description: "Cenários para verificar o que seria construído.",
		sourcePath: "docs/criterios-aceite.md",
		markdown: acceptance,
		url: acceptanceUrl,
	},
	{
		id: "readme",
		title: "README inicial",
		description: "A porta de entrada do projeto antes da primeira versão.",
		sourcePath: "README.md",
		markdown: readme,
		url: readmeUrl,
	},
] as const;
