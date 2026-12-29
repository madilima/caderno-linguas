# Andiamo! Quiz de italiano

Quiz de múltipla escolha para praticar o que está nas lições de [italiano/](../../italiano/README.md), do *essere e avere* ao congiuntivo. São 100 perguntas em 20 temas.

| Tema | Lição | Perguntas |
|---|---|---|
| Essere e avere | 01 | 5 |
| Artigos | 02 | 5 |
| Gênero, plural e adjetivos | 03 | 5 |
| Presente | 04 | 5 |
| Preposições | 05 | 5 |
| Números, horas e datas | 06 | 5 |
| Passato prossimo | 07 | 5 |
| Possessivos e demonstrativos | 08 | 5 |
| Reflexivos e piacere | 09 | 5 |
| Pronomes diretos e indiretos | 10 | 5 |
| Modais e imperativo | 11 | 5 |
| Imperfetto | 12 | 5 |
| Futuro e condizionale | 13 | 5 |
| Ci e ne | 14 | 5 |
| Relativos e comparativos | 15 | 5 |
| Congiuntivo | 16 | 5 |
| Período hipotético | 17 | 5 |
| Passiva e si impessoal | 18 | 5 |
| Passato remoto e discurso indireto | 19 | 5 |
| Conectivos e expressões | 20 | 5 |

## Como jogar

1. Abra o idioma no caderno e escolha a aba **Quiz**.
2. Marque os temas e o tamanho da rodada (10, 20 ou todas).
3. Responda clicando na alternativa ou com as teclas **1** a **4**. **Enter** passa para a próxima.
4. No fim aparecem os erros com a resposta certa, e **Refazer os erros** monta uma rodada só com eles.

As perguntas que você ainda não acertou entram primeiro. Cada uma vale 5 XP na primeira vez que você acerta e 1 XP nas repetições. O progresso fica salvo no navegador.

## Arquivos

As perguntas estão em `perguntas.js`; a primeira alternativa é sempre a certa, e o jogo embaralha. A lógica e o visual são os mesmos para todos os idiomas e ficam em [site/quiz.js](../../site/quiz.js) e [site/estilo.css](../../site/estilo.css).

Para acrescentar uma pergunta, copie uma linha de `perguntas.js`, dê um `id` novo, escreva a explicação e atualize o `total` do quiz em [site/aulas.js](../../site/aulas.js). Não renumere os `id` antigos: o progresso salvo usa esses nomes.
