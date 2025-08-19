describe('Pet Add Form', () => {
  it('should add a new pet and show it in the list', () => {
    cy.visit('http://localhost:4200/petclinic/owners');
    cy.get('a').contains('Juan Perez').click();
    cy.get('button').contains('Add New Pet').click();
    cy.get('#name').type('Firulais');
    cy.get('input[name=\'birthDate\']').type('2020-01-01');
    cy.get('#type').select('dog');
    cy.get('form').submit();
    cy.url().should('include', '/owners');
    cy.contains('Firulais').should('exist');
  });

  // TODO: Validar errores
  // it('should show validation errors for required fields', () => {
  //   cy.visit('http://localhost:4200/petclinic/owners');
  //   cy.get('form').submit();
  //   cy.contains('required').should('exist');
  // });
});
