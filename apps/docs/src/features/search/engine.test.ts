import { describe, expect, it } from "vitest";
import { createSearchEngine, matchRanges } from "./engine";
import type { SearchDocument } from "./types";

const document = (
	path: string,
	pageTitle: string,
	text: string,
	sectionTitle = "",
): SearchDocument => ({
	path,
	pageTitle,
	pageLabel: pageTitle,
	text,
	sectionTitle,
	category: "Produto",
	sectionId: "contexto",
});
const search = createSearchEngine([
	document(
		"/contact",
		"Confirmação de contato",
		"Confirmação de contato com o entregador.",
	),
	document(
		"/body",
		"Histórico",
		"Um perfil permite confirmar o contato e acompanhar a confirmação.",
	),
	document(
		"/ai",
		"Construção com IA",
		"A IA auxilia a conversa, preservando a decisão humana.",
	),
	document(
		"/false-ai",
		"Tipografia",
		"A hierarquia da tipografia orienta a experiência.",
	),
	document(
		"/section",
		"Experiência",
		"Como o entregador confirma o contato.",
		"Confirmação",
	),
]);

describe("search of editorial passages", () => {
	it("ignores accents and case, with deterministic title/section/body ranking", () => {
		const result = search("CONFIRMACAO");
		expect(result.results.map((item) => item.path)).toEqual([
			"/contact",
			"/section",
			"/body",
		]);
		expect(search("confirmação")).toEqual(result);
		expect(search("confirmac\u0327a\u0303o")).toEqual(result);
	});
	it("matches word prefixes and requires every query term", () => {
		expect(search("confirma entreg").results.map((item) => item.path)).toEqual([
			"/contact",
			"/section",
		]);
		expect(search("confirma mapa").total).toBe(0);
	});
	it("matches IA as a word rather than the endings of Portuguese words", () => {
		expect(search("ia").results.map((item) => item.path)).toEqual(["/ai"]);
	});
	it("handles empty and punctuation-only queries and applies the result limit", () => {
		expect(search(" ").total).toBe(0);
		expect(search("c").total).toBe(0);
		expect(search("!!").total).toBe(0);
		expect(search("confirma", 1).results).toHaveLength(1);
		expect(search("confirma", 1).total).toBe(3);
	});
	it("highlights safe text ranges without altering original accented text", () => {
		const text = "Confirmação e experiência com IA.";
		expect(
			matchRanges(text, "confirmacao ia").map(({ start, end }) =>
				text.slice(start, end),
			),
		).toEqual(["Confirmação", "IA"]);
		expect(matchRanges("<script>alert(1)</script>", "script")).toHaveLength(2);
	});
	it("positions a bounded excerpt around a body match", () => {
		const text = `${"Contexto de leitura. ".repeat(35)}Encontre o perfil profissional aqui. ${"Mais contexto. ".repeat(20)}`;
		const result = createSearchEngine([document("/profile", "Pessoas", text)])(
			"perfil",
		).results[0];
		expect(result.excerpt).toContain("perfil profissional");
		expect(result.excerpt.length).toBeLessThan(200);
		expect(result.excerpt).toMatch(/^… /);
	});
});

it("finds navigation labels even when the editorial heading differs", () => {
	const page = {
		...document(
			"/product/overview",
			"Contexto para quem precisa responder",
			"Uma solicitação curta.",
		),
		pageLabel: "Visão do produto",
	};
	expect(createSearchEngine([page])("visao produto").results[0].path).toBe(
		page.path,
	);
	expect(createSearchEngine([page])("soli").total).toBe(1);
});

it("keeps results varied while retaining the count of matching passages", () => {
	const documents = Array.from({ length: 7 }, (_, index) => ({
		...document("/same-page", "Perfil", "Perfil profissional"),
		sectionId: `field-${index}`,
	}));
	const result = createSearchEngine([
		...documents,
		document("/other-page", "Perfil", "Perfil da loja"),
	])("perfil");
	expect(result.total).toBe(8);
	expect(
		result.results.filter((entry) => entry.path === "/same-page"),
	).toHaveLength(3);
	expect(result.results.some((entry) => entry.path === "/other-page")).toBe(
		true,
	);
});

it("shows a matching delivered section before repeating the same backlog page", () => {
	const backlog = Array.from({ length: 4 }, (_, index) => ({
		...document(
			"/product/backlog/notificacoes-push",
			"Notificações push",
			"Web Push publicado; validação física pendente.",
		),
		sectionId: `backlog-${index}`,
	}));
	const delivery = {
		...document(
			"/product/delivery",
			"Versão atual",
			"As notificações estão implementadas.",
			"Notificações e Web Push já implementados",
		),
		sectionId: "notificacoes",
	};
	const engineering = document(
		"/engineering/entregador",
		"Entregador",
		"As notificações estão publicadas.",
		"Notificações e Web Push no Entregador",
	);
	const find = createSearchEngine([...backlog, delivery, engineering]);
	for (const query of ["notificações", "notificações push", "push"]) {
		const results = find(query).results;
		expect(results.slice(0, 3).map((item) => item.path)).toEqual([
			backlog[0].path,
			delivery.path,
			engineering.path,
		]);
		expect(results[1].sectionId).toBe("notificacoes");
		expect(
			results.filter((item) => item.path === backlog[0].path),
		).toHaveLength(3);
	}
	expect(find("notificações", 2).results.map((item) => item.path)).toEqual([
		backlog[0].path,
		delivery.path,
	]);
	expect(find("notificações").total).toBe(6);
});
