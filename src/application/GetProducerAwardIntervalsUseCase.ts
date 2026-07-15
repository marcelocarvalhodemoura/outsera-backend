import type { AwardIntervalSummary } from '../domain/movie/AwardIntervalSummary.js';
import type { MovieRepository } from '../domain/movie/MovieRepository.js';
import { ProducerAwardIntervalCalculator } from '../domain/movie/ProducerAwardIntervalCalculator.js';

/**
 * Application Service / Use Case: obter intervalos min/max de prêmios.
 *
 * [Avaliação — Requisito da API Item 3.1]
 * "Obter o produtor com maior intervalo entre dois prêmios consecutivos,
 * e o que obteve dois prêmios mais rápido" (formato min/max do Item 5).
 */
export class GetProducerAwardIntervalsUseCase {
  constructor(
    private readonly movieRepository: MovieRepository,
    private readonly calculator: ProducerAwardIntervalCalculator = new ProducerAwardIntervalCalculator(),
  ) {}

  async execute(): Promise<AwardIntervalSummary> {
    // Apenas vencedores entram no cálculo de intervalos consecutivos
    const winners = await this.movieRepository.findWinners();
    return this.calculator.calculate(winners);
  }
}
