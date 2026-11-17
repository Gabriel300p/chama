import { cn } from "@chama/ui/utils";
import {
	ArrowUpRight,
	Circle,
	Cursor,
	GridFour,
	TextAa,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";

const chapters = {
	colors: {
		number: "01",
		title: "Cores e temas",
		description: "Identidade, significado e contraste.",
		path: "/foundations/colors",
	},
	typography: {
		number: "02",
		title: "Tipografia",
		description: "Voz, hierarquia e ritmo de leitura.",
		path: "/foundations/typography",
	},
	layout: {
		number: "03",
		title: "Composição e superfícies",
		description: "Espaço para organizar e dar clareza.",
		path: "/foundations/layout",
	},
	iconography: {
		number: "04",
		title: "Iconografia",
		description: "Símbolos que ajudam a reconhecer.",
		path: "/foundations/iconography",
	},
	interaction: {
		number: "05",
		title: "Interação e movimento",
		description: "Respostas que tornam as ações claras.",
		path: "/foundations/interaction",
	},
} as const;

export function FoundationChapterCard({
	chapter,
}: {
	chapter: keyof typeof chapters;
}) {
	const item = chapters[chapter];
	return (
		<Link
			to={item.path}
			className={cn(
				"group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-foreground transition-colors hover:border-editorial focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none",
				chapter === "iconography" || chapter === "interaction"
					? "lg:col-span-3"
					: "lg:col-span-2",
			)}
		>
			<div
				aria-hidden="true"
				className={cn(
					"flex h-36 items-center justify-center overflow-hidden border-b border-border sm:h-44",
					chapter === "colors" &&
						"bg-editorial-surface text-editorial-foreground",
					chapter === "typography" && "bg-identity-cream text-identity-teal",
					chapter === "layout" && "bg-secondary text-editorial",
					chapter === "iconography" && "bg-editorial-soft text-editorial",
					chapter === "interaction" && "bg-identity-teal text-identity-cream",
				)}
			>
				{chapter === "colors" && (
					<div className="flex -space-x-5">
						<span className="size-16 rounded-full bg-identity-teal" />
						<span className="size-16 rounded-full bg-identity-sage ring-4 ring-editorial-surface" />
						<span className="size-16 rounded-full bg-identity-orange ring-4 ring-editorial-surface" />
					</div>
				)}
				{chapter === "typography" && <TextAa size={88} weight="regular" />}
				{chapter === "layout" && <GridFour size={80} weight="light" />}
				{chapter === "iconography" && (
					<div className="flex items-center gap-5">
						<Circle size={40} weight="regular" />
						<ArrowUpRight size={56} weight="regular" />
						<Cursor size={40} weight="regular" />
					</div>
				)}
				{chapter === "interaction" && (
					<div className="flex items-center gap-5">
						<span className="size-4 rounded-full border border-identity-cream" />
						<span className="h-px w-14 bg-identity-cream/50" />
						<span className="size-8 rounded-full bg-identity-sage" />
						<ArrowUpRight size={32} weight="regular" />
					</div>
				)}
			</div>
			<div className="flex flex-1 flex-col p-5 sm:p-6">
				<div className="mb-4 flex items-center justify-between gap-4 text-brand-link">
					<span className="font-mono text-xs">{item.number}</span>
					<ArrowUpRight
						size={20}
						aria-hidden="true"
						className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
					/>
				</div>
				<h3 className="font-display text-xl font-brand-heading leading-snug">
					{item.title}
				</h3>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					{item.description}
				</p>
			</div>
		</Link>
	);
}
