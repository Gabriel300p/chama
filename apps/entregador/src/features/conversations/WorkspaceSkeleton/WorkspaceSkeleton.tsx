import { HeaderActions } from "../../../shared/HeaderActions";
import { useMobileDevice } from "../../../shared/useMobileDevice";
import { useInstallState } from "../../installation/InstallApp/useInstallState";
import "./styles.css";

export function WorkspaceSkeleton({ shared = true }: { shared?: boolean }) {
	const mobile = useMobileDevice();
	const installation = useInstallState();
	return (
		<div className="courier-skeleton">
			<output className="sr-only">Carregando suas conversas…</output>
			<div className="app-header" aria-hidden="true">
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
