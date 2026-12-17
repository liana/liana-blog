// Run with: node --test scripts/
// Fake secrets are assembled from pieces so this file passes the secret check itself.
const test = require("node:test");
const assert = require("node:assert");
const { blockedPath, findSecrets } = require("./secrets-rules.js");

const pw = "Hunter" + "2isMyPass";

test("blocks secret and private paths", () => {
  for (const p of ["private/HANDOFF.md", ".env", ".env.local", "deploy.pem", "gcp-key.json", "aws-credentials.json"]) {
    assert.ok(blockedPath(p), p);
  }
  for (const p of [".env.example", "src/index.njk", "scripts/check-secrets.js"]) {
    assert.ok(!blockedPath(p), p);
  }
});

test("catches password values in notes", () => {
  for (const line of [
    `- Password changed from \`${pw}\` to \`x${pw}\``,
    `password: ${pw}`,
    `FTP pwd=${pw}`,
    `the SFTP password is "${pw}"`,
  ]) {
    assert.ok(findSecrets(line).length, line);
  }
});

test("allows naming where a password lives", () => {
  for (const line of [
    "LFTP_PASSWORD: ${{ secrets.FTP_PASSWORD }}",
    "open -u user --env-password sftp://host",
    "Update the `FTP_PASSWORD` secret on GitHub",
    "Avoid special characters in passwords",
    "password: <your-password>",
    "The hook refuses blocked paths (`.env`, `private/`) and password values. Rules: `scripts/secrets-rules.js`",
  ]) {
    assert.deepStrictEqual(findSecrets(line), [], line);
  }
});

test("catches key shapes", () => {
  assert.ok(findSecrets("AKIA" + "ABCDEFGHIJKLMNOP").length);
  assert.ok(findSecrets("-----BEGIN RSA " + "PRIVATE KEY-----").length);
});
