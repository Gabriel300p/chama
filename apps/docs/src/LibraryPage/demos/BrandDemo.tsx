import { Brand } from "@chama/ui/brand";

import { useState } from "react";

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
