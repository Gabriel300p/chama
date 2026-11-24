import { Link } from "@tanstack/react-router";
import { ArtifactRoutes } from "../content/artifacts";

function InlineContent({ text }: { text: string }) {
	let offset = 0;
	const parts = text
		.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g)
		.map((part) => {
			const token = { id: `inline-${offset}`, text: part };
			offset += part.length;
			return token;
		});

	return (
		<>
			{parts.map(({ text: part, id: key }) => {
				if (part.startsWith("**"))
					return <strong key={key}>{part.slice(2, -2)}</strong>;
				if (part.startsWith("`"))
					return <code key={key}>{part.slice(1, -1)}</code>;
				const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
				if (!match) return part;
				const code = match[1].match(
					/^(?:F0[0-8](?:\.[12])?|[AS]0[1-3]|B01|V00|J0[1-3])\b/,
				)?.[0];
				const artifact = code ? ArtifactRoutes[code.split(".")[0]] : undefined;
				if (artifact)
					return (
						<Link key={key} to={artifact.path} hash={`diagram-${code}`}>
							{match[1]}
						</Link>
					);
				if (match[2].startsWith("https://"))
					return (
						<a key={key} href={match[2]}>
							{match[1]}
						</a>
					);
				if (/^\/(?!\/)/.test(match[2]))
					return (
						<Link key={key} to={match[2]}>
							{match[1]}
						</Link>
					);
				return <span key={key}>{match[1]}</span>;
			})}
		</>
	);
}
export { InlineContent };
