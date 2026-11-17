import { Input } from "@chama/ui/input";

import { useId, useState } from "react";

import { ExampleFrame } from "./ExampleFrame";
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
