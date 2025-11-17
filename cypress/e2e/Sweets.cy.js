describe('TS_5 Sweets Page', () => {
  beforeEach(() => {
    cy.visit('https://sweetshop.netlify.app/sweets')
  })

  it("TC_5.1 Verify the page title is 'Browse sweets'", () => {
    cy.get('h1.display-3').should('contain.text', 'Browse sweets').and('be.visible')
  })

  it("TC_5.2 Verify each product has a name", () => {
    cy.get('.card').each(($card) => {
      cy.wrap($card).find('h4.card-title').should('exist').and('not.be.empty')
    })
  })

  it("TC_5.3 Verify each product has a price", () => {
    cy.get('.card').each(($card) => {
      cy.wrap($card).find('small.text-muted').should('contain.text', '£')
    })
  })

  it("TC_5.4 Verify each product has an image that loads", () => {
    cy.get('.card').each(($card) => {
      cy.wrap($card).find('img.card-img-top').should('have.attr', 'src').and('not.be.empty')
        .then(($img) => {
          cy.wrap($img[0].naturalWidth).should('be.greaterThan', 0)
        })
    })
  })

  it("TC_5.5 Verify each product has an 'Add to Basket' button", () => {
    cy.get('.card').each(($card) => {
      cy.wrap($card).contains('Add to Basket').should('be.visible')
    })
  })
})
