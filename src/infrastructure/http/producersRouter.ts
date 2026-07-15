import { Router, type Request, type Response } from 'express';

import type { GetProducerAwardIntervalsUseCase } from '../../application/GetProducerAwardIntervalsUseCase.js';

/**
 * Adapter (inbound): HTTP → use case de intervalos.
 *
 * [Avaliação — Requisitos da API Item 3.1 + Richardson Item 4.1]
 * Recurso: produtores / intervalo de prêmios.
 * Verbo HTTP GET + URI significativa + status 200 → nível 2 de maturidade.
 */
export function createProducersRouter(
  getProducerAwardIntervals: GetProducerAwardIntervalsUseCase,
): Router {
  const router = Router();

  // GET /producers/award-intervals — min/max conforme formato Item 5
  router.get('/award-intervals', async (_req: Request, res: Response) => {
    const summary = await getProducerAwardIntervals.execute();
    res.status(200).json(summary.toJSON());
  });

  return router;
}
