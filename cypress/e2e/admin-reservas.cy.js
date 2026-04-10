describe('Funcionalidade: Administrar Reserva de Livros', () => {

    beforeEach(() => {
        cy.loginApp(Cypress.env('USER_EMAIL'), Cypress.env('USER_SENHA'))
        //cy.loginToken(Cypress.env('TOKEN_COMUM'))
    });

    it('Deve exibir as reservas via intercept', () => {
        cy.fixture('reservas').then((dadosReserva) => {
            cy.intercept('GET', 'api/reservations', {
                statusCode: 200,
                body: dadosReserva
            }).as('listarReservas')

            cy.visit('dashboard.html')
            cy.wait('@listarReservas')
        })
    });

    it('Debugando reservas - EXERCÍCIO M17', () => {
  const reservasMock = [
    { id: 3, title: 'Dom Casmurro' },
    { id: 2, title: '1984' }
  ]

  cy.intercept('GET', '**/api/reservations', {
    statusCode: 200,
    body: reservasMock
  }).as('reservasAlt')

  cy.loginApp(Cypress.env('USER_EMAIL'), Cypress.env('USER_SENHA'))
  cy.visit('dashboard.html')

  cy.wait('@reservasAlt').then((res) => {
    console.log(res.response.body)
  })

  cy.get('body').then(($body) => {
    console.log($body.text())
  })
})

    it('Deve acessar dashboard direto com login via API - EXERCÍCIO M17', () => {
        cy.loginApp(Cypress.env('USER_EMAIL'), Cypress.env('USER_SENHA'))

        cy.visit('dashboard.html')

        cy.get('h4').should('contain', 'Olá')
    })

    it('Deve carregar reservas após login via API - EXERCÍCIO M17', () => {
  cy.fixture('reservas').then((dados) => {
    cy.intercept('GET', 'api/reservations', {
      statusCode: 200,
      body: dados
    }).as('lista')

    cy.loginApp(Cypress.env('USER_EMAIL'), Cypress.env('USER_SENHA'))
    cy.visit('dashboard.html')

    cy.wait('@lista')
    cy.get('body').should('contain', 'livro')
  })
})
});