import {
	AppHomeHeader,
	Brand,
	Button,
	ContactDetail,
	DashboardShell,
	Input,
	MetricCard,
	Modal,
	Pagination,
	StateTransition,
} from "@chama/ui";
import { ChartBarIcon } from "@phosphor-icons/react";
import {
	useEffect,
	useId,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import { getTheme, subscribeTheme } from "../theme";

export function ExampleFrame({ path, title }: { path: string; title: string }) {
	const frame = useRef<HTMLIFrameElement>(null);
	const theme = useSyncExternalStore(subscribeTheme, getTheme);
	function apply() {
		const root = frame.current?.contentDocument?.documentElement;
		if (root) {
			root.dataset.docsTheme = theme;
			root.dataset.chamaTheme = theme;
		}
	}
	useEffect(() => {
		const root = frame.current?.contentDocument?.documentElement;
		if (root) {
			root.dataset.docsTheme = theme;
			root.dataset.chamaTheme = theme;
		}
	}, [theme]);
	return (
		<iframe
			className="docs-example-frame"
			ref={frame}
			onLoad={apply}
			src={`${import.meta.env.BASE_URL}examples/${path}`}
			title={title}
		/>
	);
}
export function BrandDemo() {
	const [compact, setCompact] = useState(false);
	return (
		<div className="docs-component-demo">
			<label className="docs-check">
				<input
					type="checkbox"
					checked={compact}
					onChange={(e) => setCompact(e.target.checked)}
				/>
				Símbolo compacto
			</label>
			<div className="docs-demo-stage">
				<Brand variant="approved" compact={compact} />
			</div>
			<pre>
				<code>{`<Brand variant="approved" compact={${compact}} />`}</code>
			</pre>
		</div>
	);
}
export function ModalDemo() {
	const [open, setOpen] = useState(false);
	const id = useId();
	return (
		<div className="docs-component-demo">
			<Button type="button" onClick={() => setOpen(true)}>
				Abrir diálogo de exemplo
			</Button>
			<Modal
				open={open}
				onOpenChange={setOpen}
				title="Contexto do contato"
				description="Demonstração local. Nenhum dado é enviado."
			>
				<label htmlFor={id}>Observação de exemplo</label>
				<Input id={id} placeholder="Digite para experimentar" />
				<div className="dialog-actions">
					<Button
						variant="outline"
						type="button"
						onClick={() => setOpen(false)}
					>
						Concluir exemplo
					</Button>
				</div>
			</Modal>
		</div>
	);
}
export function PaginationDemo() {
	const [page, setPage] = useState(1);
	const [total, setTotal] = useState(25);
	const id = useId();
	return (
		<div className="docs-component-demo">
			<label htmlFor={id}>Quantidade de contatos fictícios</label>
			<select
				id={id}
				value={total}
				onChange={(e) => {
					setTotal(Number(e.target.value));
					setPage(1);
				}}
			>
				{[0, 7, 25].map((value) => (
					<option key={value} value={value}>
						{value} contatos
					</option>
				))}
			</select>
			<Pagination page={page} total={total} onChange={setPage} />
			<output aria-live="polite">
				{total > 10
					? `Página demonstrada: ${page}`
					: `Lista com ${total} contatos, sem paginação.`}
			</output>
		</div>
	);
}
export function MetricDemo() {
	const [compact, setCompact] = useState(false);
	const [inline, setInline] = useState(false);
	const [tone, setTone] = useState<
		| "neutral"
		| "success"
		| "danger"
		| "info"
		| "warning"
		| "accent"
		| "negative"
		| "positive"
	>("neutral");
	const id = useId();
	return (
		<div className="docs-component-demo">
			<div className="docs-demo-controls">
				<label className="docs-check">
					<input
						type="checkbox"
						checked={compact}
						onChange={(e) => setCompact(e.target.checked)}
					/>
					Compacto
				</label>
				<label className="docs-check">
					<input
						type="checkbox"
						checked={inline}
						onChange={(e) => setInline(e.target.checked)}
					/>
					Sem cartão
				</label>
				<div>
					<label htmlFor={id}>Tom do indicador</label>
					<select
						id={id}
						value={tone}
						onChange={(e) => setTone(e.target.value as typeof tone)}
					>
						{[
							"neutral",
							"accent",
							"success",
							"positive",
							"danger",
							"negative",
							"info",
							"warning",
						].map((value) => (
							<option key={value}>{value}</option>
						))}
					</select>
				</div>
			</div>
			<MetricCard
				label="Contatos demonstrativos"
				value="42"
				caption="Exemplo fictício · sem dados de operação"
				density={compact ? "compact" : "comfortable"}
				layout={inline ? "inline" : "card"}
				icon={<ChartBarIcon />}
				tone={tone}
				trend={{ label: "Variação demonstrativa", value: "+4", tone }}
			/>
			<pre>
				<code>{`<MetricCard label="Contatos demonstrativos" value="42"\n  density="${compact ? "compact" : "comfortable"}" layout="${inline ? "inline" : "card"}"\n  tone="${tone}" />`}</code>
			</pre>
		</div>
	);
}
const sample = {
	id: "DEMO-042",
	reference: "042",
	message:
		"Pode ligar para combinar o retorno? O contexto está reunido neste exemplo.",
	store: "Loja de exemplo",
	courier: "Entregador de exemplo",
	phone: "(11) 0000-0000",
	contactName: "Joana",
	events: [
		{
			kind: "created" as const,
			at: "2026-11-16T12:00:00Z",
			actor: "Loja de exemplo",
		},
		{
			kind: "notified" as const,
			at: "2026-11-16T12:00:02Z",
			actor: "Serviço demonstrativo",
		},
	],
};
export function ContactDemo() {
	const [open, setOpen] = useState(false);
	const [confirmed, setConfirmed] = useState(false);
	const [long, setLong] = useState(false);
	const contact = {
		...sample,
		status: confirmed ? ("attended" as const) : ("pending" as const),
		message: long ? Array(18).fill(sample.message).join("\n") : sample.message,
		events: confirmed
			? [
					...sample.events,
					{
						kind: "confirmed" as const,
						at: "2026-11-16T12:04:00Z",
						actor: sample.courier,
					},
				]
			: sample.events,
	};
	return (
		<div className="docs-component-demo">
			<div className="docs-demo-controls">
				<label className="docs-check">
					<input
						type="checkbox"
						checked={confirmed}
						onChange={(e) => setConfirmed(e.target.checked)}
					/>
					Conversa confirmada
				</label>
				<label className="docs-check">
					<input
						type="checkbox"
						checked={long}
						onChange={(e) => setLong(e.target.checked)}
					/>
					Mensagem longa
				</label>
			</div>
			<Button type="button" onClick={() => setOpen(true)}>
				Mostrar detalhe de exemplo
			</Button>
			<ContactDetail
				contact={open ? contact : undefined}
				close={() => setOpen(false)}
			/>
		</div>
	);
}
export function HeaderDemo() {
	const [name, setName] = useState("Joana Silva");
	const id = useId();
	return (
		<div className="docs-component-demo">
			<label htmlFor={id}>Nome de exibição</label>
			<Input id={id} value={name} onChange={(e) => setName(e.target.value)} />
			<ExampleFrame
				path={`app-home-header?name=${encodeURIComponent(name)}`}
				title="Demonstração isolada de AppHomeHeader"
			/>
		</div>
	);
}
export function TransitionDemo() {
	const [state, setState] = useState("pending");
	return (
		<div className="docs-component-demo">
			<Button
				type="button"
				onClick={() =>
					setState((current) =>
						current === "pending" ? "attended" : "pending",
					)
				}
			>
				Alternar conteúdo
			</Button>
			<div className="docs-demo-stage">
				<StateTransition identity={state}>
					<p>
						{state === "pending" ? "Aguardando retorno" : "Conversa confirmada"}
					</p>
				</StateTransition>
			</div>
			<output aria-live="polite">
				Estado demonstrado:{" "}
				{state === "pending" ? "aguardando retorno" : "conversa confirmada"}.
			</output>
		</div>
	);
}
export function DashboardDemo() {
	return (
		<ExampleFrame
			path="dashboard-shell"
			title="Demonstração isolada de DashboardShell"
		/>
	);
}
export function IsolatedHeader() {
	const [help, setHelp] = useState(false);
	const name = new URLSearchParams(location.search).get("name");
	return (
		<main className="docs-isolated-header">
			<AppHomeHeader
				greeting="Bom dia"
				userName={name}
				rightSlot={
					<Button
						variant="outline"
						type="button"
						onClick={() => setHelp((current) => !current)}
					>
						Ajuda
					</Button>
				}
			/>
			<output>
				{help
					? "Demonstração local do espaço de ação do cabeçalho."
					: "Exemplo de cabeçalho de uma tela inicial."}
			</output>
		</main>
	);
}
export function IsolatedDashboard() {
	const [active, setActive] = useState("Contatos");
	const items = ["Contatos", "Atividade"];
	return (
		<DashboardShell
			sidebar={
				<aside className="docs-sample-sidebar">
					<Brand variant="approved" />
					<nav aria-label="Navegação de exemplo">
						{items.map((item) => (
							<Button
								variant="ghost"
								type="button"
								key={item}
								aria-pressed={active === item}
								onClick={() => setActive(item)}
							>
								{item}
							</Button>
						))}
					</nav>
				</aside>
			}
			topBar={
				<header className="docs-sample-topbar">
					<span>Operação demonstrativa</span>
					<span>Dados fictícios</span>
				</header>
			}
			mobileNavigation={
				<nav
					className="docs-sample-mobile"
					aria-label="Navegação móvel de exemplo"
				>
					{items.map((item) => (
						<Button
							variant="ghost"
							type="button"
							key={item}
							aria-pressed={active === item}
							onClick={() => setActive(item)}
						>
							{item}
						</Button>
					))}
				</nav>
			}
			mainClassName="docs-sample-main"
		>
			<h1>{active}</h1>
			<p>
				Estrutura demonstrativa. A navegação muda o conteúdo local, sem acessar
				dados dos apps.
			</p>
			<div aria-live="polite">
				<MetricCard
					label={
						active === "Contatos" ? "Contatos de exemplo" : "Eventos de exemplo"
					}
					value={active === "Contatos" ? "42" : "8"}
					caption="Sem dados de operação real"
				/>
			</div>
		</DashboardShell>
	);
}
