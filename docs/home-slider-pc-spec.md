# Home: slider em HTML, "Encontre o PC ideal" e placas de vídeo — Spec

## Problema

- **Slider:** os três slides da home são JPGs com o texto desenhado na imagem. Leitor de tela não lê, editar exige refazer a arte, cada slide precisa de duas imagens (desktop e celular) e o slider não acompanha os temas sazonais.
- **"PC para geral":** as duas fotos são carregadas do servidor de um concorrente (`img.terabyteshop.com.br`), sem autorização, e a seção quebra se ele trocar os arquivos. Os cards não levam a lugar nenhum e o HTML tem tags `</a>` órfãs.

## Requisitos

### Slider (só na home)
- **S1.** Cada slide tem tag, título, texto e botão em HTML; a imagem mostra só o produto, com fundo escuro e brilho na cor de destaque.
- **S2.** Mesma marcação de rádios e `slide-box`, que o `assets/js/slide.js` já controla (setas, pontos, swipe, teclado, pausa e "reduzir movimento"). As outras páginas mantêm os slides em imagem.
- **S2.1. Correções no `slide.js` (valem para todas as páginas com slider):**
  - do último para o primeiro slide (e o contrário), o carrossel segue em frente usando uma cópia do 1º slide no fim, em vez de "rebobinar" por todos os slides;
  - imagens `lazy` visíveis no slider passam a carregar logo, para não surgirem depois da transição; as escondidas (variantes de outros eventos) continuam sem baixar;
  - o automático não volta a rodar depois de um clique enquanto o mouse ou o foco estiverem no slider.
- **S3.** O slide 1 tem três variantes (padrão, Natal, Ano Novo); o CSS mostra a do `data-season` ativo (ver `docs/temas-sazonais-spec.md`).
- **S4.** No celular (≤ 900px) o slide empilha imagem e texto, sem precisar de imagem separada.
- **S5.** Textos sem promessas que o site não garante (preço, prazo, frete).

| Slide | Destino | Imagem |
|---|---|---|
| 1 — Padrão | `promocao.html` | RTX 4090 |
| 1 — Natal | `promocao.html` | Controle DualSense |
| 1 — Ano Novo | `promocao.html` | Monitor LG UltraGear |
| 2 — Games | `games.html` | PS5 + God of War |
| 3 — Cadeiras | `cadeiras.html` | Cadeira gamer branca |

### Encontre o PC ideal
- **P1.** Quatro cards por perfil de uso, cada um com imagem do projeto, título, frase curta e link real:

| Perfil | Destino | Imagem |
|---|---|---|
| Home Office | `cadeiras.html` | cadeira ergonômica (`Yama.PNG`) |
| PC Gamer | `gabinetes.html` | `rise gabinete.png` |
| Criação/Streaming | `monitor.html` | `-monitor.png` |
| Kit Upgrade | `promocao.html` | `kit-upgrade.png` |

- **P2.** Nenhuma imagem de servidor externo.
- **P3.** Cards escuros (`--primary` com brilho na cor do tema), no mesmo estilo do slider e das placas de vídeo, para a home não ficar com um bloco branco grande; o card inteiro é o link, com foco visível e hover que respeita "reduzir movimento".
- **P4.** O título da seção continua sendo o `<h1>` da página, com a regra global de `h1`.

### Placas de vídeo (substitui o banner `promoc.jpg`)
- **G1.** O banner antigo era um `<a>` sem `href`, prometia "diversos modelos" e mostrava uma Radeon, mas o catálogo só tem duas placas NVIDIA. Ele vira uma seção em HTML com essas duas placas lado a lado:
  - RTX 3060 Ti Ventus 3X (`promocao-01`, R$ 1.199,99) — "Full HD no talo".
  - RTX 4090 Gaming Trio (`home-03`, R$ 5.099,99) — "4K sem concessões".
- **G2.** Cada placa tem botão "Comprar" com os mesmos `data-*` e ids do catálogo (contrato de `cart.js`), para somar com o mesmo item comprado pelo card.
- **G3.** Nome e preço repetem `data/products-promocao.js` e `data/products-home.js`: se o preço mudar lá, atualizar aqui também.
- **G4.** Cores pela cor de destaque do tema (acompanha Natal e Ano Novo); no celular (≤ 760px) as placas empilham.

## Fora de escopo
- Sliders das páginas de categoria.
- Novas páginas ou produtos de "PC montado".
