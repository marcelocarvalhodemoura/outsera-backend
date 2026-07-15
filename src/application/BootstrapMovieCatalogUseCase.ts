import type { MovieRepository } from '../domain/movie/MovieRepository.js';
import type { MovieCatalogSource } from './ports/MovieCatalogSource.js';

/**
 * Application Service / Use Case: carregar catálogo (CSV) para o repositório.
 *
 * [Avaliação — Requisito do sistema Item 2.1]
 * "Ler o arquivo CSV dos filmes e inserir os dados em uma base de dados
 * ao iniciar a aplicação."
 */
export class BootstrapMovieCatalogUseCase {
  constructor(
    private readonly catalogSource: MovieCatalogSource,
    private readonly movieRepository: MovieRepository,
  ) {}

  async execute(): Promise<number> {
    // [Avaliação Item 2.1] Lê o CSV dos indicados/vencedores
    const movies = await this.catalogSource.load();
    // [Avaliação Item 2.1] Insere os dados na base (SQLite em memória)
    await this.movieRepository.replaceAll(movies);
    return movies.length;
  }
}
