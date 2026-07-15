import { buildApplication } from "./compositionRoot.js";

/**
 * [Avaliação — Especificação Item 1]
 * Bootstrap do web service RESTful de leitura dos indicados/vencedores
 * da categoria Pior Filme (Golden Raspberry Awards).
 *
 * Ao subir, a funcionalidade buildApplication já executa o carregamento CSV → SQLite (Item 2.1)
 * e disponibiliza o endpoint de intervalos de prêmios (Item 3.1).
 */
const PORT = Number(process.env.PORT || 8080);

const { app, imported } = await buildApplication();

app.listen(PORT, () => {
  console.log(`Imported ${imported} movies`);
  console.log(`API running at http://localhost:${PORT}`);
});
