describe('TS_3 Login Page', () => {
  beforeEach(() => {
    cy.visit('https://sweetshop.netlify.app/login')
  })

  // TC_3.1
  it("TC_3.1 Verify the page title is 'Login'", () => {
     cy.get('h1.display-3').should('be.visible').and('contain', 'Login')
    cy.get('h1, h2').contains('Login', { matchCase: false }).should('be.visible')
  })

  // TC_3.2
  it('TC_3.2 Verify the page has a description', () => {
    cy.get('p, .lead, .text-muted').should('exist')
  })

  // TC_3.3
  it("TC_3.3 Verify the page contains 'email' and 'password' input fields", () => {
    cy.get('input[type="email"]').should('be.visible')
    cy.get('input[type="password"]').should('be.visible')
  })

  // TC_3.4
  it("TC_3.4 Verify the page contains a 'Login' button", () => {
    cy.get('button, input[type="submit"]').contains(/login/i).should('be.visible')
  })

  // TC_3.5
  it('TC_3.5 Verify links to Twitter, Facebook, Linkedin', () => {
    cy.get('a[href*="twitter.com"]').should('exist')
    cy.get('a[href*="facebook.com"]').should('exist')
    cy.get('a[href*="linkedin.com"]').should('exist')
  })

  // TC_3.6
  it('TC_3.6 Positive login with valid data', () => {
    cy.get('input[type="email"]').type('test@example.com')
    cy.get('input[type="password"]').type('password123')
    cy.get('button, input[type="submit"]').contains(/login/i).click()
    cy.url().should('not.include', '/login') // Assume redirect on success
  })

  // TC_3.7
  it('TC_3.7 Negative login with wrong email format', () => {
    cy.get('input[type="email"]').type('invalid-email')
    cy.get('input[type="password"]').type('password123')
    cy.get('button, input[type="submit"]').contains(/login/i).click()
    cy.get('input:invalid').should('have.length.at.least', 1)
  })

  // TC_3.8
  it('TC_3.8 Negative login with empty email', () => {
    cy.get('input[type="password"]').type('password123')
    cy.get('button, input[type="submit"]').contains(/login/i).click()
    cy.get('input:invalid').should('exist')
  })

  // TC_3.9
  it('TC_3.9 Negative login with empty password', () => {
    cy.get('input[type="email"]').type('test@example.com')
    cy.get('button, input[type="submit"]').contains(/login/i).click()
    cy.get('input[type="password"]:invalid').should('exist')
  })

  // TC_3.10
  it('TC_3.10 Negative login with empty email and empty password', () => {
    cy.get('button, input[type="submit"]').contains(/login/i).click()
    cy.get('input:invalid').should('have.length.at.least', 2)
  })
})
