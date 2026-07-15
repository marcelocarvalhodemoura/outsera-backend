import { DomainError } from '../shared/DomainError.js';

/**
 * Value Object: intervalo entre dois prêmios consecutivos de um produtor.
 *
 * [Avaliação — Formato da API Item 5]
 * Cada item de min/max: { producer, interval, previousWin, followingWin }.
 */
export class AwardInterval {
  private constructor(
    readonly producer: string,
    readonly previousWin: number,
    readonly followingWin: number,
  ) {}

  static create(producer: string, previousWin: number, followingWin: number): AwardInterval {
    if (followingWin <= previousWin) {
      throw new DomainError(
        `Following win (${followingWin}) must be after previous win (${previousWin})`,
      );
    }

    return new AwardInterval(producer, previousWin, followingWin);
  }

  /** Anos entre duas vitórias consecutivas (followingWin - previousWin). */
  get interval(): number {
    return this.followingWin - this.previousWin;
  }

  toJSON() {
    return {
      producer: this.producer,
      interval: this.interval,
      previousWin: this.previousWin,
      followingWin: this.followingWin,
    };
  }
}
