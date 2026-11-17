import { useContext } from "react";
import { MotionPreferenceContext } from "../../../app/providers/motion-preference/context";

export function useMotionPreference() {
	const reduced = useContext(MotionPreferenceContext);
	if (reduced === undefined)
		throw new Error("MotionPreferenceProvider ausente");
	return reduced;
}
