import { AppHomeHeader } from "@chama/ui/app-home-header";
import { Button } from "@chama/ui/button";

import { useState } from "react";

export function IsolatedHeader() {
	const [help, setHelp] = useState(false);
	const name = new URLSearchParams(location.search).get("name");
	return (
		<main
			className={
				"docs-isolated-header p-6 [&_>_p]:mt-6 [&_>_p]:text-size-sm max-650:p-4 [&_>_output]:block [&_>_output]:mt-6 [&_>_output]:text-size-sm"
			}
		>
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
