describe('Specialty Add Form', () => {
  var aleatorio = Math.round(Math.random() * 1000);
  it('should add a new specialty and show it in the list', () => {
    cy.visit('http://localhost:4200/specialties');
    cy.get('button').contains('Add').click();
    cy.get('#name').type('Cardiology ' + aleatorio);
    cy.get('form').submit();
    cy.url().should('include', '/specialties');
    cy.get('input[name="spec_name"]').last().should('have.value', 'Cardiology ' + aleatorio);
  });

//   it('should show validation errors for required fields', () => {
//     cy.visit('http://localhost:4200/specialties/add');
//     cy.get('form').submit();
//     cy.contains('required').should('exist');
//   });
});
