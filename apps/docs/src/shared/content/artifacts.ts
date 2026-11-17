const ArtifactRoutes: Record<string, { path: string; label: string }> = {
	V00: { path: "/product/journey", label: "Visão do serviço" },
	B01: { path: "/product/journey", label: "Blueprint" },
	J01: { path: "/product/journey", label: "Jornada da Loja" },
	J02: { path: "/product/journey", label: "Jornada do Entregador" },
	J03: { path: "/product/journey", label: "Jornada da Operação" },
	F01: { path: "/patterns/contact-request", label: "Solicitar contato" },
	F02: { path: "/patterns/return-and-confirm", label: "Retornar e confirmar" },
	F03: {
		path: "/product/backlog/apoio-operacional",
		label: "Apoio e ciência · backlog",
	},
	F04: { path: "/patterns/admin-follow-up", label: "Consulta da operação" },
	F05: {
		path: "/patterns/store-availability",
		label: "Disponibilidade da loja",
	},
	A01: { path: "/engineering/architecture", label: "Navegação dos apps" },
	A02: { path: "/engineering/architecture", label: "Arquitetura e reuso" },
	A03: { path: "/engineering/architecture", label: "Sequência de confirmação" },
	S01: { path: "/patterns/states", label: "Contato e apoio" },
	S02: { path: "/patterns/states", label: "Disponibilidade" },
	S03: { path: "/patterns/states", label: "Consulta e recuperação" },
};
const HistoricalArtifacts: Record<string, string> = {
	F00: "419e735a39f68111a289f08661caed9f",
	F06: "419e735a39f681de88abd53df9b6d0cc",
	F07: "419e735a39f681888f35c8d10a462fa1",
	F08: "419e735a39f681cbb651faac1b397efc",
};
export { ArtifactRoutes, HistoricalArtifacts };
