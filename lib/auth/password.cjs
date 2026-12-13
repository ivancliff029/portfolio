const { promisify } = require("node:util");
const { randomBytes, scrypt, timingSafeEqual } = require("node:crypto");

const deriveKey = promisify(scrypt);
const COST = 32768;
const BLOCK_SIZE = 8;
const PARALLELIZATION = 1;
const KEY_LENGTH = 64;
const MAX_MEMORY = 64 * 1024 * 1024;
const DUMMY_SALT = Buffer.from("portfolio-admin-dummy-salt");

async function derive(password, salt) {
  return deriveKey(password, salt, KEY_LENGTH, {
    N: COST,
    r: BLOCK_SIZE,
    p: PARALLELIZATION,
    maxmem: MAX_MEMORY,
  });
}

async function hashPassword(password) {
  if (Buffer.byteLength(password, "utf8") < 12 || Buffer.byteLength(password, "utf8") > 128) {
    throw new Error("Password must be between 12 and 128 UTF-8 bytes.");
  }

  const salt = randomBytes(16);
  const derivedKey = await derive(password, salt);

  return [
    "scrypt",
    COST,
    BLOCK_SIZE,
    PARALLELIZATION,
    salt.toString("base64url"),
    derivedKey.toString("base64url"),
  ].join("$");
}

async function verifyPassword(password, encodedHash) {
  if (Buffer.byteLength(password, "utf8") > 128) {
    return false;
  }

  if (typeof encodedHash !== "string") {
    const derivedKey = await derive(password, DUMMY_SALT);
    timingSafeEqual(derivedKey, Buffer.alloc(KEY_LENGTH));
    return false;
  }

  const [algorithm, cost, blockSize, parallelization, encodedSalt, encodedKey, extra] = encodedHash.split("$");
  if (
    algorithm !== "scrypt" ||
    Number(cost) !== COST ||
    Number(blockSize) !== BLOCK_SIZE ||
    Number(parallelization) !== PARALLELIZATION ||
    !encodedSalt ||
    !encodedKey ||
    extra !== undefined
  ) {
    const derivedKey = await derive(password, DUMMY_SALT);
    timingSafeEqual(derivedKey, Buffer.alloc(KEY_LENGTH));
    return false;
  }

  let salt;
  let expectedKey;
  try {
    salt = Buffer.from(encodedSalt, "base64url");
    expectedKey = Buffer.from(encodedKey, "base64url");
  } catch {
    return false;
  }

  if (salt.length !== 16 || expectedKey.length !== KEY_LENGTH) {
    const derivedKey = await derive(password, DUMMY_SALT);
    timingSafeEqual(derivedKey, Buffer.alloc(KEY_LENGTH));
    return false;
  }

  const actualKey = await derive(password, salt);
  return timingSafeEqual(actualKey, expectedKey);
}

module.exports = { hashPassword, verifyPassword };
