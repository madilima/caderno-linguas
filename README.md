# Caderno de Línguas

Os meus resumos de **espanhol, inglês, italiano, coreano e japonês**: lições com exemplos, dicas para quem fala português, exercícios com gabarito e um quiz de cada idioma.

No ar em <https://madilima.github.io/caderno-linguas/>.

| Idioma | Níveis | Lições | Quiz |
|---|---|---|---|
| [Espanhol](espanhol/README.md) | A1 ao B1 | 20 | [¡Olé!](quiz/espanhol/README.md), 107 perguntas |
| [Inglês](ingles/README.md) | A1 ao C1, com inglês técnico | 34 | [Hello, World!](quiz/ingles/README.md), 260 perguntas |
| [Italiano](italiano/README.md) | A1 ao C1 | 21 | [Andiamo!](quiz/italiano/README.md), 100 perguntas |
| [Coreano](coreano/README.md) | A1 ao C1 | 21 | [Hwaiting!](quiz/coreano/README.md), 100 perguntas |
| [Japonês](japones/README.md) | N5 ao N1 | 21 | [Ganbatte!](quiz/japones/README.md), 100 perguntas |

## Como abrir

O site é só HTML, CSS e JavaScript: não precisa instalar nada. A partir desta pasta:

```bash
python3 -m http.server 4220
```

Depois acesse <http://localhost:4220/>. Abrir o `index.html` com dois cliques não funciona, porque o navegador não deixa a página ler os arquivos das lições sem um servidor.

## XP, sequência e meta

- Concluir uma lição vale 20 XP. Acertar uma pergunta pela primeira vez vale 5 XP; nas repetições, 1 XP.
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
│   ├── estado.js      o progresso, o XP e a sequência
│   ├── markdown.js    transforma os .md em HTML (veio do Caderno Tech)
│   ├── icones.js
│   └── estilo.css     o visual synthwave
├── espanhol/ ingles/ italiano/ coreano/ japones/
└── quiz/              as perguntas de cada idioma
```

## Como acrescentar uma lição

1. Crie o `.md` na pasta do idioma. A primeira linha é o título: `# Artigos — a, an, the`.
2. Acrescente uma linha em [site/aulas.js](site/aulas.js), no grupo certo.

Em japonês, a leitura entre parênteses logo depois do kanji, como em `食（た）べる`, aparece em cima dele no site.
