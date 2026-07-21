import type { Movie } from '../../domain/movie/Movie.js';
import type { MovieRepository } from '../../domain/movie/MovieRepository.js';
import type { SqliteDatabase } from './createInMemorySqlite.js';

/**
 * Adapter: MovieRepository → SQLite em memória.
 *
 * [Avaliação — Item 2.1 + Item 4.3]
 * Persistência dos filmes lidos do CSV na base embarcada em memória.
 * Mantém vencedores em cache após o bootstrap para evitar re-leitura e re-parse.
 */
export class SqliteMovieRepository implements MovieRepository {
  private cachedWinners: readonly Movie[] = [];

  constructor(private readonly db: SqliteDatabase) {}

  /** [Avaliação Item 2.1] Substitui todo o catálogo após a leitura do CSV. */
  async replaceAll(movies: readonly Movie[]): Promise<void> {
    const insert = this.db.prepare(`
      INSERT INTO movies (year, title, studios, producers, winner)
      VALUES (@year, @title, @studios, @producers, @winner)
    `);

    const winners: Movie[] = [];

    const replace = this.db.transaction((items: readonly Movie[]) => {
      this.db.exec('DELETE FROM movies');

      for (const movie of items) {
        insert.run({
          year: movie.year,
          title: movie.title,
          studios: movie.studios,
          producers: movie.producersRaw,
          winner: movie.winner ? 1 : 0,
        });

        if (movie.winner) {
          winners.push(movie);
        }
      }
    });

    replace(movies);
    this.cachedWinners = winners;
  }

  async findWinners(): Promise<readonly Movie[]> {
    return this.cachedWinners;
  }

  async count(): Promise<number> {
    const result = this.db.prepare('SELECT COUNT(*) AS total FROM movies').get() as {
      total: number;
    };
    return result.total;
  }
}
