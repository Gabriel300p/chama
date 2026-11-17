import rules from "../../../../../regras.md?raw";
import { extractDecisions } from "./extract-decisions";

const CanonicalDecisions = extractDecisions(rules);
export { CanonicalDecisions };
