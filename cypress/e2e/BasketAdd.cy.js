describe('TS_6 Add to Basket Functionality', () => {

  // TC_6.1 - Random product from Main page
  it('TC_6.1 Should add random product from Main page to basket and verify', () => {
    cy.visit('https://sweetshop.netlify.app/')

    // Get all "Add to Basket" buttons on main page
    cy.get('.card .addItem').then(($buttons) => {
      const randomIndex = Math.floor(Math.random() * $buttons.length)
      cy.wrap($buttons[randomIndex]).click()
    })

    // Verify basket count incremented to 1
    cy.get('.badge').should('contain', '1')
  })

  // TC_6.2 - Random product from Sweets page
  it('TC_6.2 Should add random product from Sweets page to basket and verify', () => {
    cy.visit('https://sweetshop.netlify.app/sweets')

    // Get all "Add to Basket" buttons on sweets page
    cy.get('.card .addItem').then(($buttons) => {
      const randomIndex = Math.floor(Math.random() * $buttons.length)
      cy.wrap($buttons[randomIndex]).click()
    })

    // Verify basket count incremented to 1
    cy.get('.badge').should('contain', '1')
  })
})
