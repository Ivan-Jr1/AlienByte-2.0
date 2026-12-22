# Temas sazonais AlienByte — Spec

## Problema

O site tem sempre a mesma cara, o ano inteiro. Em datas como Natal e Ano Novo, as lojas que entram no clima do evento ganham destaque e lembrança de marca. A AlienByte não tem nenhum mecanismo para isso.

## Objetivo

Durante eventos do calendário, o site **se adapta ao tema** (cores de destaque, faixa do evento, decoração), mantendo o **visual original** como base. Fora dos eventos, nada muda.

## Requisitos

- **R1. Visual original preservado:** layout, fontes, componentes e fluxos (busca, favoritos, carrinho, checkout) não mudam. O tema sazonal só sobrescreve tokens de cor e adiciona elementos decorativos.
- **R2. Eventos por data:** `assets/js/season.js` tem uma lista de eventos (`id`, início `MM-DD`, fim `MM-DD`) que define o tema ativo pela data local do visitante.
  - `natal`: 01/12 a 25/12 — destaque vermelho, verde da marca nos títulos, dourado no frete, neve caindo, gorro no logo.
  - `ano-novo`: 26/12 a 06/01 (atravessa a virada) — destaque dourado, brilho no logo, contagem regressiva até 01/01 00:00.
- **R3. Aplicação:** `season.js` roda no `<head>` e define `data-season="<id>"` no `<html>` antes da página aparecer (sem piscar). O CSS reage a esse atributo.
- **R4. Faixa do evento:** uma faixa no topo da nav mostra a mensagem do evento (no Ano Novo, com a contagem regressiva). A altura dela entra em `--nav-height`, então o conteúdo não fica escondido.
- **R5. Convivência:** combina com o tema claro/escuro de `theme.js`, sem substituí-lo.
- **R6. Teste:** `?tema=natal`, `?tema=ano-novo` ou `?tema=padrao` força um tema e vale até fechar a aba; `?tema=auto` volta para a data.
- **R7. Movimento:** com `prefers-reduced-motion`, a neve não é criada e os brilhos não piscam.
- **R8. Acessibilidade:** decoração com `aria-hidden` e `pointer-events: none`; texto sobre as cores do evento com contraste AA.

## Tokens por evento

| Token | Padrão | Natal | Ano Novo |
|---|---|---|---|
| `--secondary` | `#00dd53` | `#ff3b4e` | `#f5c542` |
| `--secondary-rgb` | `0, 221, 83` | `255, 59, 78` | `245, 197, 66` |
| `--primary-color` | `#34a55d` | `#34a55d` | `#a67c00` |
| `--accent-hover` | `#45d97c` | `#ff6b7a` | `#ffd76a` |
| `--accent-bright` | `#63ff9d` | `#ffd166` | `#ffe8a3` |
| `--pill-frete` | `--accent-hover` | `#f5c542` | `#ffd76a` |

## Fora de escopo

- Redesign do visual base. O protótipo de redesign (identidade sci-fi, novas fontes) fica só como referência.
- Novos eventos (Black Friday, Dia dos Namorados etc.): basta adicionar uma entrada em `SEASONS` e um bloco de tokens no CSS, numa mudança separada.
- Novas dependências.

## Plano

1. Trocar as cores verdes fixas do CSS por tokens (sem mudança visual no padrão).
2. Criar `season.js` e os blocos `[data-season]` no CSS.
3. Carregar `season.js` no `<head>` de todas as páginas, logo após `theme.js`.
4. Revisar cada evento nos temas claro e escuro, com `?tema=`.
