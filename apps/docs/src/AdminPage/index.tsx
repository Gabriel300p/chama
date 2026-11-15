import { Flows } from "../content/flows";
import { PatternPage } from "../PatternPage";

function AdminPage() {
	return <PatternPage flow={Flows.admin} />;
}
export { AdminPage };
