import { screen } from '@testing-library/react'
import { renderApp } from './test/renderApp.jsx'

describe('Rutas de la app', () => {
  test('el menú lleva de Inicio a Destinos', async () => {
    const usuario = renderApp('/')
    expect(screen.getByRole('heading', { level: 1, name: /haz que pase: viaja/ })).toBeInTheDocument()

    await usuario.click(screen.getByRole('link', { name: 'Destinos' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Destinos' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Destinos' })).toHaveAttribute('aria-current', 'page')
  })

  test('una ruta que no existe muestra NotFound y permite volver al inicio', async () => {
    const usuario = renderApp('/no-existe')
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()

    await usuario.click(screen.getByRole('link', { name: 'Volver al inicio' }))

    expect(screen.getByRole('heading', { level: 1, name: /haz que pase: viaja/ })).toBeInTheDocument()
  })
})

describe('Flujo de búsqueda', () => {
  test('busca desde Home y entra al detalle del destino', async () => {
    const usuario = renderApp('/')

    await usuario.type(screen.getByLabelText('Destino'), 'Perú')
    await usuario.click(screen.getByRole('button', { name: 'Buscar' }))

    // Destinos recibe el texto y ya muestra la lista filtrada
    expect(await screen.findByText('1 de 6 destinos')).toBeInTheDocument()
    expect(screen.getByLabelText('Buscar por nombre o país')).toHaveValue('Perú')

    await usuario.click(screen.getByRole('link', { name: 'Ver vuelos y hoteles de Cusco' }))

    expect(await screen.findByRole('heading', { level: 1, name: 'Cusco' })).toBeInTheDocument()
  })

  test('si se busca sin texto muestra todos los destinos', async () => {
    const usuario = renderApp('/')

    await usuario.click(screen.getByRole('button', { name: 'Buscar' }))

    expect(await screen.findByText('6 destinos')).toBeInTheDocument()
  })
})
