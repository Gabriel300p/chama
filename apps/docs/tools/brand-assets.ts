import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** Prepare distribution files from canonical packages/assets through brand:exports. */
export function prepareBrandAssets() {
 const workspace = new URL("../../../", import.meta.url);
 execFileSync(process.execPath, [fileURLToPath(new URL("tools/brand/prepare-exports.mjs",workspace))]);
 const output = new URL("../.brand-assets/", import.meta.url);
 mkdirSync(new URL("kit/", output), { recursive: true });
 for (const name of ["logos", "icones", "fonts", "tokens", "modelos", "aplicacoes", "README.md", "CREDITOS.md", "chama-brand-kit-v2-1-1.zip"]) {
  cpSync(new URL(`docs/brand/final/${name}`, workspace), new URL(`kit/${name}`, output), { recursive: true });
 }
 return fileURLToPath(output);
}
