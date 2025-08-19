describe('Owner Add Form', () => {
  it('should add a new owner and show it in the list', () => {
    cy.visit('http://localhost:4200/owners/add');
    cy.get('#firstName').type('Juan');
    cy.get('#lastName').type('Perez');
    cy.get('#address').type('Calle Falsa 123');
    cy.get('#city').type('Ciudad');
    cy.get('#telephone').type('1234567890');
    cy.get('form').submit();
    cy.url().should('include', '/owners');
    cy.contains('Juan').should('exist');
    cy.contains('Perez').should('exist');
  });

  // it('should show validation errors for required fields', () => {
  //   cy.visit('http://localhost:4200/owners/add');
  //   cy.get('.ownerFullName').should('exist');
  // });
});
