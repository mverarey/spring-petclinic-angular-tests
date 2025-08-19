describe('Pet Delete Form', () => {
  it('should add a new pet, show it in the list and delete it', () => {

    var aleatorio = Math.round(Math.random() * 1000);
    cy.visit('http://localhost:4200/petclinic/owners');
    cy.get('a').contains('Juan Perez').click();
    cy.get('button').contains('Add New Pet').click();
    cy.get('#name').type('Firulais ' + aleatorio);
    cy.get('input[name=\'birthDate\']').type('2020-01-01');
    cy.get('#type').select('dog');
    cy.get('form').submit();
    cy.url().should('include', '/owners');
    cy.contains('Firulais ' + aleatorio).should('exist');
    cy.get('dd').contains('Firulais ' + aleatorio).closest('td').find('button').contains('Delete Pet').click();
    cy.contains('Firulais ' + aleatorio).should('not.exist');
  });

  // TODO: Validar errores
  // it('should show validation errors for required fields', () => {
  //   cy.visit('http://localhost:4200/petclinic/owners');
  //   cy.get('form').submit();
  //   cy.contains('required').should('exist');
  // });
});
