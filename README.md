# Cypress Playground

Projeto de estudo de automação E2E com **Cypress**, feito no treinamento **Cypress Skills** (Fernando Papito).
O objetivo é **testar cada tipo de campo/componente web** que aparece no dia a dia: inputs, selects, radios, checkboxes, calendário, upload, tabelas, drag and drop, iframe e consumo de API.

![Tela inicial](docs/login.png)

<details>
<summary>Mais telas</summary>

![Home](docs/home.png)
![Tables](docs/tables.png)

</details>

## Aplicação local

O site original (`https://playground.cyskills.com.br`) **está fora do ar**: o domínio não existe mais no DNS.
Por isso o playground foi **reconstruído em [`app/`](app/)** a partir dos seletores usados nos testes. É HTML/CSS/JS puro, sem dependências, com menu lateral escuro, conteúdo claro e botões e destaques em verde.

## ▶️ Como rodar

**Pré-requisito:** Node.js 18 ou superior.

```bash
# 1. Instalar as dependências (Cypress) — só na primeira vez
npm install

# 2. Subir o playground em http://localhost:3000 (deixe este terminal aberto)
npm start

# 3. Em outro terminal, rodar os testes
npm run cy:open    # modo interativo (abre o Cypress)
npm run cy:run     # modo headless (só terminal)
```

> [!IMPORTANT]
> **Credenciais de acesso**
>
> | E-mail | Senha |
> |---|---|
> | `papito@cyskills.com.br` | `showtime` |
>
> São as mesmas usadas pelos testes (`cy.doLogin()`). Qualquer outra combinação mostra a mensagem de erro do login.

> Para rodar os testes contra outro endereço: `CYPRESS_BASE_URL=https://... npm run cy:run`

## O que cada teste cobre

| Spec | Rota | Componente / técnica exercitada |
|---|---|---|
| `login.cy.js` | `/` | Login com sucesso e 6 cenários de erro (senha inválida, e-mail inexistente, formato inválido, campos vazios) |
| `inputs.cy.js` | `/input-fields` | Campos `text`, `email`, `number` e `date` |
| `textarea.cy.js` | `/textarea` | Área de texto com várias linhas |
| `select.cy.js` | `/select` | `<select>` nativo (`.select()`) e seleção múltipla customizada |
| `radio.cy.js` | `/radio` | Radio button clicando no `label` |
| `checkbox.cy.js` | `/checkbox` | Marcar opções específicas e marcar todas em lote com `forEach` |
| `datepicker.cy.js` | `/date-picker` | Calendário `readonly`: escolher mês no select, digitar o ano e clicar no dia |
| `upload.cy.js` | `/upload` | `.selectFile()` com PDF e imagem (preview via `blob:`) |
| `tags.cy.js` | `/tags` | Campo de tags com `{Enter}` |
| `tables.cy.js` | `/tables` | Validar linha, excluir com modal (confirmar/cancelar), link com `target="_blank"` |
| `dnd.cy.js` | `/tasks` | Drag and drop com `trigger('dragstart'/'drop')` e `DataTransfer` |
| `iframe.cy.js` | `/iframe` | Acessar elementos dentro de um `<iframe>` |
| `cep.cy.js` | `/cep` | Mock da API ViaCEP com `cy.intercept()` + `cy.wait()` |

## Comandos customizados ([cypress/support/commands.js](cypress/support/commands.js))

- `cy.goHome()`: abre a página inicial e valida o título "Faça login"
- `cy.login(email, senha)`: preenche e envia o formulário (ignora campos vazios)
- `cy.doLogin()`: login com o usuário padrão e validação de sucesso
- `cy.userLoggedIn()`: valida a mensagem de boas-vindas
- `cy.noticeHave(texto)`: valida a mensagem de erro do login
- `cy.goTo(rota, titulo)`: navega pelo menu e confere o título da página

## Estrutura

```
app/                 réplica do playground (index.html, app.js, styles.css, favicon.svg)
server.js            servidor estático com fallback de SPA
cypress/e2e/         um spec por tipo de componente
cypress/fixtures/    arquivos usados no upload (doc.pdf, liga.jpg)
cypress/support/     comandos customizados
docs/                prints das telas
```
