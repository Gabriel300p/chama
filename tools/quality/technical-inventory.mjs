import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

// Immutable Git objects bind each version to the component examined, not this checkout's node_modules.
const sourceFile = "docs/engineering/sources.json";
const output = "docs/engineering/technologies.generated.json";
const sources = JSON.parse(readFileSync(sourceFile, "utf8"));
const definitions = [
	[
		"Interface",
		"react",
		"central",
		"apps/docs",
		"apps/docs/src/main.tsx",
		"Composição das páginas e experiências.",
		"Estado de interface não é o estado operacional da API.",
	],
	[
		"Interface",
		"react-dom",
		"central",
		"apps/docs",
		"apps/docs/src/main.tsx",
		"Renderização React no navegador.",
		"Não executa regras do servidor.",
	],
	[
		"Interface",
		"@tanstack/react-router",
		"central",
		"apps/docs",
		"apps/docs/src/main.tsx",
		"Rotas e navegação das páginas.",
		"Separação de rotas não equivale a autorização.",
	],
	[
		"Interface",
		"tailwindcss",
		"central",
		"",
		"apps/docs/vite.config.ts",
		"Utilitários e tokens da interface.",
		"A Central também preserva estilos editoriais existentes.",
	],
	[
		"Interface",
		"radix-ui",
		"central",
		"packages/ui",
		"packages/ui/src/primitives/ported/dialog.tsx",
		"Primitivas acessíveis reutilizadas pela UI.",
		"A composição final ainda exige verificação de teclado e acessibilidade.",
	],
	[
		"Interface",
		"react-hook-form",
		"loja",
		"packages/ui",
		"apps/loja/src/features/requests/components/RequestForm/useRequestForm.ts",
		"Estado e validação do formulário da Loja.",
		"Validação no servidor continua necessária.",
	],
	[
		"Interface",
		"framer-motion",
		"entregador",
		"apps/entregador",
		"apps/entregador/src/Workspace/index.tsx",
		"Movimento e interação no Entregador.",
		"Respeitar preferência por movimento reduzido.",
	],
	[
		"Interface",
		"@phosphor-icons/react",
		"central",
		"packages/ui",
		"packages/ui/src/primitives/ported/dialog.tsx",
		"Iconografia usada nas interfaces.",
		"Ícones precisam de nome acessível quando comunicam uma ação.",
	],
	[
		"Interface",
		"vaul",
		"entregador",
		"apps/entregador",
		"apps/entregador/src/PushNotifications/index.tsx",
		"Gavetas do Entregador.",
		"A aparência e o fluxo são responsabilidade da composição Chama.",
	],
	[
		"Interface",
		"qrcode.react",
		"entregador",
		"apps/entregador",
		"apps/entregador/src/QrCode/index.tsx",
		"Representação do convite de vínculo em QR.",
		"QR não é autenticação da operação pública.",
	],
	[
		"Interface",
		"@tanstack/react-virtual",
		"entregador",
		"apps/entregador",
		"apps/entregador/src/ConversationHistory/index.tsx",
		"Renderização virtual do histórico do Entregador.",
		"Não muda a retenção de dados na API.",
	],
	[
		"Dados e contratos",
		"@tanstack/react-query",
		"entregador",
		"packages/data",
		"packages/data/src/ContactProvider.tsx",
		"Consultas, cache temporário e invalidação.",
		"Não fornece persistência durável ou fila offline de confirmação.",
	],
	[
		"Dados e contratos",
		"@tanstack/react-table",
		"admin",
		"packages/ui",
		"packages/ui/src/composites/Crud/responsive-crud-data-table.tsx",
		"Composição da consulta tabular.",
		"Filtros/URL e conjunto exportado pertencem ao app.",
	],
	[
		"Dados e contratos",
		"zod",
		"api",
		"packages/domain",
		"packages/domain/src/schema.ts",
		"Schemas e validação em execução.",
		"Tipos estáticos não substituem essa validação.",
	],
	[
		"API e comunicação",
		"tsx",
		"api",
		"",
		"apps/api/project.json",
		"Execução local de TypeScript nos comandos dev e preview.",
		"A API pública executa JavaScript empacotado e não depende de tsx no runtime.",
	],
	[
		"Construção e qualidade",
		"esbuild",
		"api",
		"",
		"tools/api/build.mjs",
		"Empacota a API e seus módulos em JavaScript CommonJS para Node 22.",
		"Ferramenta de build; não é um serviço novo nem persistência de dados.",
	],
	[
		"API e comunicação",
		"web-push",
		"api",
		"apps/api",
		"apps/api/src/push/delivery.ts",
		"Criptografia e envio VAPID aos provedores de push.",
		"Aceite do provedor não comprova exibição ou leitura.",
	],
	[
		"Construção e qualidade",
		"typescript",
		"central",
		"",
		"packages/config/tsconfig.base.json",
		"Verificação estática em modo strict.",
		"Não valida dados recebidos em execução.",
	],
	[
		"Construção e qualidade",
		"vite",
		"central",
		"",
		"apps/docs/vite.config.ts",
		"Build e preview dos frontends estáticos.",
		"Não hospeda a API pública na Vercel.",
	],
	[
		"Construção e qualidade",
		"nx",
		"central",
		"",
		"nx.json",
		"Coordenação e cache das tarefas do monorepo.",
		"Resultado em cache precisa corresponder aos inputs examinados.",
	],
	[
		"Construção e qualidade",
		"@biomejs/biome",
		"central",
		"",
		"packages/config/biome.json",
		"Lint e formatação.",
		"Não verifica o comportamento completo do produto.",
	],
	[
		"Construção e qualidade",
		"vitest",
		"api",
		"",
		"apps/api/vitest.config.ts",
		"Testes de regras, contratos, transporte e API.",
		"Cobertura dos cenários executados; não ausência universal de erros.",
	],
	[
		"Construção e qualidade",
		"playwright",
		"central",
		"",
		"tools/quality/docs-browser.mjs",
		"Verificação de fluxos no navegador.",
		"Automação de desktop não comprova comportamento em aparelho físico.",
	],
	[
		"Construção e qualidade",
		"@axe-core/playwright",
		"central",
		"",
		"tools/quality/docs-browser.mjs",
		"Auditoria automatizada de acessibilidade nos estados examinados.",
		"Não é certificação nem substitui avaliação com pessoas.",
	],
];
const cache = new Map();
function file(revision, path) {
	const key = `${revision}:${path}`;
	if (!cache.has(key))
		cache.set(key, execFileSync("git", ["show", key], { encoding: "utf8" }));
	return cache.get(key);
}
const inventory = definitions.map(
	([group, name, sourceId, manifestDirectory, usagePath, role, limitation]) => {
		const source = sources.sources.find((item) => item.id === sourceId);
		assert.ok(source, `Missing source ${sourceId}`);
		const manifestPath = manifestDirectory
			? `${manifestDirectory}/package.json`
			: "package.json";
		const manifest = JSON.parse(file(source.revision, manifestPath));
		const lock = JSON.parse(file(source.revision, "package-lock.json"));
		const declared =
			manifest.dependencies?.[name] ?? manifest.devDependencies?.[name];
		const resolved = lock.packages[`node_modules/${name}`]?.version;
		assert.ok(declared && resolved, `Missing ${name} in ${sourceId}`);
		assert.ok(
			file(source.revision, usagePath).length,
			`Missing usage source ${usagePath}`,
		);
		return {
			group,
			name,
			declared,
			resolved,
			sourceId,
			revision: source.revision,
			manifestPath,
			usagePath,
			role,
			limitation,
		};
	},
);
const result = {
	schemaVersion: 1,
	checkedAt: sources.checkedAt,
	technologies: inventory,
};
const markdownOutput = "docs/engineering/technologies-complete.generated.md";
const groups = [...new Set(inventory.map((entry) => entry.group))];
const tables = groups
	.map((group) =>
		[
			`### ${group}`,
			"",
			"| Tecnologia e versão | Uso e limite | Fonte |",
			"| --- | --- | --- |",
			...inventory
				.filter((entry) => entry.group === group)
				.map(
					(entry) =>
						`| ${entry.name}; declarada ${entry.declared}; resolvida ${entry.resolved} | ${entry.role} ${entry.limitation} | [Uso](${sources.repository}/blob/${entry.revision}/${entry.usagePath}), [manifesto](${sources.repository}/blob/${entry.revision}/${entry.manifestPath}) e [lockfile](${sources.repository}/blob/${entry.revision}/package-lock.json) · ${entry.sourceId} ${entry.revision.slice(0, 7)} |`,
				),
		].join("\n"),
	)
	.join("\n\n");
const completeMarkdown = readFileSync(
	"docs/engineering/technologies.md",
	"utf8",
).replace("## Ambiente e publicação", `${tables}\n\n## Ambiente e publicação`);
if (process.argv.includes("--check")) {
	assert.deepEqual(JSON.parse(readFileSync(output, "utf8")), result);
	assert.equal(readFileSync(markdownOutput, "utf8"), completeMarkdown);
	console.log(
		`PASS: ${inventory.length} technologies match manifests, lockfiles and source revisions.`,
	);
} else {
	writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
	writeFileSync(markdownOutput, completeMarkdown);
	console.log(`Wrote ${output}; ${inventory.length} technologies.`);
}
