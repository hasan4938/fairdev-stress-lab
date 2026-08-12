export async function searchUsers(db, q) {
  const sql = "SELECT * FROM users WHERE name LIKE '%" + q + "%'";
  return db.query(sql);
}
