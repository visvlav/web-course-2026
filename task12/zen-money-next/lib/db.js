import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'database.sqlite');

function seedCategories(db) {
    const { total } = db.prepare('SELECT COUNT(*) AS total FROM categories').get();

    if (total === 0) {
        const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');

        insert.run('Еда', 'expense');
        insert.run('Транспорт', 'expense');
        insert.run('Зарплата', 'income');
    }
}

function createConnection() {
    const db = new Database(DB_PATH);

    db.pragma('foreign_keys = ON');

    db.exec(`
        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
        );

        CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            amount REAL NOT NULL,
            category_id INTEGER NOT NULL,
            date TEXT NOT NULL,
            comment TEXT,
            FOREIGN KEY (category_id) REFERENCES categories(id)
        );
    `);

    seedCategories(db);

    return db;
}
const db = globalThis.__zenMoneyDb ?? createConnection();
globalThis.__zenMoneyDb = db;

export default db;
