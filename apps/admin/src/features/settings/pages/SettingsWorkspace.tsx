import { appPathname } from "@chama/config/navigation";
import type { AdminOperationSettings } from "@chama/domain";
import { useBlocker } from "@tanstack/react-router";
import { AvailabilityList } from "../components/AvailabilityList";
import { PlatformSettings } from "../components/PlatformSettings";
import { UnsavedChangesDialog } from "../components/UnsavedChangesDialog";
import { useSettingsForms } from "../hooks/useSettingsForms";

function SettingsWorkspace({ settings }: { settings: AdminOperationSettings }) {
	const forms = useSettingsForms(settings.attentionMinutes);
	const blocker = useBlocker({
		shouldBlockFn: ({ next }) =>
			appPathname(next.pathname) !== "/configuracoes" && forms.dirty,
		enableBeforeUnload: () => forms.dirty,
		withResolver: true,
	});
	return (
		<>
			<div className="space-y-8">
				<AvailabilityList settings={settings} />
				<PlatformSettings forms={forms} />
			</div>
			<UnsavedChangesDialog
				open={blocker.status === "blocked"}
				stay={() => blocker.reset?.()}
				leave={() => blocker.proceed?.()}
			/>
		</>
	);
}
export { SettingsWorkspace };
