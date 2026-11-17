import {
	TokenLabels,
	tokenVariable,
} from "../../../shared/components/theme-tokens";
import { useThemeTokens } from "../../../shared/components/useThemeTokens";

const SwatchClasses: Record<string, string> = {
	background: "bg-(--chama-ui-background)",
	surface: "bg-(--chama-ui-surface)",
	surfaceRaised: "bg-(--chama-ui-surface-raised)",
	textPrimary: "bg-(--chama-ui-text-primary)",
	textSecondary: "bg-(--chama-ui-text-secondary)",
	borderSubtle: "bg-(--chama-ui-border-subtle)",
	borderControl: "bg-(--chama-ui-border-control)",
	actionBackground: "bg-(--chama-ui-action-background)",
	actionText: "bg-(--chama-ui-action-text)",
	actionHover: "bg-(--chama-ui-action-hover)",
	actionPressed: "bg-(--chama-ui-action-pressed)",
	focus: "bg-(--chama-ui-focus)",
	supportBackground: "bg-(--chama-ui-support-background)",
	supportText: "bg-(--chama-ui-support-text)",
	disabledBackground: "bg-(--chama-ui-disabled-background)",
	disabledText: "bg-(--chama-ui-disabled-text)",
	success: "bg-(--chama-ui-success)",
	warning: "bg-(--chama-ui-warning)",
	error: "bg-(--chama-ui-error)",
	info: "bg-(--chama-ui-info)",
	link: "bg-(--chama-ui-link)",
};
export function TokenSwatches({ roles }: { roles: string[] }) {
	const { values } = useThemeTokens();
	return (
		<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
			{roles.map((role) => (
				<div
					key={role}
					className="min-w-0 overflow-hidden rounded-xl border border-border bg-card"
				>
					<div
						className={`min-h-24 border-b border-border ${SwatchClasses[role]}`}
						aria-hidden="true"
					/>
					<dl className="p-4">
						<dt className="text-sm font-semibold">{TokenLabels[role]}</dt>
						<dd
							className="mt-2 font-mono text-xs text-muted-foreground"
							data-token={role}
						>
							{values[role] || "…"}
						</dd>
						<dd className="mt-2 break-all font-mono text-[10px] leading-relaxed text-muted-foreground">
							{tokenVariable(role)}
						</dd>
					</dl>
				</div>
			))}
		</div>
	);
}
