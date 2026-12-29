# ¡Olé! Quiz de espanhol

Quiz de múltipla escolha para praticar o que está nas aulas de [espanhol/](../../espanhol/README.md), dos artigos ao nível avançado. São 197 perguntas em 29 temas.

| Tema | Aula | Perguntas |
|---|---|---|
| Artigos | 01 e 02 | 8 |
| Demonstrativos e possessivos | 03 e 04 | 7 |
| Presente | 07 | 7 |
| Verbos reflexivos | 08 | 8 |
| Verbos como *gustar* | 09 | 8 |
| Pretérito indefinido | 10 | 10 |
| Pretérito perfecto | 11 | 8 |
| Pretérito imperfecto | 12 | 8 |
| Pluscuamperfecto | 13 | 6 |
| *Ir a* + infinitivo | 14 | 6 |
| Futuro simple | 15 | 7 |
| Condicional | 16 | 8 |
| *Tener que* / *hay que* | 17 | 6 |
| Ser e estar | 18 | 6 |
| Pronomes de objeto | 19 | 6 |
| Por e para | 20 | 6 |
| Imperativo | 21 | 6 |
| Presente do subjuntivo | 22 | 6 |
| Indicativo ou subjuntivo | 23 | 6 |
| Subjuntivo passado e hipóteses | 24 | 6 |
| Discurso indireto | 25 | 6 |
| Perífrases verbais | 26 | 6 |
| Passiva e usos de se | 27 | 6 |
| Relativos | 28 | 6 |
| Verbos de mudança | 29 | 6 |
| Conectores e argumentação | 30 | 6 |
| Registro e variedades | 31 | 6 |
| Expressões e falsos amigos | 32 | 6 |
| Falsos amigos e gênero | README | 10 |

## Como jogar

1. Abra o idioma no caderno e escolha a aba **Quiz**.
2. Marque os temas e o tamanho da rodada (10, 20 ou todas).
3. Responda clicando na alternativa ou com as teclas **1** a **4**. **Enter** passa para a próxima.
4. No fim aparecem os erros com a resposta certa, e **Refazer os erros** monta uma rodada só com eles.

As perguntas que você ainda não acertou entram primeiro. Cada uma vale 5 XP na primeira vez que você acerta e 1 XP nas repetições. O progresso fica salvo no navegador.

## Arquivos

As perguntas estão em `perguntas.js`; a primeira alternativa é sempre a certa, e o jogo embaralha. A lógica e o visual são os mesmos para todos os idiomas e ficam em [site/quiz.js](../../site/quiz.js) e [site/estilo.css](../../site/estilo.css).

Para acrescentar uma pergunta, copie uma linha de `perguntas.js`, dê um `id` novo, escreva a explicação e atualize o `total` do quiz em [site/aulas.js](../../site/aulas.js). Não renumere os `id` antigos: o progresso salvo usa esses nomes.
