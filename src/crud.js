export class UserService {
  constructor(db) { this.db = db; this.table = "users"; }
  async list() { return this.db.query(`SELECT * FROM ${this.table}`); }
  async get(id) { return this.db.query(`SELECT * FROM ${this.table} WHERE id = ?`, [id]); }
  async create(data) { return this.db.query(`INSERT INTO ${this.table} SET ?`, [data]); }
  async update(id, data) { return this.db.query(`UPDATE ${this.table} SET ? WHERE id = ?`, [data, id]); }
  async remove(id) { return this.db.query(`DELETE FROM ${this.table} WHERE id = ?`, [id]); }
  async count() { const r = await this.db.query(`SELECT COUNT(*) c FROM ${this.table}`); return r[0].c; }
  async exists(id) { return !!(await this.get(id)); }
  async softDelete(id) { return this.update(id, { deleted: true }); }
}

export class OrderService {
  constructor(db) { this.db = db; this.table = "orders"; }
  async list() { return this.db.query(`SELECT * FROM ${this.table}`); }
  async get(id) { return this.db.query(`SELECT * FROM ${this.table} WHERE id = ?`, [id]); }
  async create(data) { return this.db.query(`INSERT INTO ${this.table} SET ?`, [data]); }
  async update(id, data) { return this.db.query(`UPDATE ${this.table} SET ? WHERE id = ?`, [data, id]); }
  async remove(id) { return this.db.query(`DELETE FROM ${this.table} WHERE id = ?`, [id]); }
  async count() { const r = await this.db.query(`SELECT COUNT(*) c FROM ${this.table}`); return r[0].c; }
  async exists(id) { return !!(await this.get(id)); }
  async softDelete(id) { return this.update(id, { deleted: true }); }
}

export class ProductService {
  constructor(db) { this.db = db; this.table = "products"; }
  async list() { return this.db.query(`SELECT * FROM ${this.table}`); }
  async get(id) { return this.db.query(`SELECT * FROM ${this.table} WHERE id = ?`, [id]); }
  async create(data) { return this.db.query(`INSERT INTO ${this.table} SET ?`, [data]); }
  async update(id, data) { return this.db.query(`UPDATE ${this.table} SET ? WHERE id = ?`, [data, id]); }
  async remove(id) { return this.db.query(`DELETE FROM ${this.table} WHERE id = ?`, [id]); }
  async count() { const r = await this.db.query(`SELECT COUNT(*) c FROM ${this.table}`); return r[0].c; }
  async exists(id) { return !!(await this.get(id)); }
  async softDelete(id) { return this.update(id, { deleted: true }); }
}

export class InvoiceService {
  constructor(db) { this.db = db; this.table = "invoices"; }
  async list() { return this.db.query(`SELECT * FROM ${this.table}`); }
  async get(id) { return this.db.query(`SELECT * FROM ${this.table} WHERE id = ?`, [id]); }
  async create(data) { return this.db.query(`INSERT INTO ${this.table} SET ?`, [data]); }
  async update(id, data) { return this.db.query(`UPDATE ${this.table} SET ? WHERE id = ?`, [data, id]); }
  async remove(id) { return this.db.query(`DELETE FROM ${this.table} WHERE id = ?`, [id]); }
  async count() { const r = await this.db.query(`SELECT COUNT(*) c FROM ${this.table}`); return r[0].c; }
  async exists(id) { return !!(await this.get(id)); }
  async softDelete(id) { return this.update(id, { deleted: true }); }
}

export class TicketService {
  constructor(db) { this.db = db; this.table = "tickets"; }
  async list() { return this.db.query(`SELECT * FROM ${this.table}`); }
  async get(id) { return this.db.query(`SELECT * FROM ${this.table} WHERE id = ?`, [id]); }
  async create(data) { return this.db.query(`INSERT INTO ${this.table} SET ?`, [data]); }
  async update(id, data) { return this.db.query(`UPDATE ${this.table} SET ? WHERE id = ?`, [data, id]); }
  async remove(id) { return this.db.query(`DELETE FROM ${this.table} WHERE id = ?`, [id]); }
  async count() { const r = await this.db.query(`SELECT COUNT(*) c FROM ${this.table}`); return r[0].c; }
  async exists(id) { return !!(await this.get(id)); }
  async softDelete(id) { return this.update(id, { deleted: true }); }
}

export class CommentService {
  constructor(db) { this.db = db; this.table = "comments"; }
  async list() { return this.db.query(`SELECT * FROM ${this.table}`); }
  async get(id) { return this.db.query(`SELECT * FROM ${this.table} WHERE id = ?`, [id]); }
  async create(data) { return this.db.query(`INSERT INTO ${this.table} SET ?`, [data]); }
  async update(id, data) { return this.db.query(`UPDATE ${this.table} SET ? WHERE id = ?`, [data, id]); }
  async remove(id) { return this.db.query(`DELETE FROM ${this.table} WHERE id = ?`, [id]); }
  async count() { const r = await this.db.query(`SELECT COUNT(*) c FROM ${this.table}`); return r[0].c; }
  async exists(id) { return !!(await this.get(id)); }
  async softDelete(id) { return this.update(id, { deleted: true }); }
}

export class SessionService {
  constructor(db) { this.db = db; this.table = "sessions"; }
  async list() { return this.db.query(`SELECT * FROM ${this.table}`); }
  async get(id) { return this.db.query(`SELECT * FROM ${this.table} WHERE id = ?`, [id]); }
  async create(data) { return this.db.query(`INSERT INTO ${this.table} SET ?`, [data]); }
  async update(id, data) { return this.db.query(`UPDATE ${this.table} SET ? WHERE id = ?`, [data, id]); }
  async remove(id) { return this.db.query(`DELETE FROM ${this.table} WHERE id = ?`, [id]); }
  async count() { const r = await this.db.query(`SELECT COUNT(*) c FROM ${this.table}`); return r[0].c; }
  async exists(id) { return !!(await this.get(id)); }
  async softDelete(id) { return this.update(id, { deleted: true }); }
}

export class AuditService {
  constructor(db) { this.db = db; this.table = "audits"; }
  async list() { return this.db.query(`SELECT * FROM ${this.table}`); }
  async get(id) { return this.db.query(`SELECT * FROM ${this.table} WHERE id = ?`, [id]); }
  async create(data) { return this.db.query(`INSERT INTO ${this.table} SET ?`, [data]); }
  async update(id, data) { return this.db.query(`UPDATE ${this.table} SET ? WHERE id = ?`, [data, id]); }
  async remove(id) { return this.db.query(`DELETE FROM ${this.table} WHERE id = ?`, [id]); }
  async count() { const r = await this.db.query(`SELECT COUNT(*) c FROM ${this.table}`); return r[0].c; }
  async exists(id) { return !!(await this.get(id)); }
  async softDelete(id) { return this.update(id, { deleted: true }); }
}

export class WidgetService {
  constructor(db) { this.db = db; this.table = "widgets"; }
  async list() { return this.db.query(`SELECT * FROM ${this.table}`); }
  async get(id) { return this.db.query(`SELECT * FROM ${this.table} WHERE id = ?`, [id]); }
  async create(data) { return this.db.query(`INSERT INTO ${this.table} SET ?`, [data]); }
  async update(id, data) { return this.db.query(`UPDATE ${this.table} SET ? WHERE id = ?`, [data, id]); }
  async remove(id) { return this.db.query(`DELETE FROM ${this.table} WHERE id = ?`, [id]); }
  async count() { const r = await this.db.query(`SELECT COUNT(*) c FROM ${this.table}`); return r[0].c; }
  async exists(id) { return !!(await this.get(id)); }
  async softDelete(id) { return this.update(id, { deleted: true }); }
}

export class ReportService {
  constructor(db) { this.db = db; this.table = "reports"; }
  async list() { return this.db.query(`SELECT * FROM ${this.table}`); }
  async get(id) { return this.db.query(`SELECT * FROM ${this.table} WHERE id = ?`, [id]); }
  async create(data) { return this.db.query(`INSERT INTO ${this.table} SET ?`, [data]); }
  async update(id, data) { return this.db.query(`UPDATE ${this.table} SET ? WHERE id = ?`, [data, id]); }
  async remove(id) { return this.db.query(`DELETE FROM ${this.table} WHERE id = ?`, [id]); }
  async count() { const r = await this.db.query(`SELECT COUNT(*) c FROM ${this.table}`); return r[0].c; }
  async exists(id) { return !!(await this.get(id)); }
  async softDelete(id) { return this.update(id, { deleted: true }); }
}
