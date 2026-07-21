import { AwardInterval } from './AwardInterval.js';
import { AwardIntervalSummary } from './AwardIntervalSummary.js';
import type { Movie } from './Movie.js';

/**
 * Domain Service: calcula intervalos consecutivos de vitórias por produtor.
 * Independente de infraestrutura (Pure Domain).
 *
 * [Avaliação — Requisito da API Item 3.1 / Formato Item 5]
 * Gera os intervalos entre prêmios consecutivos; o resumo final contém:
 * - min → produtores que obtiveram dois prêmios mais rápido
 * - max → produtores com maior intervalo entre prêmios consecutivos
 */
export class ProducerAwardIntervalCalculator {
  calculate(movies: readonly Movie[]): AwardIntervalSummary {
    const winsByProducer = this.groupWinningYearsByProducer(movies);
    return this.buildSummary(winsByProducer);
  }

  /** Agrupa anos de vitória por produtor (filmes podem ter vários produtores). */
  private groupWinningYearsByProducer(
    movies: readonly Movie[],
  ): Map<string, Set<number>> {
    const wins = new Map<string, Set<number>>();

    for (const movie of movies) {
      if (!movie.winner) {
        continue;
      }

      for (const producer of movie.producers) {
        const years = wins.get(producer.value) ?? new Set<number>();
        years.add(movie.year);
        wins.set(producer.value, years);
      }
    }

    return wins;
  }

  /**
   * [Avaliação Item 3.1] Calcula intervalos consecutivos e extremos min/max
   * numa única passagem sobre os produtores (sem materializar lista intermediária).
   */
  private buildSummary(
    winsByProducer: Map<string, Set<number>>,
  ): AwardIntervalSummary {
    let minValue = Infinity;
    let maxValue = -Infinity;
    const minItems: AwardInterval[] = [];
    const maxItems: AwardInterval[] = [];

    for (const [producer, yearsSet] of winsByProducer.entries()) {
      const years = [...yearsSet].sort((a, b) => a - b);

      if (years.length < 2) {
        continue;
      }

      for (let index = 1; index < years.length; index += 1) {
        const interval = AwardInterval.create(
          producer,
          years[index - 1],
          years[index],
        );
        ({ minValue, maxValue } = this.collectExtreme(
          interval,
          minValue,
          maxValue,
          minItems,
          maxItems,
        ));
      }
    }

    if (minItems.length === 0) {
      return AwardIntervalSummary.empty();
    }

    return AwardIntervalSummary.create(minItems, maxItems);
  }

  private collectExtreme(
    interval: AwardInterval,
    minValue: number,
    maxValue: number,
    minItems: AwardInterval[],
    maxItems: AwardInterval[],
  ): { minValue: number; maxValue: number } {
    const value = interval.interval;

    if (value < minValue) {
      minValue = value;
      minItems.length = 0;
      minItems.push(interval);
    } else if (value === minValue) {
      minItems.push(interval);
    }

    if (value > maxValue) {
      maxValue = value;
      maxItems.length = 0;
      maxItems.push(interval);
    } else if (value === maxValue) {
      maxItems.push(interval);
    }

    return { minValue, maxValue };
  }
}
