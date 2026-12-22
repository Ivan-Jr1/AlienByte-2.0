# Rodapé — Spec

## Problema

- `partials/footer.html` tinha 108KB, carregados em todas as 15 páginas; ~83KB eram dois selos em SVG ("Google Safe Browsing" e "Certificado SSL") que não são selos verificáveis.
- Só dois links, um deles ("Quem somos") apontando para `#`.
- Faltavam caminhos para os departamentos, a conta e o atendimento.

## Requisitos

- **F1. Faixa de ajuda:** e-mail e horário de atendimento (os mesmos de `atendimento.html`) e botão para a página de atendimento.
- **F2. Colunas:** marca; Departamentos (as 8 páginas de categoria); Minha conta (conta, favoritos, carrinho, atendimento); Formas de pagamento (os 8 ícones existentes).
- **F3. Barra final:** texto legal curto, com o ano preenchido por `script.js` (`data-current-year`), e link "Voltar ao topo" (`href="#"`, sem JS).
- **F4. Sem selos** que a loja não possui e sem links para páginas que não existem.
- **F5. Projeto de estudo:** o texto legal deixa claro que é um projeto demonstrativo, sem vendas reais, com CNPJ fictício.
- **F6. Temas:** destaques usam `--secondary` e acompanham Natal e Ano Novo.
- **F7. Sem `<nav>` no rodapé:** a regra global `nav { position: fixed }` é do menu do topo.

## Fora de escopo

- Redes sociais: entram quando existirem perfis reais.
- Página "Quem somos".
- Newsletter (exigiria backend).
