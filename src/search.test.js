import { test } from "node:test";
import assert from "node:assert/strict";
import { searchUsers } from "./search.js";

test("rejects oversized query", async () => {
  await assert.rejects(() => searchUsers({ query: async () => [] }, "x".repeat(100)));
});

test("uses parameterized like pattern", async () => {
  const calls = [];
  const db = {
    query: async (sql, params) => {
      calls.push({ sql, params });
      return [];
    }
  };
  await searchUsers(db, "ada");
  assert.match(calls[0].sql, /\?/);
  assert.deepEqual(calls[0].params, ["%ada%"]);
});
