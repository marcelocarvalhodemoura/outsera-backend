import assert from 'node:assert/strict';
import { createServer, type AddressInfo } from 'node:http';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import type { Express } from 'express';

import { buildApplication } from '../../src/main/compositionRoot.js';

/**
 * [Avaliação — Req. não funcional Item 4.2]
 * Somente testes de integração. Validam o fluxo completo
 * (CSV → SQLite em memória → HTTP) e que a resposta confere com o dataset da proposta.
 */

const csvPath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
  'data',
  'Movielist.csv',
);

async function withServer(
  app: Express,
  run: (baseUrl: string) => Promise<void>,
): Promise<void> {
  const server = createServer(app);

  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });

  const address = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    await run(baseUrl);
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
}

// [Avaliação Item 2.1 + Item 4.3] CSV carregado na base em memória no bootstrap
test('carrega o CSV no SQLite em memória no bootstrap', async () => {
  const { imported, movieRepository } = await buildApplication({ csvPath });

  assert.ok(imported > 0);
  assert.equal(await movieRepository.count(), imported);
  assert.ok((await movieRepository.findWinners()).length > 0);
});

// [Avaliação Item 3.1 + Item 4.2 + Item 5] Intervalos min/max de acordo com o dataset da proposta
test('GET /producers/award-intervals reflete o dataset da proposta', async () => {
  const { app } = await buildApplication({ csvPath });

  await withServer(app, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/producers/award-intervals`);
    assert.equal(response.status, 200);

    const body = await response.json();

    assert.deepEqual(body, {
      min: [
        {
          producer: 'Joel Silver',
          interval: 1,
          previousWin: 1990,
          followingWin: 1991,
        },
      ],
      max: [
        {
          producer: 'Matthew Vaughn',
          interval: 13,
          previousWin: 2002,
          followingWin: 2015,
        },
      ],
    });
  });
});
