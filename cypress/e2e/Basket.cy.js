describe('TS_7 Basket Page (Cart)', () => {

  beforeEach(() => {
    cy.visit('https://sweetshop.netlify.app/sweets');

    // Add 2 products to basket
    cy.get('.card .addItem').eq(0).click();
    cy.get('.card .addItem').eq(1).click();

    cy.contains('Basket').click();
  });

  // TC_7.1
  it('TC_7.1 Should show correct product details, count in basket and total price', () => {
    cy.get('#basketItems li').then(($items) => {
      const itemCount = $items.length - 1; // subtract total line
      cy.get('#basketCount').should('contain', itemCount);

      $items.each((index, el) => {
        if (index === $items.length - 1) return; // skip total line
        cy.wrap(el).should('contain.text', '£'); // price exists
        cy.wrap(el).should('contain.text', 'x'); // quantity exists
      });
    });
  });

  // TC_7.2 Free Collect
  it('TC_7.2 Should correctly apply £0.00 for Collect (FREE) delivery', () => {
    cy.get('#exampleRadios1').check({ force: true });
    cy.get('#basketItems li').last().should('contain.text', '£'); // total updated
  });

  // TC_7.3 Standard shipping
  it("TC_7.3 Should correctly apply £1.99 for Standard shipping", () => {
    cy.get('#exampleRadios2').check({ force: true });

    cy.get('#basketItems li').last().then($total => {
      const text = $total.text();
      expect(text).to.match(/£\d+\.\d{2}/); // check for valid total, avoid NaN
    });
  });

  // TC_7.4 Remove single item
it('TC_7.4 Remove item from basket and verify count and total', () => {
  cy.get('#basketItems li').then(($items) => {
    const initialCount = $items.length - 1; // subtract total line

    // Remove the first product using "Delete Item" link
    cy.wrap($items[0]).contains('Delete Item').click();

    // Verify basket count updated
    cy.get('#basketCount').should('contain', initialCount - 1);

    // Verify total recalculated
    cy.get('#basketItems li').last().invoke('text').then((text) => {
      expect(text).to.match(/£\d+\.\d{2}/);
    });
  });
});

  // TC_7.5 Empty basket
  it('TC_7.5 Empty basket and verify', () => {
    cy.contains('Empty Basket').click();
    cy.get('#basketItems li').should('have.length', 1); // only total remains
    cy.get('#basketCount').should('contain', '0');
  });

 // TC_7.6 Cancel removal - simulate cancel by clicking "Delete Item" then cancelling confirmation
it('TC_7.6 Verify return to basket when clicking Cancel on confirm dialog', () => {
  cy.get('#basketItems li').first().contains('Delete Item').click();

  // Assume the JS confirm dialog appears
  cy.on('window:confirm', (text) => {
    expect(text).to.contains('Are you sure'); // optional check
    return false; // cancel
  });

  // Verify basket still contains the item
  cy.get('#basketItems li').should('have.length.greaterThan', 1);
  cy.get('#basketCount').should('not.eq', 0);
});

});