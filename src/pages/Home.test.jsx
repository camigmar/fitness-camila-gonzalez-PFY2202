import { screen, within } from '@testing-library/react'
import { renderApp } from '../test/renderApp.jsx'

describe('Página Home', () => {
  test('muestra las 3 categorías con su enlace a los entrenamientos', () => {
    renderApp('/')
    const seccion = screen.getByRole('region', { name: 'Elige tu categoría' })
    const tarjetas = within(seccion).getAllByRole('article')
    expect(tarjetas).toHaveLength(3)

    ;['Cardio', 'Fuerza', 'Flexibilidad'].forEach((categoria, i) => {
      const tarjeta = within(tarjetas[i])
      expect(tarjeta.getByRole('heading', { name: categoria })).toBeInTheDocument()
      expect(
        tarjeta.getByRole('link', { name: `Ver ${categoria.toLowerCase()}` }),
      ).toHaveAttribute('href', '/entrenamientos')
    })
  })

  test('muestra los datos destacados', () => {
    renderApp('/')
    const datos = within(screen.getByRole('region', { name: 'Datos destacados' })).getAllByRole(
      'listitem',
    )
    expect(datos).toHaveLength(3)
    expect(datos[0]).toHaveTextContent('6entrenamientos')
    expect(datos[1]).toHaveTextContent('3categorías')
    expect(datos[2]).toHaveTextContent('Ejercicios y calorías en cada uno')
  })

  test('el enlace de una categoría lleva a la lista', async () => {
    const usuario = renderApp('/')

    await usuario.click(screen.getByRole('link', { name: 'Ver fuerza' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument()
  })
})
