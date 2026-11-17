import type { Participant } from "@chama/domain";
import { InstallApp } from "../InstallApp";
import { useMobileDevice } from "../shared/useMobileDevice";
import { QrDrawer } from "./QrDrawer";

export function QrCode({ pair }: { pair: Participant }) {
	const mobile = useMobileDevice();
	return mobile ? <InstallApp variant="header" /> : <QrDrawer pair={pair} />;
}
