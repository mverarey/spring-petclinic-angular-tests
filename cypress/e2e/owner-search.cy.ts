describe('Owner Search Form', () => {
  it('should search for owner and show it in the list', () => {
    cy.visit('http://localhost:4200/owners');
    cy.get('#lastName').type('Perez');
    cy.get('form').submit();
    cy.url().should('include', '/owners');
    cy.contains('Juan').should('exist');
    cy.contains('Perez').should('exist');
  });
});
