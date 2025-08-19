describe('Visit Add Form', () => {
  it('should search for owner and show it in the list', () => {
    cy.visit('http://localhost:4200/owners');
    cy.get('#lastName').type('Perez');
    cy.get('form').submit();
    cy.url().should('include', '/owners');
    cy.contains('Juan').should('exist');
    cy.contains('Perez').should('exist');

    cy.get('a').contains('Juan Perez').click();
    cy.get('button').contains('Add Visit').click();

    cy.get('input[name="date"]').type('2025-08-18');
    cy.get('#description').type('Consulta general');
    cy.get('form').submit();
    cy.contains('Consulta general').should('exist');
  });

  // it('should add a new visit and show it in the list', () => {
  //   cy.visit('http://localhost:4200/visits/add');
  //   cy.get('#date').type('2025-08-18');
  //   cy.get('#description').type('Consulta general');
  //   cy.get('form').submit();
  //   cy.url().should('include', '/visits');
  //   cy.contains('Consulta general').should('exist');
  // });

  // it('should show validation errors for required fields', () => {
  //   cy.visit('http://localhost:4200/visits/add');
  //   cy.get('form').submit();
  //   cy.contains('required').should('exist');
  // });
});
