import type { Participant } from "@chama/domain";
import { useMobileDevice } from "../../../shared/useMobileDevice";
import { InstallApp } from "../../installation/index";
import { QrDrawer } from "./QrDrawer";

export function QrCode({ pair }: { pair: Participant }) {
	const mobile = useMobileDevice();
	return mobile ? <InstallApp variant="header" /> : <QrDrawer pair={pair} />;
}
