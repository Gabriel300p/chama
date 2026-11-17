import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { SearchPanelProps } from "./panel-types";
import { SearchDialog } from "./SearchDialog";

const client = new QueryClient();
export function SearchPanel(props: SearchPanelProps) {
	return (
		<QueryClientProvider client={client}>
			<SearchDialog {...props} />
		</QueryClientProvider>
	);
}
