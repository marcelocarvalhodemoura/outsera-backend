import { DomainError } from '../shared/DomainError.js';
import { ProducerName } from './ProducerName.js';

/**
 * Entity: indicação/filme no Golden Raspberry Awards.
 *
 * [Avaliação — Especificação Item 1]
 * Representa um item da lista de indicados/vencedores da categoria Pior Filme.
 */
export class Movie {
  private constructor(
    readonly year: number,
    readonly title: string,
    readonly studios: string,
    readonly producers: readonly ProducerName[],
    /** Texto original do CSV — evita re-serialização na persistência. */
    readonly producersRaw: string,
    readonly winner: boolean,
  ) {}

  static create(input: {
    year: number;
    title: string;
    studios: string;
    producers: string;
    winner: boolean;
  }): Movie {
    if (!Number.isInteger(input.year) || input.year < 0) {
      throw new DomainError(`Invalid movie year: ${input.year}`);
    }

    const title = input.title.trim();
    if (!title) {
      throw new DomainError('Movie title cannot be empty');
    }

    return new Movie(
      input.year,
      title,
      input.studios.trim(),
      ProducerName.parseList(input.producers),
      input.producers.trim(),
      input.winner,
    );
  }
}
