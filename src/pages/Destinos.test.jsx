import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { destinos } from '../mocks/data.js'
import { server } from '../mocks/server.js'
import { renderApp } from '../test/renderApp.jsx'

describe('Página Destinos', () => {
  test('muestra la carga y después todos los destinos', async () => {
    renderApp('/destinos')
    expect(screen.getByText('Cargando destinos…')).toBeInTheDocument()

    expect(await screen.findByText('6 destinos')).toBeInTheDocument()
    expect(screen.queryByText('Cargando destinos…')).not.toBeInTheDocument()
    destinos.forEach(({ nombre }) => {
      expect(screen.getByRole('heading', { name: nombre })).toBeInTheDocument()
    })
  })

  test('filtra por nombre sin importar tildes ni mayúsculas', async () => {
    const usuario = renderApp('/destinos')
    await screen.findByText('6 destinos')

    await usuario.type(screen.getByLabelText('Buscar por nombre o país'), 'RIO')

    expect(screen.getByText('1 de 6 destinos')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Río de Janeiro' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Cusco' })).not.toBeInTheDocument()
  })

  test('avisa si no hay resultados y permite ver todos', async () => {
    const usuario = renderApp('/destinos?q=Marte')
    expect(await screen.findByText('No encontramos destinos para “Marte”.')).toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: 'Ver todos los destinos' }))

    expect(screen.getByText('6 destinos')).toBeInTheDocument()
  })

  test('el enlace "Destinos" del menú limpia el filtro', async () => {
    const usuario = renderApp('/destinos?q=Cusco')
    const enlace = screen.getByRole('link', { name: 'Destinos' })
    const buscador = screen.getByLabelText('Buscar por nombre o país')
    await screen.findByText('1 de 6 destinos')

    // Filtro que viene en la URL
    await usuario.click(enlace)
    expect(buscador).toHaveValue('')
    expect(screen.getByText('6 destinos')).toBeInTheDocument()

    // Filtro escrito en la misma página
    await usuario.type(buscador, 'Roma')
    expect(screen.getByText('1 de 6 destinos')).toBeInTheDocument()
    await usuario.click(enlace)
    expect(buscador).toHaveValue('')
    expect(screen.getByText('6 destinos')).toBeInTheDocument()
  })

  test('si el servidor falla muestra el error y permite reintentar', async () => {
    // Solo falla la primera petición
    server.use(
      http.get('*/api/destinos', () => new HttpResponse(null, { status: 500 }), { once: true }),
    )
    const usuario = renderApp('/destinos')
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudieron cargar los destinos (error 500).',
    )

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(screen.getByText('Cargando destinos…')).toBeInTheDocument()
    expect(await screen.findByText('6 destinos')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('si no hay conexión muestra un mensaje claro', async () => {
    server.use(http.get('*/api/destinos', () => HttpResponse.error()))
    renderApp('/destinos')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No pudimos conectarnos con el servidor. Revisa tu conexión.',
    )
  })
})
