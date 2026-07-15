import Database from 'better-sqlite3';

export type SqliteDatabase = Database.Database;

/**
 * [Avaliação — Req. não funcional Item 4.3]
 * Banco em memória com SGBD embarcado (SQLite via better-sqlite3).
 * Nenhuma instalação externa de banco é necessária.
 */
export function createInMemorySqlite(): SqliteDatabase {
  const db = new Database(':memory:');

  db.exec(`
    CREATE TABLE movies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      year INTEGER NOT NULL,
      title TEXT NOT NULL,
      studios TEXT NOT NULL,
      producers TEXT NOT NULL,
      winner INTEGER NOT NULL CHECK (winner IN (0, 1))
    );
  `);

  return db;
}
