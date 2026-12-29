# Caderno de Línguas

Os meus resumos de **espanhol, inglês, italiano, coreano e japonês**: lições com exemplos, dicas para quem fala português, exercícios com gabarito, um quiz de cada idioma e a Roda das Letras.

No ar em <https://madilima.github.io/caderno-linguas/>.

| Idioma | Níveis | Lições | Quiz |
|---|---|---|---|
| [Espanhol](espanhol/README.md) | A1 ao C1 | 36 | [¡Olé!](quiz/espanhol/README.md), 197 perguntas |
| [Inglês](ingles/README.md) | A1 ao C1, com inglês técnico | 35 | [Hello, World!](quiz/ingles/README.md), 260 perguntas |
| [Italiano](italiano/README.md) | A1 ao C1 | 22 | [Andiamo!](quiz/italiano/README.md), 100 perguntas |
| [Coreano](coreano/README.md) | A1 ao C1 | 22 | [Hwaiting!](quiz/coreano/README.md), 100 perguntas |
| [Japonês](japones/README.md) | N5 ao N1 | 22 | [Ganbatte!](quiz/japones/README.md), 100 perguntas |

## Como abrir

O site é só HTML, CSS e JavaScript: não precisa instalar nada. A partir desta pasta:

```bash
python3 -m http.server 4220
```

Depois acesse <http://localhost:4220/>. Abrir o `index.html` com dois cliques não funciona, porque o navegador não deixa a página ler os arquivos das lições sem um servidor.

## Roda das Letras

Uma pista para cada letra do alfabeto, até dar a volta na roda. São 459 palavras, com um tema para cada nível:

| Idioma | Níveis | Palavras |
|---|---|---|
| Espanhol | A1, A2, B1, B2, C1 | 112 |
| Inglês | A1, A2, B1, B2, C1 | 125 |
| Italiano | A1, A2, B1, B2, C1 | 97 |
| Coreano | TOPIK 1, 2, 3 e 4, 5 e 6 | 52 |
| Japonês | N5, N4, N3, N2 e N1 | 73 |

Dá para responder escrevendo (em coreano e japonês, montando a palavra com peças) ou falando em voz alta, com ou sem relógio. Letras sem uma boa palavra ficam de fora da roda. Em coreano, a roda usa a consoante inicial; em japonês, o primeiro kana.

## XP, sequência e meta

- Concluir uma lição vale 20 XP. Acertar uma pergunta, ou escrever uma palavra da roda, pela primeira vez vale 5 XP; nas repetições e no modo de falar, 1 XP.
- A cada 250 XP você sobe um nível.
- A sequência conta os dias seguidos de estudo, e o calendário marca cada um deles.
- A meta diária pode ser de 30, 50, 100 ou 150 XP.

Tudo fica salvo só no navegador (localStorage).

## Estrutura

```
modulo-linguas/
├── index.html         a página do caderno
├── site/
│   ├── aulas.js       o índice: idiomas, lições e a ordem delas
│   ├── app.js         as telas
│   ├── quiz.js        o Quiz Relâmpago e o quiz completo
│   ├── roda.js        a Roda das Letras
│   ├── estado.js      o progresso, o XP e a sequência
│   ├── markdown.js    transforma os .md em HTML (veio do Caderno Tech)
│   ├── icones.js
│   └── estilo.css     o visual synthwave
├── espanhol/ ingles/ italiano/ coreano/ japones/
├── quiz/              as perguntas de cada idioma
└── roda/              as palavras da Roda das Letras
```

## Como acrescentar uma lição

1. Crie o `.md` na pasta do idioma. A primeira linha é o título: `# Artigos — a, an, the`.
2. Acrescente uma linha em [site/aulas.js](site/aulas.js), no grupo certo.

Para mudar as palavras da roda, edite `roda/<idioma>.js` (uma palavra por linha: `resposta|pista|nota`) e o total em `site/aulas.js`.

Em japonês, a leitura entre parênteses logo depois do kanji, como em `食（た）べる`, aparece em cima dele no site.
