import express, { type Express } from 'express';

import type { GetProducerAwardIntervalsUseCase } from '../../application/GetProducerAwardIntervalsUseCase.js';
import { createProducersRouter } from './producersRouter.js';

/**
 * [Avaliação — Especificação Item 1 / Req. não funcional Item 4.1]
 * Monta o web service RESTful (Richardson nível 2: recursos + verbos HTTP).
 */
export function createHttpApp(
  getProducerAwardIntervals: GetProducerAwardIntervalsUseCase,
): Express {
  const app = express();

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  // [Avaliação Item 3.1] Recurso de produtores e intervalos de prêmios
  app.use('/producers', createProducersRouter(getProducerAwardIntervals));

  return app;
}
