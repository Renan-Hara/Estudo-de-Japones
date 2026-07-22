# 日本語 — Trilha de Estudos de Japonês

Site estático e gamificado para memorizar palavras e frases do japonês através de quizzes de digitação.

## Como funciona

Cada trilha sorteia um item (kanji, verbo, partícula etc.), você escreve a leitura/tradução nos campos e confere a resposta. Um "carimbo" de hanko (合格 / ✕) dá o feedback visual, junto com a resposta correta completa.

| Trilha | Arquivo | O que pratica |
|---|---|---|
| Kanji N5 | `index.html` | 108 kanjis do nível N5 — leitura + significado |
| Verbos | `verbos.html` | Forma ます e significado |
| Cumprimentos | `cumprimentos.html` | Romaji + significado de saudações |
| Números | `numeros.html` | Leitura de números compostos em kanji |
| Modos | `modos.html` | Estruturas gramaticais de polidez/pedido |
| Partículas | `particulas.html` | Função gramatical de cada partícula |

A navbar tem uma busca funcional: ao digitar o nome de uma trilha ("verbos", "números"...), o usuário será levado direto para a página.

## Estrutura do projeto

```
r_nihongo/
├── trilha.html          # página inicial com o menu de trilhas
├── index.html            # quiz de kanji
├── verbos.html            # quiz de verbos
├── cumprimentos.html      # quiz de saudações
├── numeros.html           # quiz de números
├── modos.html             # quiz de formas de polidez
├── particulas.html        # quiz de partículas
├── css/
│   └── style.css          # identidade visual + componentes
├── js/
│   ├── quiz-engine.js      # motor genérico dos quizzes (sorteio + validação)
│   └── busca.js            # busca funcional da navbar
└── img/                    # imagens de fundo e ícones
```

Cada página de quiz é só os dados (um array de objetos) + uma chamada para `QuizEngine.iniciarQuiz(...)`. Pra criar uma trilha nova, basta duplicar esse padrão.

## Identidade visual

Paleta inspirada em índigo (*ai-iro*), vermelho de carimbo hanko e papel washi — fugindo do azul/vermelho padrão do Bootstrap.

| Cor | Uso | Hex |
|---|---|---|
| 🟦 Índigo | navbar, botão "gerar" | `#22395C` |
| 🟥 Hanko | destaques, botão "confirmar" | `#AC3729` |
| ⬜ Washi | fundo das páginas | `#F7F1E4` |
| 🟡 Ouro | detalhes, item ativo | `#B8923F` |
| ⬛ Sumi | texto | `#211F1C` |

Tipografia: **Shippori Mincho** (títulos, com boa leitura de kanji) + **Zen Kaku Gothic New** (corpo do texto).

## Tecnologias usadas

- HTML5 + CSS3 (variáveis nativas, sem pré-processador)
- JavaScript puro (sem framework)
- [Bootstrap 5.3](https://getbootstrap.com/) — grid e componentes base
- [Font Awesome 7](https://fontawesome.com/) — ícones
- [Google Fonts](https://fonts.google.com/) — Shippori Mincho e Zen Kaku Gothic New

## Próximos passos

Ainda pretendo atualizar o sistema, tanto na correção de funcionalidades que ainda não estão inteiramente corretas, quanto na expansão do conteúdo do sistema:

- [ ] Sistema de pontuação e sequência de acertos (streak)
- [ ] Progresso salvo entre sessões (`localStorage`)
- [ ] Modo de múltipla escolha como alternativa à digitação
- [ ] Tela de estatísticas por trilha (acertos/erros)
- [ ] Correção de alguns quizzes que não aceitam somente uma das diferentes respostas corretas

## Considerações

Comecei esse projeto somente para memorizar kanjis e acabei expandindo essa ideia para outros elementos da língua japonesa. É um sistema educativo e divertido para iniciantes nos estudos de japonês, o qual é baseado em conceitos da gamificação da educação.
