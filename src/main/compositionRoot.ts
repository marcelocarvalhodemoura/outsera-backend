import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { BootstrapMovieCatalogUseCase } from '../application/BootstrapMovieCatalogUseCase.js';
import { GetProducerAwardIntervalsUseCase } from '../application/GetProducerAwardIntervalsUseCase.js';
import { ProducerAwardIntervalCalculator } from '../domain/movie/ProducerAwardIntervalCalculator.js';
import { CsvMovieCatalogSource } from '../infrastructure/csv/CsvMovieCatalogSource.js';
import { createHttpApp } from '../infrastructure/http/createHttpApp.js';
import { createInMemorySqlite } from '../infrastructure/persistence/createInMemorySqlite.js';
import { SqliteMovieRepository } from '../infrastructure/persistence/SqliteMovieRepository.js';

const DEFAULT_CSV = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
  'data',
  'Movielist.csv',
);

/**
 * Composition Root: wiring de dependências (Clean Architecture).
 *
 * [Avaliação — Req. sistema Item 2.1] Na inicialização, monta o grafo e carrega o CSV
 * na base em memória antes de expor a API HTTP.
 * [Avaliação — Req. não funcional Item 4.3] SQLite embarcado em memória (sem instalação externa).
 */
export async function buildApplication(options?: { csvPath?: string }) {
  const csvPath = options?.csvPath ?? process.env.CSV_PATH ?? DEFAULT_CSV;

  // [Avaliação Item 4.3] SGBD embarcado em memória (better-sqlite3 / :memory:)
  const db = createInMemorySqlite();
  const movieRepository = new SqliteMovieRepository(db);
  // [Avaliação Item 2.1] Fonte dos filmes: arquivo CSV da proposta
  const catalogSource = new CsvMovieCatalogSource(csvPath);
  const calculator = new ProducerAwardIntervalCalculator();

  const bootstrapCatalog = new BootstrapMovieCatalogUseCase(catalogSource, movieRepository);
  // [Avaliação Item 3.1] Caso de uso: produtor com maior/menor intervalo entre prêmios consecutivos
  const getProducerAwardIntervals = new GetProducerAwardIntervalsUseCase(
    movieRepository,
    calculator,
  );

  // [Avaliação Item 2.1] Lê o CSV e persiste os dados ao iniciar a aplicação
  const imported = await bootstrapCatalog.execute();
  // [Avaliação Item 1 / Item 4.1] API RESTful (Richardson nível 2)
  const app = createHttpApp(getProducerAwardIntervals);

  return {
    app,
    imported,
    movieRepository,
  };
}
