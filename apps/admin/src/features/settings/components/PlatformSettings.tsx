import type { useSettingsForms } from "../hooks/useSettingsForms";
import { AttentionSettings } from "./AttentionSettings";
import { ResetPlatformSettings } from "./ResetPlatformSettings";

function PlatformSettings({
	forms,
}: {
	forms: ReturnType<typeof useSettingsForms>;
}) {
	return (
		<section
			id="ajustes-da-plataforma"
			aria-labelledby="platform-heading"
			className="rounded-3xl bg-card px-5 pt-5 shadow-admin-shell sm:px-6 sm:pt-6"
		>
			<h2
				id="platform-heading"
				className="themed:font-brand-heading themed:font-display font-display text-lg font-semibold tracking-tight"
			>
				Ajustes da plataforma
			</h2>
			<div className="mt-2 divide-y divide-border/50">
				<AttentionSettings forms={forms} />
				<ResetPlatformSettings
					dirty={forms.dirty}
					busy={forms.mutation.isPending}
					saved={forms.resetAttention}
				/>
			</div>
		</section>
	);
}
export { PlatformSettings };
