# Ganbatte! Quiz de japonês

Quiz de múltipla escolha para praticar o que está nas lições de [japones/](../../japones/README.md), do hiragana ao keigo. São 100 perguntas em 20 temas.

| Tema | Lição | Perguntas |
|---|---|---|
| Hiragana | 01 | 5 |
| Katakana | 02 | 5 |
| Cumprimentos e です | 03 | 5 |
| Partículas | 04 | 5 |
| Verbos com ます | 05 | 5 |
| Adjetivos | 06 | 5 |
| Existir e apontar | 07 | 5 |
| Números, horas e contadores | 08 | 5 |
| Kanji | 09 | 5 |
| Forma て | 10 | 5 |
| Forma simples | 11 | 5 |
| Querer, poder, dever | 12 | 5 |
| Ligando frases | 13 | 5 |
| Condicionais | 14 | 5 |
| Dar, receber e auxiliares | 15 | 5 |
| Passiva e causativa | 16 | 5 |
| Suposição e citação | 17 | 5 |
| Keigo | 18 | 5 |
| Estruturas avançadas | 19 | 5 |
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
