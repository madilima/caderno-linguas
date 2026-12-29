# Hello, World! Quiz de inglês

Quiz de múltipla escolha para praticar o que está nas aulas de [ingles/](../../ingles/README.md), do verbo *to be* ao nível avançado, passando pelo inglês técnico. São 260 perguntas em 34 temas.

| Tema | Aula | Perguntas |
|---|---|---|
| Verbo *to be* | 01 | 7 |
| Artigos | 02 | 8 |
| Plural e demonstrativos | 03 | 7 |
| Possessivos | 04 | 7 |
| Números, horas e datas | 05 | 7 |
| Presente simples | 06 | 8 |
| *There is* e preposições | 07 | 7 |
| Presente contínuo | 08 | 7 |
| Passado simples | 09 | 9 |
| Futuro: *will* e *going to* | 10 | 7 |
| Comparativos e superlativos | 11 | 7 |
| Modais | 12 | 8 |
| *Some, any, much, many* | 13 | 7 |
| Present perfect | 14 | 8 |
| Condicionais | 15 | 8 |
| Voz passiva | 16 | 7 |
| Phrasal verbs | 17 | 8 |
| Vocabulário de programação | 18 | 8 |
| Documentação e erros | 19 | 7 |
| Commits, PRs e code review | 20 | 7 |
| Reuniões e entrevistas | 21 | 7 |
| Orações relativas | 22 | 8 |
| Passado: *was doing, had done* | 23 | 8 |
| *Wish* e condicionais mistas | 24 | 8 |
| Discurso indireto | 25 | 8 |
| Gerúndio ou infinitivo | 26 | 8 |
| Modais de dedução | 27 | 8 |
| Futuro contínuo e perfeito | 28 | 8 |
| Inversão e ênfase | 29 | 8 |
| Particípios e passiva avançada | 30 | 8 |
| Conectivos e argumentação | 31 | 8 |
| Registro e suavização | 32 | 8 |
| Collocations e expressões | 33 | 8 |
| Falsos cognatos | README | 8 |

## Como jogar

1. Abra o idioma no caderno e escolha a aba **Quiz**.
2. Marque os temas e o tamanho da rodada (10, 20 ou todas).
3. Responda clicando na alternativa ou com as teclas **1** a **4**. **Enter** passa para a próxima.
4. No fim aparecem os erros com a resposta certa, e **Refazer os erros** monta uma rodada só com eles.

As perguntas que você ainda não acertou entram primeiro. Cada uma vale 5 XP na primeira vez que você acerta e 1 XP nas repetições. O progresso fica salvo no navegador.

## Arquivos

As perguntas estão em `perguntas.js`; a primeira alternativa é sempre a certa, e o jogo embaralha. A lógica e o visual são os mesmos para todos os idiomas e ficam em [site/quiz.js](../../site/quiz.js) e [site/estilo.css](../../site/estilo.css).

Para acrescentar uma pergunta, copie uma linha de `perguntas.js`, dê um `id` novo, escreva a explicação e atualize o `total` do quiz em [site/aulas.js](../../site/aulas.js). Não renumere os `id` antigos: o progresso salvo usa esses nomes.
