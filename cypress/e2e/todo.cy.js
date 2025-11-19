describe('pruebas de la pagina TODO', () => {
  it('añadir tarea', () => {
  
    cy.visit('https://todomvc.com/examples/react/dist/#/')
    cy.get('[data-testid="text-input"]').type("comprar el pan{enter}")
  })
  
  
})