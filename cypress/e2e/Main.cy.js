describe('TS_1 Main Page', () => {
  beforeEach(() => {
    cy.visit('https://sweetshop.netlify.app/')
  })

  // TC_1.1
  it('TC_1.1 Verify the header with all navigation links is visible', () => {
    cy.get('header, nav').should('be.visible')
    cy.get('nav a').contains('Sweets').should('be.visible')
    cy.get('nav a').contains('About').should('be.visible')
    cy.get('nav a').contains('Login').should('be.visible')
    cy.get('nav a').contains('Basket').should('be.visible')
  })

  // TC_1.2
  it('TC_1.2 Verify welcome text is visible', () => {
    cy.contains('Welcome').should('be.visible')
  })

  // TC_1.3
  it("TC_1.3 Verify 'Browse Sweets' button is visible and navigates correctly", () => {
    cy.contains('Browse Sweets').should('be.visible').click()
    cy.url().should('include', '/sweets')
    cy.get('h1').should('contain', 'Browse sweets')
  })

  // TC_1.4
  it('TC_1.4 Verify page displays at least 4 popular sweets with correct info', () => {
    // Ensure we are on the homepage
    cy.url().should('eq', 'https://sweetshop.netlify.app/')

    // Check popular sweets section (cards on main page)
    cy.get('.card').should('have.length.at.least', 4)

    // Validate that each card has name, price, and image
    cy.get('.card').each(($card) => {
      cy.wrap($card).within(() => {
        cy.get('h4.card-title').should('not.be.empty')
        cy.get('small.text-muted').should('contain', '£')
        cy.get('img').should('have.attr', 'src').and('not.be.empty')
      })
    })
  })
})
