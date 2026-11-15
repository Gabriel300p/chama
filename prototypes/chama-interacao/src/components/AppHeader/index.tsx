import { NativeSelect } from "#/components/ui/native-select";
import type { Pair, Role } from "../../domain/contracts";
import type { Appearance } from "../../hooks/useAppearance";

function AppHeader({
	role,
	pairs,
	identity,
	select,
	appearance,
	choose,
}: {
	role: Role;
	pairs: Pair[];
	identity: string;
	select: (id: string) => void;
	appearance: Appearance;
	choose: (mode: Appearance) => void;
}) {
	const store = role === "store";
	return (
		<header className="app-header">
			<div className="header-inner">
				<div className="wordmark">
					chama<span>{store ? "Portal da loja" : "Entregador"}</span>
				</div>
				<div className="header-controls">
					<label className="header-select" htmlFor="participant-select">
						<span>{store ? "Loja" : "Entregador"}</span>
						<NativeSelect
							id="participant-select"
							aria-label={store ? "Loja" : "Entregador"}
							value={identity}
							onChange={(event) => select(event.target.value)}
						>
							<option value="">Selecionar</option>
							{pairs.map((pair) => (
								<option key={pair.id} value={store ? pair.id : pair.courierId}>
									{store ? pair.storeName : pair.courierName}
								</option>
							))}
						</NativeSelect>
					</label>
					<label
						className="header-select appearance"
						htmlFor="appearance-select"
					>
						<span>Aparência</span>
						<NativeSelect
							id="appearance-select"
							aria-label="Aparência"
							value={appearance}
							onChange={(event) => choose(event.target.value as Appearance)}
						>
							<option value="system">Sistema</option>
							<option value="light">Claro</option>
							<option value="dark">Escuro</option>
						</NativeSelect>
					</label>
				</div>
			</div>
		</header>
	);
}
export { AppHeader };
