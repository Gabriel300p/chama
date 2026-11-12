import { z } from "zod";

const phoneSchema = z
	.string()
	.trim()
	.refine(
		(value) => /^\+?[\d\s().-]+$/.test(value),
		"Use apenas números, espaços e parênteses.",
	)
	.transform((value) => value.replace(/\D/g, ""))
	.refine(
		(value) => /^\d{10,11}$/.test(value),
		"Informe um telefone com DDD (10 ou 11 dígitos).",
	);

const requestSchema = z.object({
	reference: z
		.string()
		.trim()
		.min(1, "Informe a referência do pedido.")
		.max(40, "Use até 40 caracteres."),
	contactName: z.string().trim().max(60, "Use até 60 caracteres."),
	phone: phoneSchema,
	message: z
		.string()
		.trim()
		.min(5, "Conte um pouco mais: use pelo menos 5 caracteres.")
		.max(500, "Use até 500 caracteres."),
});

const settingsSchema = z.object({
	storeName: z
		.string()
		.trim()
		.min(2, "Informe o nome da loja.")
		.max(60, "Use até 60 caracteres."),
	driverName: z
		.string()
		.trim()
		.min(2, "Informe o nome do entregador.")
		.max(60, "Use até 60 caracteres."),
	driverPhone: phoneSchema,
	acceptingRequests: z.boolean(),
});

const filterSchema = z.object({
	status: z.enum(["todos", "pendente", "atendida"]).catch("todos"),
	busca: z.string().max(120).catch(""),
	periodo: z.enum(["todos", "hoje"]).catch("todos"),
});

type RequestInput = z.input<typeof requestSchema>;
type RequestData = z.output<typeof requestSchema>;
type SettingsInput = z.input<typeof settingsSchema>;
type SettingsData = z.output<typeof settingsSchema>;
type RequestFilters = z.infer<typeof filterSchema>;

export { filterSchema, phoneSchema, requestSchema, settingsSchema };
export type {
	RequestData,
	RequestFilters,
	RequestInput,
	SettingsData,
	SettingsInput,
};
