import { Radio } from "lucide-react";

function Brand() {
	return (
		<span className="brand">
			<span className="brand-symbol">
				<Radio aria-hidden="true" size={23} strokeWidth={2.5} />
			</span>
			<span>
				chama<span className="brand-dot">.</span>
			</span>
		</span>
	);
}

export { Brand };
