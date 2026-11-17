import type { Participant } from "@chama/domain";
import type { ReactNode } from "react";
import { HeaderActions } from "../../../shared/HeaderActions";
import { formatBrasiliaTime } from "../../../shared/time";
import { QrCode } from "../../push/QrCode/QrCode";
export function CourierHeader({
	pair,
	shared,
	children,
}: {
	pair: Participant;
	shared: boolean;
	children: ReactNode;
}) {
	const hour = Number(formatBrasiliaTime(new Date().toISOString()).slice(0, 2));
	const greeting =
		hour >= 5 && hour < 12
			? "Bom dia"
			: hour < 18 && hour >= 12
				? "Boa tarde"
				: "Boa noite";
	const emoji =
		greeting === "Bom dia" ? "🌅" : greeting === "Boa tarde" ? "☀️" : "🌙";
	return (
		<header className="app-header">
			<div className="user-menu min-w-0 flex-1">
				<span className="user-name block min-w-0 truncate font-(family-name:--font-display) text-lg font-semibold leading-snug tracking-tight text-(--text) min-[360px]:text-xl">
					{greeting},{" "}
					<strong className="font-bold">{pair.courier.split(" ")[0]}</strong>
					<span
						className="greeting-emoji ml-1.5 text-base font-normal min-[360px]:text-lg"
						aria-hidden="true"
					>
						{emoji}
					</span>
				</span>
			</div>
			<HeaderActions>
				{shared && <QrCode key={pair.id} pair={pair} />}
				{children}
			</HeaderActions>
		</header>
	);
}
