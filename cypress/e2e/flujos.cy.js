// Flujos principales, como los haría un usuario
// Los datos los entrega MSW, igual que en la app
// Las visitas no empiezan con "/" para que se mantenga la ruta base
describe('Flujos principales', () => {
  it('va de la lista al detalle de un entrenamiento', () => {
    cy.visit('entrenamientos')
    cy.get('article').should('have.length', 6)

    cy.contains('article', 'Fuerza tren superior').contains('a', 'Ver detalle').click()

    cy.location('pathname').should('match', /\/entrenamientos\/2$/)
    cy.contains('h1', 'Fuerza tren superior').should('be.visible')
  })

  it('muestra los ejercicios, las repeticiones y las calorías al entrar directo', () => {
    cy.visit('entrenamientos/2')
    cy.contains('h1', 'Fuerza tren superior').should('be.visible')
    cy.contains('320 calorías quemadas').should('be.visible')

    // Lista de ejercicios de la sección
    cy.contains('h2', 'Ejercicios').parent().find('li').should('have.length', 4)
    cy.contains('li', 'Flexiones de brazos').should('contain', '15 repeticiones')
    cy.contains('li', 'Fondos en banco').should('contain', '10 repeticiones')
  })

  it('avisa si el entrenamiento no existe y vuelve a la lista', () => {
    cy.visit('entrenamientos/99')
    cy.contains('Entrenamiento no encontrado').should('be.visible')

    cy.contains('a', 'Ver todos los entrenamientos').click()

    cy.location('pathname').should('match', /\/entrenamientos$/)
    cy.get('article').should('have.length', 6)
  })

  it('muestra la página no encontrada y navega con el menú', () => {
    cy.visit('no-existe')
    cy.contains('h1', 'Página no encontrada').should('be.visible')

    cy.contains('nav a', 'Entrenamientos').click()

    cy.contains('h1', 'Entrenamientos').should('be.visible')
    cy.get('article').should('have.length', 6)
  })
})
