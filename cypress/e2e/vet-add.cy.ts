describe('Vet Add Form', () => {
  it('should add a new vet and show it in the list', () => {
    cy.visit('http://localhost:4200/vets/add');
    cy.get('#firstName').type('Ana');
    cy.get('#lastName').type('García');
    cy.get('#specialties').select('surgery');
    cy.get('form').submit();
    cy.url().should('include', '/vets');
    cy.contains('Ana').should('exist');
    cy.contains('García').should('exist');
  });

  // it('should show validation errors for required fields', () => {
  //   cy.visit('http://localhost:4200/vets/add');
  //   cy.get('form').submit();
  //   cy.contains('required').should('exist');
  // });
});
