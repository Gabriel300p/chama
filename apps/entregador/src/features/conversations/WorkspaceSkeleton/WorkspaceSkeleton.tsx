import { HeaderActions } from "../../../shared/HeaderActions";
import { useMobileDevice } from "../../../shared/useMobileDevice";
import { useInstallState } from "../../installation/index";
import "./styles.css";

export function WorkspaceSkeleton({ shared = true }: { shared?: boolean }) {
	const mobile = useMobileDevice();
	const installation = useInstallState();
	return (
		<div
			className={
				"courier-skeleton [&_.skeleton-block]:rounded-[7px] [&_.skeleton-block]:bg-(--skeleton-fill) [&_.skeleton-block]:animate-[courier-skeleton-pulse_1.8s_ease-in-out_infinite] [&_.skeleton-greeting]:w-[min(48%,_210px)] [&_.skeleton-circle]:w-12 [&_.skeleton-circle]:h-12 [&_.skeleton-circle]:shrink-0 [&_.skeleton-circle]:rounded-full [&_.skeleton-content]:pt-10 [&_.skeleton-content]:px-5.5 [&_.skeleton-content]:pb-6 [&_.skeleton-card]:p-6 [&_.skeleton-card]:rounded-3xl [&_.skeleton-card]:bg-(--surface) [&_.skeleton-store]:flex [&_.skeleton-row]:flex [&_.skeleton-actions]:flex [&_.skeleton-store]:items-center [&_.skeleton-row]:items-center [&_.skeleton-actions]:items-center [&_.skeleton-store]:gap-3.5 [&_.skeleton-row]:gap-3.5 [&_.skeleton-actions]:gap-3.5 [&_.skeleton-logo]:w-10.5 [&_.skeleton-logo]:h-10.5 [&_.skeleton-logo]:shrink-0 [&_.skeleton-logo]:rounded-[13px] [&_.skeleton-copy]:grid [&_.skeleton-copy]:gap-2.5 [&_.skeleton-copy]:flex-1 [&_.skeleton-copy]:min-w-0 [&_.skeleton-line]:w-full [&_.skeleton-line]:h-3 [&_.skeleton-wide]:w-[78%] [&_.skeleton-short]:w-[52%] [&_.skeleton-order]:w-11 [&_.skeleton-order]:h-8 [&_.skeleton-observation]:grid [&_.skeleton-observation]:gap-3.5 [&_.skeleton-observation]:mt-6.5 [&_.skeleton-observation]:pt-6.5 [&_.skeleton-observation]:border-t [&_.skeleton-observation]:[border-top-style:solid] [&_.skeleton-observation]:border-t-(--line) [&_.skeleton-actions]:mt-9 [&_.skeleton-confirm]:flex-1 [&_.skeleton-confirm]:h-14 [&_.skeleton-confirm]:rounded-[99px] [&_.skeleton-list]:pt-8 [&_.skeleton-section-title]:w-[58%] [&_.skeleton-section-title]:h-5.25 [&_.skeleton-section-title]:mb-3 [&_.skeleton-row]:py-5.5 [&_.skeleton-row]:px-0 [&_.skeleton-row]:border-b [&_.skeleton-row]:[border-bottom-style:solid] [&_.skeleton-row]:border-b-(--line) motion-reduce:[&_.skeleton-block]:animate-none"
			}
		>
			<output
				className={
					"sr-only absolute w-0.25 h-0.25 overflow-hidden whitespace-nowrap"
				}
			>
				Carregando suas conversas…
			</output>
			<div
				className={
					"app-header h-[calc(76px_+_env(safe-area-inset-top))] pt-[calc(env(safe-area-inset-top)_+_12px)] px-5.5 pb-0 flex items-center justify-between relative z-10 bg-transparent [&_.user-menu]:no-underline max-359:pl-4 max-359:pr-4 max-359:gap-2"
				}
				aria-hidden="true"
			>
				<div className="skeleton-block skeleton-greeting h-6 min-[360px]:h-7" />
				<HeaderActions>
					{shared && !(mobile && installation.installed) && (
						<div className="skeleton-block skeleton-circle" />
					)}
					<div className="skeleton-block skeleton-circle" />
				</HeaderActions>
			</div>
			<main id="content" aria-label="Conversas" aria-busy="true">
				<div className="skeleton-content" aria-hidden="true">
					<div className="skeleton-card">
						<div className="skeleton-store">
							<div className="skeleton-block skeleton-logo" />
							<div className="skeleton-copy">
								<div className="skeleton-block skeleton-line skeleton-wide" />
								<div className="skeleton-block skeleton-line skeleton-short" />
							</div>
							<div className="skeleton-block skeleton-order" />
						</div>
						<div className="skeleton-observation">
							<div className="skeleton-block skeleton-line skeleton-short" />
							<div className="skeleton-block skeleton-line" />
							<div className="skeleton-block skeleton-line skeleton-wide" />
						</div>
						<div className="skeleton-actions">
							<div className="skeleton-block skeleton-confirm" />
							<div className="skeleton-block skeleton-circle" />
						</div>
					</div>
					<div className="skeleton-list">
						<div className="skeleton-block skeleton-section-title" />
						<div className="skeleton-block skeleton-line skeleton-wide" />
						{[0, 1, 2].map((row) => (
							<div className="skeleton-row" key={row}>
								<div className="skeleton-block skeleton-logo" />
								<div className="skeleton-copy">
									<div className="skeleton-block skeleton-line skeleton-wide" />
									<div className="skeleton-block skeleton-line skeleton-short" />
								</div>
							</div>
						))}
					</div>
				</div>
			</main>
		</div>
	);
}
