import { screen, within } from '@testing-library/react'
import { graphql, http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { renderApp } from '../test/renderApp.jsx'

// El destino 2 es Cusco: 3 vuelos y 3 hoteles, con uno agotado de cada tipo
describe('Datos del destino (REST)', () => {
  test('muestra la carga y después los datos del destino', async () => {
    renderApp('/destinos/2')
    expect(screen.getByText('Cargando destino…')).toBeInTheDocument()

    expect(await screen.findByRole('heading', { level: 1, name: 'Cusco' })).toBeInTheDocument()
    expect(screen.getByText('Tour a Machu Picchu')).toBeInTheDocument()
    expect(screen.queryByText('Cargando destino…')).not.toBeInTheDocument()
  })

  test('si el destino no existe lo avisa y no muestra opciones de viaje', async () => {
    renderApp('/destinos/99')

    expect(await screen.findByText('Destino no encontrado')).toBeInTheDocument()
    expect(screen.getByText('El destino que buscas no existe.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver todos los destinos' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Opciones de viaje' })).not.toBeInTheDocument()
  })

  test('si el servidor falla muestra el error y permite reintentar', async () => {
    // Solo falla la primera petición
    server.use(
      http.get('*/api/destinos/:id', () => new HttpResponse(null, { status: 500 }), { once: true }),
    )
    const usuario = renderApp('/destinos/2')
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo cargar el destino (error 500).',
    )

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(await screen.findByRole('heading', { level: 1, name: 'Cusco' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

describe('Vuelos y hoteles (GraphQL)', () => {
  test('muestra la carga, los vuelos y al cambiar de pestaña los hoteles', async () => {
    const usuario = renderApp('/destinos/2')
    expect(screen.getByText('Buscando vuelos y hoteles…')).toBeInTheDocument()

    expect(await screen.findByText('Mostrando 3 de 3 vuelos')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'LATAM' })).toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: 'Hoteles' }))

    expect(screen.getByText('Mostrando 3 de 3 hoteles')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Hoteles' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { name: 'Hostal Inti' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'LATAM' })).not.toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: 'Vuelos' }))

    expect(screen.getByText('Mostrando 3 de 3 vuelos')).toBeInTheDocument()
  })

  test('"Solo disponibles" oculta los vuelos y hoteles agotados', async () => {
    const usuario = renderApp('/destinos/2')
    await screen.findByText('Mostrando 3 de 3 vuelos')

    await usuario.click(screen.getByRole('checkbox', { name: 'Solo disponibles' }))

    expect(screen.getByText('Mostrando 2 de 3 vuelos')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Sky Airline' })).not.toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: 'Hoteles' }))

    expect(screen.getByText('Mostrando 2 de 3 hoteles')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Hostal Inti' })).not.toBeInTheDocument()
  })

  test('avisa si el destino no tiene vuelos', async () => {
    server.use(
      graphql.query('GetOpcionesViaje', () =>
        HttpResponse.json({ data: { vuelos: [], hoteles: [] } }),
      ),
    )
    renderApp('/destinos/2')

    expect(await screen.findByText('No hay vuelos para este destino.')).toBeInTheDocument()
  })

  test('reservar muestra un aviso, y si está agotado no se puede', async () => {
    const usuario = renderApp('/destinos/2')
    const boton = await screen.findByRole('button', { name: 'Reservar vuelo de LATAM' })
    const tarjeta = within(boton.closest('article'))
    expect(tarjeta.getByRole('status')).toBeEmptyDOMElement()

    await usuario.click(boton)

    expect(tarjeta.getByRole('status')).toHaveTextContent(
      'La reserva en línea estará disponible pronto.',
    )
    expect(screen.getByRole('button', { name: 'Reservar vuelo de Sky Airline' })).toBeDisabled()
  })

  test('si GraphQL falla muestra el error y permite reintentar', async () => {
    // Solo falla la primera consulta
    server.use(
      graphql.query(
        'GetOpcionesViaje',
        () => HttpResponse.json({ errors: [{ message: 'Error de prueba' }] }),
        { once: true },
      ),
    )
    const usuario = renderApp('/destinos/2')
    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('No pudimos cargar los vuelos y hoteles')
    expect(alerta).toHaveTextContent('Error de prueba')

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(await screen.findByText('Mostrando 3 de 3 vuelos')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
