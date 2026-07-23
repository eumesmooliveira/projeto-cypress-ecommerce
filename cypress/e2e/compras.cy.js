describe('Fluxo de Compras - SauceDemo', () => {
  
  beforeEach(() => {
    // Acessa a baseUrl configurada antes de cada teste
    cy.visit('/')
  })

  it('Deve bloquear o login com credenciais inválidas (Cenário Negativo)', () => {
    cy.get('[data-test="username"]').type('usuario_errado')
    cy.get('[data-test="password"]').type('senha_errada')
    cy.get('[data-test="login-button"]').click()
    
    // Valida se a mensagem de erro apareceu na tela
    cy.get('[data-test="error"]').should('contain', 'Epic sadface: Username and password do not match')
  })

  it('Deve realizar uma compra com sucesso (Happy Path)', () => {
    // 1. Login
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // Valida se entrou na página de inventário
    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('contain', 'Products')

    // 2. Adicionar mochila ao carrinho
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('.shopping_cart_badge').should('have.text', '1') 

    // 3. Checkout
    cy.get('.shopping_cart_link').click()
    cy.get('[data-test="checkout"]').click()

    // 4. Preencher formulário de entrega
    cy.get('[data-test="firstName"]').type('Felipe')
    cy.get('[data-test="lastName"]').type('Oliveira')
    cy.get('[data-test="postalCode"]').type('78550-000')
    cy.get('[data-test="continue"]').click()

    // 5. Finalizar
    cy.get('[data-test="finish"]').click()

    // 6. Validar sucesso
    cy.get('.complete-header').should('contain', 'Thank you for your order!')
  })
})