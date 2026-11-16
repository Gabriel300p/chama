import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

/** Stage the single reviewed release into an ignored app distribution. */
export function prepareBrandAssets() {
 const workspace = new URL("../../../", import.meta.url);
 const output = fileURLToPath(new URL("../.brand-assets/", import.meta.url));
 execFileSync("python3", [fileURLToPath(new URL("tools/brand/stage.py", workspace)), output, "--landing"], { stdio: "inherit" });
 return output;
}
