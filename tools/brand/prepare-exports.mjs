import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const root = new URL("../../", import.meta.url);
execFileSync("python3", [fileURLToPath(new URL("tools/brand/stage.py", root)), fileURLToPath(new URL("output/brand-distribution", root))], { stdio: "inherit" });
