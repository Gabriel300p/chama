import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "../../primitives/Button/Button";

function CopyValue({ value, label }: { value: string; label: string }) {
	const [result, setResult] = useState<"idle" | "copied" | "error">("idle");
	const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);
	const copy = async () => {
		clearTimeout(timer.current);
		try {
			await navigator.clipboard.writeText(value);
			setResult("copied");
		} catch {
			setResult("error");
		}
		timer.current = setTimeout(() => setResult("idle"), 3000);
	};
	return (
		<span className="inline-flex flex-wrap items-center gap-1">
			<Button
				variant="ghost"
				size="icon"
				className="size-11 min-h-11 shrink-0 text-muted-foreground"
				aria-label={`Copiar ${label}`}
				onClick={() => void copy()}
			>
				{result === "copied" ? (
					<CheckIcon className="size-4 text-success" />
				) : (
					<CopyIcon className="size-4" />
				)}
			</Button>
			<output className="text-xs text-muted-foreground">
				{result === "copied"
					? "Copiado"
					: result === "error"
						? "Selecione o texto para copiar."
						: ""}
			</output>
		</span>
	);
}
export { CopyValue };
