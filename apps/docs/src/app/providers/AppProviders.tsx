import type { ReactNode } from "react";
import { MotionPreferenceProvider } from "../../motion-preference/MotionPreferenceProvider";
export function AppProviders({ children }: { children: ReactNode }) {
	return <MotionPreferenceProvider>{children}</MotionPreferenceProvider>;
}
