# Hwaiting! Quiz de coreano

Quiz de múltipla escolha para praticar o que está nas lições de [coreano/](../../coreano/README.md), do hangul à escrita formal. São 100 perguntas em 20 temas.

| Tema | Lição | Perguntas |
|---|---|---|
| Hangul | 01 | 5 |
| Batchim e pronúncia | 02 | 5 |
| Cumprimentos e ser | 03 | 5 |
| Partículas | 04 | 5 |
| Presente | 05 | 5 |
| Existir e lugares | 06 | 5 |
| Números, horas e contadores | 07 | 5 |
| Passado e futuro | 08 | 5 |
| Negação e perguntas | 09 | 5 |
| Querer, poder, dever | 10 | 5 |
| Ligando frases | 11 | 5 |
| Adjetivos e modificadores | 12 | 5 |
| Honorífico e níveis | 13 | 5 |
| Condição e tempo | 14 | 5 |
| Experiência e mudança | 15 | 5 |
| Suposição e opinião | 16 | 5 |
| Discurso indireto | 17 | 5 |
| Passiva e causativa | 18 | 5 |
| Terminações com nuance | 19 | 5 |
| Escrita formal e provérbios | 20 | 5 |

## Como jogar

1. Abra o idioma no caderno e escolha a aba **Quiz**.
2. Marque os temas e o tamanho da rodada (10, 20 ou todas).
3. Responda clicando na alternativa ou com as teclas **1** a **4**. **Enter** passa para a próxima.
4. No fim aparecem os erros com a resposta certa, e **Refazer os erros** monta uma rodada só com eles.

As perguntas que você ainda não acertou entram primeiro. Cada uma vale 5 XP na primeira vez que você acerta e 1 XP nas repetições. O progresso fica salvo no navegador.

## Arquivos

As perguntas estão em `perguntas.js`; a primeira alternativa é sempre a certa, e o jogo embaralha. A lógica e o visual são os mesmos para todos os idiomas e ficam em [site/quiz.js](../../site/quiz.js) e [site/estilo.css](../../site/estilo.css).

Para acrescentar uma pergunta, copie uma linha de `perguntas.js`, dê um `id` novo, escreva a explicação e atualize o `total` do quiz em [site/aulas.js](../../site/aulas.js). Não renumere os `id` antigos: o progresso salvo usa esses nomes.
