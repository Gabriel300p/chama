import type { ReactNode } from "react";
import type { Profile } from "#/domain/chama/types";

interface AppShellProps {
	profile: Profile;
	children: ReactNode;
}

export type { AppShellProps };
