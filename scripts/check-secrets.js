// Refuses secrets in git. Default: checks what is staged (run by the pre-commit hook).
// --all: checks every tracked file (run by npm run check:secrets and the deploy workflow).
const { execFileSync } = require("node:child_process");
const { readFileSync } = require("node:fs");
const { blockedPath, findSecrets } = require("./secrets-rules.js");

const all = process.argv.includes("--all");
const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

const files = (all ? git("ls-files") : git("diff", "--cached", "--name-only", "--diff-filter=ACMR"))
  .split("\n")
  .filter(Boolean);

// The rules and their tests hold password-shaped examples on purpose; nothing else is exempt.
const SELF = new Set(["scripts/secrets-rules.js", "scripts/secrets-rules.test.js"]);
const BINARY = /\.(png|jpe?g|gif|webp|ico|svg|pdf|woff2?|ttf|otf|mp4|mov)$/i;
const problems = [];
for (const file of files) {
  if (blockedPath(file)) {
    problems.push(`${file}: this path never goes in git`);
    continue;
  }
  if (SELF.has(file) || BINARY.test(file) || file === "package-lock.json") continue;
  let text;
  try {
    text = all ? readFileSync(file, "utf8") : git("show", `:${file}`);
  } catch {
    continue; // deleted from the working copy, or unreadable
  }
  for (const p of findSecrets(text)) problems.push(`${file}: ${p}`);
}

if (problems.length) {
  console.error("Secret check failed:\n  " + problems.join("\n  "));
  console.error("Passwords and keys go in GitHub Secrets or private/ (gitignored), never in a tracked file.");
  process.exit(1);
}
console.log(`Secret check passed (${files.length} ${all ? "tracked" : "staged"} files).`);
