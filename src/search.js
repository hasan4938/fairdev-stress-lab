export async function searchUsers(db, q) {
  if (typeof q !== "string" || q.length > 64) {
    throw new Error("invalid query");
  }
  return db.query("SELECT id, name FROM users WHERE name LIKE ? LIMIT 50", [`%${q}%`]);
}
