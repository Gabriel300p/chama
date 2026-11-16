import { cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const destinations = {
	fonts: "fonts",
	tokens: "tokens",
	source: "source",
	logos: "logos/svg",
	icons: "icones",
};
for (const [source, destination] of Object.entries(destinations)) {
	const target = path.join(root, "docs/brand/final", destination);
	await mkdir(target, { recursive: true });
	await cp(path.join(root, "packages/assets/src", source), target, {
		recursive: true,
	});
}
console.log(
	"Brand distribution prepared from @chama/assets; generated copies are not editable sources.",
);
