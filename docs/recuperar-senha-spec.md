# Recuperar senha — Spec

## Problema

- Não existia tela de "esqueci a senha": o link em `conta.html` levava para o atendimento.
- Os botões "Entrar/Cadastrar com Facebook/Google" só abriam a página do Facebook e o Gmail, sem fazer login.

## Requisitos

- **R1. Página `recuperar-senha.html`**, no mesmo visual do login (cartão escuro, `form-*`), acompanhando os temas sazonais.
- **R2. Quatro etapas na mesma página**, trocadas por `assets/js/password-recovery.js`:
  1. **E-mail:** campo obrigatório com validação de formato e mensagem de erro em `aria-live`.
  2. **Link enviado:** mensagem neutra ("Se houver uma conta com…") que não revela se o e-mail é cadastrado; opção de usar outro e-mail.
  3. **Nova senha:** regras de força com checagem ao digitar (8+ caracteres, maiúsculas e minúsculas, número), confirmação igual e botão de mostrar/ocultar com `aria-pressed`.
  4. **Sucesso:** link para voltar ao login.
- **R3. Demonstrativo e honesto:** sem backend, nenhum e-mail é enviado e nenhuma senha é salva; as etapas 2 e 4 dizem isso, e a etapa 2 tem o botão "Simular link do e-mail".
- **R4. Acessibilidade:** rótulos (`.sr-only`) em todos os campos, foco no título de cada etapa ao trocar, alvos de toque ≥ 44px.
- **R5. `conta.html`:** "Esqueceu a senha?" aponta para a nova página; os botões de login social saem até existir login social de verdade.

## Fora de escopo

- Envio real de e-mail, token de redefinição e armazenamento de senha (exigem backend).
- Login e cadastro funcionais.
