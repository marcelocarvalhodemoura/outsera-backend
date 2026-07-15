import type { AwardInterval } from './AwardInterval.js';

/**
 * Aggregate result: extremos (min/max) dos intervalos consecutivos.
 * Empates retornam todos os produtores no mesmo extremo.
 *
 * [Avaliação — Formato da API Item 5]
 * Corpo JSON esperado: { "min": [...], "max": [...] }.
 */
export class AwardIntervalSummary {
  private constructor(
    /** [Avaliação Item 3.1 / Item 5] Produtores com o menor intervalo entre prêmios consecutivos. */
    readonly min: readonly AwardInterval[],
    /** [Avaliação Item 3.1 / Item 5] Produtores com o maior intervalo entre prêmios consecutivos. */
    readonly max: readonly AwardInterval[],
  ) {}

  static empty(): AwardIntervalSummary {
    return new AwardIntervalSummary([], []);
  }

  static fromIntervals(intervals: readonly AwardInterval[]): AwardIntervalSummary {
    if (intervals.length === 0) {
      return AwardIntervalSummary.empty();
    }

    const minValue = Math.min(...intervals.map((item) => item.interval));
    const maxValue = Math.max(...intervals.map((item) => item.interval));

    return new AwardIntervalSummary(
      intervals.filter((item) => item.interval === minValue),
      intervals.filter((item) => item.interval === maxValue),
    );
  }

  /** Serializa no formato da especificação (Item 5). */
  toJSON() {
    return {
      min: this.min.map((item) => item.toJSON()),
      max: this.max.map((item) => item.toJSON()),
    };
  }
}
