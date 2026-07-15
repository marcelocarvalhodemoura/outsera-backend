import type { Movie } from '../../domain/movie/Movie.js';

/**
 * Port (outbound): leitura do catálogo externo (CSV, etc.).
 */
export interface MovieCatalogSource {
  load(): Promise<readonly Movie[]>;
}
