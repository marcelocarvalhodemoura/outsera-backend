import { Movie } from '../../domain/movie/Movie.js';
import type { MovieRepository } from '../../domain/movie/MovieRepository.js';
import type { SqliteDatabase } from './createInMemorySqlite.js';

/**
 * Adapter: MovieRepository → SQLite em memória.
 *
 * [Avaliação — Item 2.1 + Item 4.3]
 * Persistência dos filmes lidos do CSV na base embarcada em memória.
 */
export class SqliteMovieRepository implements MovieRepository {
  constructor(private readonly db: SqliteDatabase) {}

  /** [Avaliação Item 2.1] Substitui todo o catálogo após a leitura do CSV. */
  async replaceAll(movies: readonly Movie[]): Promise<void> {
    const insert = this.db.prepare(`
      INSERT INTO movies (year, title, studios, producers, winner)
      VALUES (@year, @title, @studios, @producers, @winner)
    `);

    const replace = this.db.transaction((items: readonly Movie[]) => {
      this.db.exec('DELETE FROM movies');

      for (const movie of items) {
        insert.run({
          year: movie.year,
          title: movie.title,
          studios: movie.studios,
          producers: movie.producers.map((producer) => producer.value).join(', '),
          winner: movie.winner ? 1 : 0,
        });
      }
    });

    replace(movies);
  }

  async findWinners(): Promise<readonly Movie[]> {
    const rows = this.db
      .prepare(
        `SELECT year, title, studios, producers, winner
         FROM movies
         WHERE winner = 1`,
      )
      .all() as Array<{
      year: number;
      title: string;
      studios: string;
      producers: string;
      winner: number;
    }>;

    return rows.map((row) =>
      Movie.create({
        year: row.year,
        title: row.title,
        studios: row.studios,
        producers: row.producers,
        winner: row.winner === 1,
      }),
    );
  }

  async count(): Promise<number> {
    const result = this.db.prepare('SELECT COUNT(*) AS total FROM movies').get() as {
      total: number;
    };
    return result.total;
  }
}
