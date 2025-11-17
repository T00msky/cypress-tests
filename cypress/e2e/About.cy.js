describe('TS_4 About Page', () => {
  beforeEach(() => {
    cy.visit('https://sweetshop.netlify.app/about')
  })

  // TC_4.1
  it("TC_4.1 Verify the page has the header 'Sweet Shop Project'", () => {
    cy.get('h1.display-3').should('be.visible').and('contain', 'Sweet Shop Project')
  })

  // TC_4.2
  it('TC_4.2 Verify the page has a description', () => {
    cy.get('p.lead').should('have.length.at.least', 1)
    cy.get('p.lead').first().should('contain.text', 'DevTools')
  })

  // TC_4.3
  it('TC_4.3 Verify the page has a banner and it matches the year 2018', () => {
    cy.get('footer').should('be.visible')
    cy.get('footer').contains('2018').should('exist')
  })
})
