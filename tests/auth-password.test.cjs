const test = require("node:test");
const assert = require("node:assert/strict");
const { hashPassword, verifyPassword } = require("../lib/auth/password.cjs");

test("password hashes are salted and verify only the matching password", async () => {
  const firstHash = await hashPassword("correct horse battery staple");
  const secondHash = await hashPassword("correct horse battery staple");

  assert.notEqual(firstHash, secondHash);
  assert.equal(await verifyPassword("correct horse battery staple", firstHash), true);
  assert.equal(await verifyPassword("incorrect password", firstHash), false);
});

test("password hashing rejects weak or oversized credentials", async () => {
  await assert.rejects(hashPassword("short"), /12 and 128/);
  await assert.rejects(hashPassword("x".repeat(129)), /12 and 128/);
});

test("invalid and missing hashes fail without accepting a password", async () => {
  assert.equal(await verifyPassword("correct horse battery staple", null), false);
  assert.equal(await verifyPassword("correct horse battery staple", "not-a-hash"), false);
});
