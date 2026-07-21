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

  static create(
    min: readonly AwardInterval[],
    max: readonly AwardInterval[],
  ): AwardIntervalSummary {
    return new AwardIntervalSummary(min, max);
  }

  /** Serializa no formato da especificação (Item 5). */
  toJSON() {
    return {
      min: this.serializeIntervals(this.min),
      max: this.serializeIntervals(this.max),
    };
  }

  private serializeIntervals(items: readonly AwardInterval[]) {
    const serialized = new Array<{ producer: string; interval: number; previousWin: number; followingWin: number }>(
      items.length,
    );

    for (let index = 0; index < items.length; index += 1) {
      serialized[index] = items[index].toJSON();
    }

    return serialized;
  }
}
