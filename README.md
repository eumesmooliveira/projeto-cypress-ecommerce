# 🛒 Automação de Testes E2E - E-commerce

Projeto prático de automação de testes End-to-End (E2E) estruturado para validar o fluxo principal de um e-commerce (SauceDemo). 

## 🎯 Objetivo
Garantir a confiabilidade da jornada do usuário desde a etapa de autenticação até o checkout final, com foco em prevenção de falhas e validação de interface (UI). 

## 🛠️ Tecnologias Utilizadas
* **Cypress:** Framework principal de testes E2E.
* **JavaScript:** Linguagem base da automação.
* **Node.js:** Ambiente de execução.

## 🧪 Cenários Automatizados
Neste projeto, apliquei uma abordagem de testes cobrindo tanto o caminho feliz quanto cenários de exceção:
1. **Cenário Negativo (Prevenção):** Bloqueio de acesso ao inserir credenciais inválidas na tela de login.
2. **Happy Path (Jornada Completa):** Login bem-sucedido, adição de item ao carrinho, validação de badges, preenchimento de formulário de entrega e conclusão do checkout.

## 📁 Evidências e Documentação (`/docs`)
Em conformidade com processos rigorosos de Quality Assurance, este projeto está configurado para gerar provas visuais de execução de forma automatizada. 
* O arquivo `cypress.config.js` foi parametrizado para gravar as execuções em modo headless.
* Os vídeos que comprovam a passagem dos testes são salvos automaticamente no diretório `cypress/evidencias/videos`.

## 🚀 Como executar este projeto localmente
1. Clone o repositório.
2. Instale as dependências executando `npm install`.
3. Para abrir a interface visual do Cypress, execute `npx cypress open`.
4. Para rodar os testes em modo headless (terminal) e gerar vídeos, execute `npx cypress run`.