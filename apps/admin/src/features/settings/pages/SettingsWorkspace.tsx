import { appPathname } from "@chama/config/navigation";
import type { AdminOperationSettings } from "@chama/domain";
import { useBlocker, useNavigate, useSearch } from "@tanstack/react-router";
import { Tabs } from "radix-ui";
import { AttentionSettings } from "../components/AttentionSettings";
import { AvailabilityList } from "../components/AvailabilityList";
import { TableSettings } from "../components/TableSettings";
import { UnsavedChangesDialog } from "../components/UnsavedChangesDialog";
import { useSettingsForms } from "../hooks/useSettingsForms";

function SettingsWorkspace({ settings }: { settings: AdminOperationSettings }) {
	const forms = useSettingsForms(settings.attentionMinutes);
	const search = useSearch({ strict: false });
	const navigate = useNavigate();
	const section = search.section === "table" ? "table" : "operation";
	const blocker = useBlocker({
		shouldBlockFn: ({ next }) =>
			appPathname(next.pathname) !== "/configuracoes" && forms.dirty,
		enableBeforeUnload: () => forms.dirty,
		withResolver: true,
	});
	return (
		<>
			<Tabs.Root
				value={section}
				onValueChange={(value) =>
					void navigate({
						to: "/configuracoes",
						search: { ...search, section: value },
						resetScroll: false,
					})
				}
			>
				<Tabs.List
					aria-label="Seções de configurações"
					className="mb-6 inline-flex gap-1 rounded-xl bg-card p-1"
				>
					{[
						{ value: "operation", label: "Operação" },
						{ value: "table", label: "Tabela" },
					].map((tab) => (
						<Tabs.Trigger
							key={tab.value}
							value={tab.value}
							className="min-h-12 rounded-lg px-5 text-sm text-muted-foreground transition-colors data-[state=active]:bg-secondary data-[state=active]:font-semibold data-[state=active]:text-foreground"
						>
							{tab.label}
						</Tabs.Trigger>
					))}
				</Tabs.List>
				<Tabs.Content
					value="operation"
					forceMount
					hidden={section !== "operation"}
					className="space-y-5"
				>
					<AvailabilityList settings={settings} />
					<AttentionSettings forms={forms} />
				</Tabs.Content>
				<Tabs.Content value="table" forceMount hidden={section !== "table"}>
					<TableSettings forms={forms} />
				</Tabs.Content>
			</Tabs.Root>
			<UnsavedChangesDialog
				open={blocker.status === "blocked"}
				stay={() => blocker.reset?.()}
				leave={() => blocker.proceed?.()}
			/>
		</>
	);
}
export { SettingsWorkspace };
