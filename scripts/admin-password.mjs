// Creates the ADMIN_PASSWORD_HASH line for .env / .env.local. The password itself is never stored.
//   npm run admin:password
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stderr });
const password = await rl.question("New admin password (at least 12 characters): ");
rl.close();

if (password.length < 12) {
  console.error("Too short: use at least 12 characters.");
  process.exit(1);
}

const salt = randomBytes(16).toString("hex");
console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt}:${scryptSync(password, salt, 64).toString("hex")}`);
