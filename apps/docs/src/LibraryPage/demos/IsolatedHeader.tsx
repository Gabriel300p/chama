import { AppHomeHeader, Button } from "@chama/ui";

import { useState } from "react";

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
