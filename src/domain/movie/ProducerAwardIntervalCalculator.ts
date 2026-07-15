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
    const winningYearsByProducer = this.groupWinningYearsByProducer(movies);
    const intervals = this.buildConsecutiveIntervals(winningYearsByProducer);
    // Seleciona extremos min/max (empates incluídos em ambos os arrays)
    return AwardIntervalSummary.fromIntervals(intervals);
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
   * [Avaliação Item 3.1] Intervalo = diferença entre prêmios consecutivos
   * (anos ordenados; produtores com menos de 2 vitórias são ignorados).
   */
  private buildConsecutiveIntervals(
    winsByProducer: Map<string, Set<number>>,
  ): AwardInterval[] {
    const intervals: AwardInterval[] = [];

    for (const [producer, yearsSet] of winsByProducer.entries()) {
      const years = [...yearsSet].sort((a, b) => a - b);

      for (let index = 1; index < years.length; index += 1) {
        intervals.push(
          AwardInterval.create(producer, years[index - 1], years[index]),
        );
      }
    }

    return intervals;
  }
}
