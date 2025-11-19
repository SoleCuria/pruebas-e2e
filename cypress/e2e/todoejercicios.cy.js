describe('pruebas de la pagina TODO', () => {

  beforeEach(() => {
  cy.visit('https://todomvc.com/examples/react/dist/#/')

})

  it('añadir tarea', () => {
  
    cy.get('[data-testid="text-input"]').type("comprar el pan{enter}")
  })
 it('marcar tarea como completada', () => {
  
    cy.get('[data-testid="text-input"]').type("comprar el pan{enter}")
    cy.contains('.todo-list li', 'comprar el pan').as('tarea')
    cy.get('@tarea').find('.toggle').check()
  
  })
  it('desmarcar tarea como completada', () => {

    cy.get('[data-testid="text-input"]').type('comprar el pan{enter}')
    cy.contains('.todo-list li', 'comprar el pan').as('tarea')
    cy.get('@tarea').find('.toggle').check()
    cy.get('@tarea').find('.toggle').uncheck()
  })

it('borra una tarea correctamente', () => {

  cy.get('[data-testid="text-input"]').type('comprar chocolate{enter}')
  cy.contains('.todo-list li', 'comprar chocolate').as('tarea')
  cy.get('@tarea').trigger('mouseover').find('button.destroy').click({ force: true })

  }) 

  it('filtrar tareas', () => {

  cy.get('[data-testid="text-input"]').type('comprar chocolate{enter}')
  cy.contains('.todo-list li', 'comprar chocolate').as('tarea')
  cy.get('[data-testid="text-input"]').type('comprar el pan{enter}')
  cy.contains('.todo-list li', 'comprar el pan').as('tarea 1')
  cy.get('@tarea').find('.toggle').check()
  cy.get('[data-testid="text-input"]').type('comprar azucar{enter}')
  cy.contains('.todo-list li', 'comprar chocolate').as('tarea 2')
  cy.get('[data-testid="text-input"]').type('comprar agua{enter}')
  cy.contains('.todo-list li', 'comprar el pan').as('tarea 3')
  cy.get('@tarea 3').find('.toggle').check()
  cy.get('[data-testid="footer-navigation"] > :nth-child(3) > a').click()
  cy.get('[data-testid="footer-navigation"] > :nth-child(2) > a').click()
  cy.get('[data-testid="footer-navigation"] > :nth-child(1) > a').click()
  

  })

  it('Editar tarea', () => { 
    cy.get('.new-todo').type('Comprar mantequilla{enter}') 
    cy.get('.todo-list li label').dblclick() 
    cy.get('.todo-list li .edit').clear().type('Comprar mantequilla y pan{enter}') 
    cy.get('.todo-list li').should('contain', 'Comprar mantequilla y pan')

})

})
