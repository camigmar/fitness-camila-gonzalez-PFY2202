// Flujos principales, como los haría un usuario
// Los datos los entrega MSW, igual que en la app
describe('Flujos principales', () => {
  it('busca un destino desde Home y entra a su detalle', () => {
    cy.visit('/')
    cy.get('#buscar-destino').type('Perú')
    cy.contains('button', 'Buscar').click()

    // Llega a Destinos con la lista filtrada
    cy.location('search').should('eq', '?q=Per%C3%BA')
    cy.contains('1 de 6 destinos').should('be.visible')
    cy.get('article').should('have.length', 1).and('contain', 'Cusco')

    cy.contains('a', 'Ver vuelos y hoteles').click()

    cy.location('pathname').should('match', /\/destinos\/2$/)
    cy.contains('h1', 'Cusco').should('be.visible')
    cy.contains('Mostrando 3 de 3 vuelos').should('be.visible')
  })

  it('filtra destinos, ve el mensaje sin resultados y vuelve a ver todos', () => {
    cy.visit('/destinos')
    cy.get('article').should('have.length', 6)

    cy.get('#buscador-destinos').type('japon')
    cy.get('article').should('have.length', 1).and('contain', 'Tokio')

    cy.get('#buscador-destinos').clear()
    cy.get('#buscador-destinos').type('Marte')
    cy.contains('No encontramos destinos para “Marte”.').should('be.visible')
    cy.get('article').should('not.exist')

    cy.contains('button', 'Ver todos los destinos').click()

    cy.get('#buscador-destinos').should('have.value', '')
    cy.get('article').should('have.length', 6)
  })

  it('cambia entre vuelos y hoteles, usa "Solo disponibles" y reserva', () => {
    cy.visit('/destinos/2')
    cy.contains('Mostrando 3 de 3 vuelos').should('be.visible')

    cy.contains('button', 'Hoteles').click()
    cy.contains('Mostrando 3 de 3 hoteles').should('be.visible')
    // El hotel agotado no se puede reservar
    cy.contains('article', 'Hostal Inti').contains('button', 'Reservar').should('be.disabled')

    cy.contains('label', 'Solo disponibles').click()
    cy.contains('Mostrando 2 de 3 hoteles').should('be.visible')
    cy.contains('article', 'Hostal Inti').should('not.exist')

    // El filtro se mantiene al volver a los vuelos
    cy.contains('button', 'Vuelos').click()
    cy.contains('Mostrando 2 de 3 vuelos').should('be.visible')

    cy.contains('article', 'LATAM').contains('button', 'Reservar').click()
    cy.contains('article', 'LATAM')
      .contains('La reserva en línea estará disponible pronto.')
      .should('be.visible')
  })

  it('vuelve al inicio desde una ruta que no existe y navega con el menú', () => {
    cy.visit('/no-existe')
    cy.contains('h1', 'Página no encontrada').should('be.visible')

    cy.contains('a', 'Volver al inicio').click()
    cy.contains('h1', 'haz que pase: viaja').should('be.visible')

    cy.contains('nav a', 'Destinos').click()
    cy.contains('h1', 'Destinos').should('be.visible')
    cy.get('article').should('have.length', 6)

    cy.contains('nav a', 'Inicio').click()
    cy.contains('h1', 'haz que pase: viaja').should('be.visible')
  })
})
