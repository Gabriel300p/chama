import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const files = execFileSync(
	"git",
	["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
	{ encoding: "utf8" },
)
	.split("\0")
	.filter(Boolean);
const violations = [];
const forbidden =
	/(?:^|\/)(?:node_modules|\.nx|\.vercel|\.brand-assets|__pycache__|\.venv)(?:\/|$)|^output\/|(?:^|\/)\.env(?:\.|$)|\.(?:pem|key)$/;
const secrets = [
	/-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/,
	/\bgh[pousr]_[A-Za-z0-9]{30,}\b/,
	/\bgithub_pat_[A-Za-z0-9_]{40,}\b/,
	/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/,
	/\bsk-(?:proj-|ant-)?[A-Za-z0-9_-]{32,}\b/,
];
for (const file of new Set(files)) {
	if (!existsSync(file)) continue;
	if (forbidden.test(file))
		violations.push({ file, kind: "private or generated path" });
	const data = readFileSync(file);
	if (
		!data.includes(0) &&
		secrets.some((pattern) => pattern.test(data.toString("utf8")))
	)
		violations.push({ file, kind: "credential pattern; value withheld" });
}
if (violations.length) {
	console.error(JSON.stringify(violations, null, 2));
	process.exitCode = 1;
} else
	console.log(
		`PASS: ${new Set(files).size} source paths; generated/private paths excluded and credential patterns absent.`,
	);
