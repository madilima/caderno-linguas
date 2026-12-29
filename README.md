# Caderno de Línguas

Os meus resumos de **espanhol** e **inglês**: gramática com exemplos, dicas para quem fala português, exercícios com gabarito e um quiz de cada idioma.

| Idioma | Aulas | Quiz |
|---|---|---|
| Espanhol (A1 ao B1) | [espanhol/](espanhol/README.md) | [¡Olé!](quiz/espanhol/README.md), com 107 perguntas |
| Inglês (A1 ao B1 e técnico) | [ingles/](ingles/README.md) | [Hello, World!](quiz/ingles/README.md), com 164 perguntas |

## Como abrir

O site é só HTML, CSS e JavaScript: não precisa instalar nada. A partir desta pasta:

```bash
python3 -m http.server 4220
```

Depois acesse <http://localhost:4220/>. Abrir o `index.html` com dois cliques não funciona, porque o navegador não deixa a página ler os arquivos das aulas sem um servidor.

## Estrutura

```
modulo-linguas/
├── index.html         a página do caderno
├── site/
│   ├── aulas.js       o índice: quais aulas existem e em que ordem
│   ├── app.js         as telas e o progresso (localStorage)
│   ├── markdown.js    transforma os .md em HTML (veio do Caderno Tech)
│   └── estilo.css
├── espanhol/          20 textos
├── ingles/            22 textos, uma pasta por nível
└── quiz/
    ├── espanhol/
    └── ingles/
```

## Como acrescentar uma aula

1. Crie o `.md` na pasta do idioma. A primeira linha é o título: `# Artigos — a, an, the`.
2. Acrescente uma linha em [site/aulas.js](site/aulas.js), no grupo certo.
