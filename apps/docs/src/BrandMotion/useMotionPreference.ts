import { useContext } from "react";
import { MotionPreferenceContext } from "../motion-preference/context";

export function useMotionPreference() {
	const reduced = useContext(MotionPreferenceContext);
	if (reduced === undefined)
		throw new Error("MotionPreferenceProvider ausente");
	return reduced;
}
