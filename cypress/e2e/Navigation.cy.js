describe('TS_2 Navigation Tests', () => {

  const pages = {
    main: 'https://sweetshop.netlify.app/',
    sweets: 'https://sweetshop.netlify.app/sweets',
    about: 'https://sweetshop.netlify.app/about',
    login: 'https://sweetshop.netlify.app/login',
    basket: 'https://sweetshop.netlify.app/basket'
  }

  // Helper: Navigate via visible link text and check URL
  function testNavigation(from, linkText, expectedUrl) {
    cy.visit(pages[from])
    cy.contains(linkText).click()
    cy.url().should('eq', expectedUrl)
  }

  // --- FROM MAIN PAGE ---
  it('TC_2.1 "Sweets" page loads from main page correctly', () => {
    testNavigation('main', 'Sweets', pages.sweets)
  })

  it('TC_2.2 "About" page loads from main page correctly', () => {
    testNavigation('main', 'About', pages.about)
  })

  it('TC_2.3 "Login" page loads from main page correctly', () => {
    testNavigation('main', 'Login', pages.login)
  })

  it('TC_2.4 "Basket" page loads from main page correctly', () => {
    testNavigation('main', 'Basket', pages.basket)
  })

  // --- FROM SWEETS PAGE ---
  it('TC_2.5 Main page loads from "Sweets" page correctly', () => {
    testNavigation('sweets', 'Sweet Shop', pages.main)
  })

  it('TC_2.6 "About" page loads from "Sweets" page correctly', () => {
    testNavigation('sweets', 'About', pages.about)
  })

  it('TC_2.7 "Login" page loads from "Sweets" page correctly', () => {
    testNavigation('sweets', 'Login', pages.login)
  })

  it('TC_2.8 "Basket" page loads from "Sweets" page correctly', () => {
    testNavigation('sweets', 'Basket', pages.basket)
  })

  // --- FROM ABOUT PAGE ---
  it('TC_2.9 Main page loads from "About" page correctly', () => {
    testNavigation('about', 'Sweet Shop', pages.main)
  })

  it('TC_2.10 "Sweets" page loads from "About" page correctly', () => {
    testNavigation('about', 'Sweets', pages.sweets)
  })

  it('TC_2.11 "Login" page loads from "About" page correctly', () => {
    testNavigation('about', 'Login', pages.login)
  })

  it('TC_2.12 "Basket" page loads from "About" page correctly', () => {
    testNavigation('about', 'Basket', pages.basket)
  })

  // --- FROM LOGIN PAGE ---
  it('TC_2.13 Main page loads from "Login" page correctly', () => {
    testNavigation('login', 'Sweet Shop', pages.main)
  })

  it('TC_2.14 "Sweets" page loads from "Login" page correctly', () => {
    testNavigation('login', 'Sweets', pages.sweets)
  })

  it('TC_2.15 "About" page loads from "Login" page correctly', () => {
    testNavigation('login', 'About', pages.about)
  })

  it('TC_2.16 "Basket" page loads from "Login" page correctly', () => {
    testNavigation('login', 'Basket', pages.basket)
  })

  // --- FROM BASKET PAGE ---
  it('TC_2.17 Main page loads from "Basket" page correctly', () => {
    testNavigation('basket', 'Sweet Shop', pages.main)
  })

  it('TC_2.18 "Sweets" page loads from "Basket" page correctly', () => {
    testNavigation('basket', 'Sweets', pages.sweets)
  })

  it('TC_2.19 "About" page loads from "Basket" page correctly', () => {
    testNavigation('basket', 'About', pages.about)
  })

  it('TC_2.20 "Login" page loads from "Basket" page correctly', () => {
    testNavigation('basket', 'Login', pages.login)
  })

})
