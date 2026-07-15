import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

import type { MovieCatalogSource } from '../../application/ports/MovieCatalogSource.js';
import { Movie } from '../../domain/movie/Movie.js';
import { DomainError } from '../../domain/shared/DomainError.js';

/**
 * Adapter: MovieCatalogSource → arquivo CSV.
 *
 * [Avaliação — Requisito do sistema Item 2.1]
 * Lê o arquivo CSV dos filmes (indicados e vencedores) fornecido na proposta.
 */
export class CsvMovieCatalogSource implements MovieCatalogSource {
  constructor(private readonly csvPath: string) {}

  async load(): Promise<readonly Movie[]> {
    const rl = createInterface({
      input: createReadStream(this.csvPath, { encoding: 'utf8' }),
      crlfDelay: Infinity,
    });

    let isHeader = true;
    const movies: Movie[] = [];

    for await (const line of rl) {
      if (isHeader) {
        isHeader = false;
        continue;
      }

      if (!line.trim()) {
        continue;
      }

      movies.push(parseMovieLine(line));
    }

    return movies;
  }
}

function parseMovieLine(line: string): Movie {
  const columns = line.split(';');

  if (columns.length < 5) {
    throw new DomainError(`Invalid CSV row (expected 5 columns): ${line}`);
  }

  return Movie.create({
    year: Number.parseInt(columns[0].trim(), 10),
    title: columns[1].trim(),
    studios: columns[2].trim(),
    producers: columns[3].trim(),
    winner: columns[4].trim().toLowerCase() === 'yes',
  });
}
