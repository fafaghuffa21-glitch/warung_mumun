import { getDb } from './db';

export async function getCategories() {
  const db = await getDb();
  return db.getAllAsync('SELECT * FROM categories ORDER BY name');
}

export async function addCategory(name, image = null) {
  const db = await getDb();
  await db.runAsync('INSERT INTO categories (name, image) VALUES (?, ?)', [name, image]);
}

export async function updateCategory(id, name, image) {
  const db = await getDb();
  await db.runAsync('UPDATE categories SET name = ?, image = ? WHERE id = ?', [name, image, id]);
}

export async function deleteCategory(id) {
  const db = await getDb();
  const used = await db.getFirstAsync(
    'SELECT COUNT(*) AS total FROM products WHERE category_id = ?',
    [id]
  );
  if (used.total > 0) {
    throw new Error('Kategori masih dipakai oleh produk, tidak bisa dihapus.');
  }
  await db.runAsync('DELETE FROM categories WHERE id = ?', [id]);
}