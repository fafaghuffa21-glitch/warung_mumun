import * as SQLite from 'expo-sqlite';

let dbPromise = null;

export function getDb() {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('warung_mumun.db');
  }
  return dbPromise;
}

export async function initDatabase() {
  const db = await getDb();

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      image TEXT
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price INTEGER NOT NULL DEFAULT 0,
      category_id INTEGER NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
  `);

  // Data contoh, hanya diisi sekali saat tabel masih kosong
  const row = await db.getFirstAsync('SELECT COUNT(*) AS total FROM categories');
  if (row.total === 0) {
    await db.runAsync("INSERT INTO categories (name) VALUES ('Makanan'), ('Minuman'), ('Snack')");
    await db.runAsync(`
      INSERT INTO products (name, description, price, category_id, is_active) VALUES
      ('Nasi Goreng', '1 porsi, pedas', 15000, 1, 1),
      ('Mie Ayam', '1 mangkok', 12000, 1, 1),
      ('Es Teh', '1 gelas, dingin', 4000, 2, 1),
      ('Kopi Hitam', '1 gelas, panas', 5000, 2, 0),
      ('Keripik Singkong', '1 bungkus', 8000, 3, 1)
    `);
  }
}
