import type { Movie } from './Movie.js';

/**
 * Port (outbound): persistência de filmes — implementação fora do domínio.
 */
export interface MovieRepository {
  replaceAll(movies: readonly Movie[]): Promise<void>;
  findWinners(): Promise<readonly Movie[]>;
  count(): Promise<number>;
}
