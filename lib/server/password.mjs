// Password hashing shared by the app and scripts/create-staff.mjs.
// scrypt (memory-hard) with a per-password random salt; format:
//   scrypt$<N>$<r>$<p>$<salt b64>$<hash b64>
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const N = 16384;
const R = 8;
const P = 1;
const KEY_LEN = 64;

/** @param {string} password @param {Buffer} salt @param {number} n @param {number} r @param {number} p */
function derive(password, salt, n, r, p) {
  return new Promise((resolve, reject) => {
    scrypt(password.normalize("NFKC"), salt, KEY_LEN, { N: n, r, p, maxmem: 64 * 1024 * 1024 }, (err, key) =>
      err ? reject(err) : resolve(key)
    );
  });
}

/** @param {string} password @returns {Promise<string>} */
export async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = /** @type {Buffer} */ (await derive(password, salt, N, R, P));
  return `scrypt$${N}$${R}$${P}$${salt.toString("base64")}$${key.toString("base64")}`;
}

/** @param {string} password @param {string} stored @returns {Promise<boolean>} */
export async function verifyPassword(password, stored) {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, n, r, p, saltB64, hashB64] = parts;
  const expected = Buffer.from(hashB64, "base64");
  const key = /** @type {Buffer} */ (
    await derive(password, Buffer.from(saltB64, "base64"), Number(n), Number(r), Number(p))
  );
  return key.length === expected.length && timingSafeEqual(key, expected);
}

/** Minimum policy for staff passwords. @param {string} password @returns {string | null} error */
export function passwordProblem(password) {
  if (password.length < 12) return "Password must be at least 12 characters.";
  if (password.length > 200) return "Password is too long.";
  if (!/[a-z]/i.test(password) || !/\d/.test(password)) {
    return "Password must include letters and at least one number.";
  }
  return null;
}
