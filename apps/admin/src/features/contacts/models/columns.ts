const ContactColumns = [
	{ id: "reference", label: "Pedido", required: true },
	{ id: "createdAt", label: "Data de criação" },
	{ id: "store", label: "Loja / contato" },
	{ id: "courier", label: "Entregador" },
	{ id: "status", label: "Situação" },
	{ id: "waiting", label: "Espera" },
	{ id: "details", label: "Detalhes", required: true },
];
function contactHidden(value: string) {
	return ContactColumns.filter(
		(column) => !column.required && value.split(",").includes(column.id),
	)
		.map((column) => column.id)
		.join(",");
}
export { ContactColumns, contactHidden };
