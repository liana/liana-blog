// Rules for what may never be committed. Pure, so it can be tested without git.

// Paths that hold secrets or private notes. Anything under private/ is always refused.
const BLOCKED_PATHS = [
  /^private\//,
  /(^|\/)\.env($|\.(?!example$))/, // .env and .env.* except .env.example
  /(^|\/)\.envrc$/,
  /\.(pem|key|p12|pfx)$/i,
  /-key\.json$/i,
  /credentials[^/]*\.json$/i,
  /(^|\/)id_(rsa|ed25519|ecdsa)$/,
];

// Key shapes for common services, plus private key blocks.
const KEY_PATTERNS = [
  { name: "AWS access key", pattern: /\b(AKIA|ASIA)[0-9A-Z]{16}\b/ },
  { name: "Anthropic key", pattern: /sk-ant-[A-Za-z0-9_-]{20,}/ },
  { name: "OpenAI key", pattern: /\bsk-(proj-)?[A-Za-z0-9_-]{32,}/ },
  { name: "GitHub token", pattern: /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}\b|\bgithub_pat_[A-Za-z0-9_]{40,}\b/ },
  { name: "Google API key", pattern: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: "Slack token", pattern: /\bxox[abposr]-[A-Za-z0-9-]{10,}/ },
  { name: "Private key", pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
];

// A password word followed by a value: "password: x", "pwd=x", or a value in backticks or quotes
// right after it. Names of env vars and secrets (ALL_CAPS), ${{ }} and $VAR references,
// and obvious placeholders are allowed, so docs can say where a password lives.
const PASSWORD_WORD = /\b(pass(word)?s?|passwd|pwd)\b/i;
const VALUE_AFTER = [
  /\b(?:pass(?:word)?|passwd|pwd)\b\s*[:=]\s*["'`]?([^\s"'`,;)]+)/gi,
  // a quoted value soon after the word: "password changed from `x`", "the password is \"x\""
  /\b(?:pass(?:word)?s?|passwd|pwd)\b[^`".\n]{0,30}[`"]([^`"\s]{4,})[`"]/gi,
];
const ALLOWED_VALUE = [
  /^\$/, // $VAR, ${{ secrets.X }}
  /^[A-Z][A-Z0-9_]*$/, // FTP_PASSWORD
  /^[<[{(].*[>\]})]$/, // <your-password>, [redacted]
  /^(your|example|placeholder|changeme|redacted|x{3,}|\*{3,})/i,
  /^--?[a-z-]+$/, // --env-password
];

function blockedPath(path) {
  return BLOCKED_PATHS.some((rule) => rule.test(path));
}

function passwordValues(line) {
  if (!PASSWORD_WORD.test(line)) return [];
  const found = [];
  for (const re of VALUE_AFTER) {
    for (const m of line.matchAll(re)) {
      const v = m[1];
      if (v && !ALLOWED_VALUE.some((ok) => ok.test(v))) found.push(v);
    }
  }
  return found;
}

// Returns a description of every problem in the text, with line numbers for passwords.
function findSecrets(text) {
  const problems = KEY_PATTERNS.filter((k) => k.pattern.test(text)).map((k) => `matches the shape of a secret (${k.name})`);
  text.split("\n").forEach((line, i) => {
    if (passwordValues(line).length) problems.push(`line ${i + 1}: looks like a password value`);
  });
  return problems;
}

module.exports = { blockedPath, findSecrets };
