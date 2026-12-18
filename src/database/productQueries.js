import { getDb } from './db';

// status: 'all' | 'active' | 'inactive'
// Dashboard memakai status 'active', halaman CRUD bebas memilih
export async function getProducts({ search = '', categoryId = null, status = 'all' } = {}) {
  const db = await getDb();

  let sql = `
    SELECT p.*, c.name AS category_name, c.image AS category_image
    FROM products p
    JOIN categories c ON c.id = p.category_id
    WHERE 1 = 1
  `;
  const params = [];

  if (search.trim()) {
    sql += ' AND p.name LIKE ?';
    params.push(`%${search.trim()}%`);
  }
  if (categoryId) {
    sql += ' AND p.category_id = ?';
    params.push(categoryId);
  }
  if (status === 'active') sql += ' AND p.is_active = 1';
  if (status === 'inactive') sql += ' AND p.is_active = 0';

  sql += ' ORDER BY p.name';
  return db.getAllAsync(sql, params);
}

export async function addProduct({ name, description, price, categoryId, isActive }) {
  const db = await getDb();
  await db.runAsync(
    'INSERT INTO products (name, description, price, category_id, is_active) VALUES (?, ?, ?, ?, ?)',
    [name, description, price, categoryId, isActive ? 1 : 0]
  );
}

export async function updateProduct(id, { name, description, price, categoryId, isActive }) {
  const db = await getDb();
  await db.runAsync(
    'UPDATE products SET name = ?, description = ?, price = ?, category_id = ?, is_active = ? WHERE id = ?',
    [name, description, price, categoryId, isActive ? 1 : 0, id]
  );
}

export async function deleteProduct(id) {
  const db = await getDb();
  await db.runAsync('DELETE FROM products WHERE id = ?', [id]);
}