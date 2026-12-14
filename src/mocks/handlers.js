import { http, graphql, HttpResponse, delay } from 'msw'
import { urlGraphql } from '../api/apolloClient.js'
import {
  destinos,
  vuelosPorDestino,
  hotelesPorDestino,
  entrenamientos,
  detallesPorEntrenamiento,
} from './data.js'

// GraphQL solo en la misma dirección que usa Apollo
const api = graphql.link(urlGraphql)

// Respuestas del backend simulado (REST y GraphQL)
// Todas esperan 700 ms para que se note el estado de carga
export const handlers = [
  // REST: lista de destinos
  http.get('*/api/destinos', async () => {
    await delay(700)
    return HttpResponse.json(destinos)
  }),

  // REST: detalle de un destino, o 404 si no existe
  http.get('*/api/destinos/:id', async ({ params }) => {
    await delay(700)
    const destino = destinos.find((d) => d.id === params.id)
    if (!destino) {
      return HttpResponse.json({ mensaje: 'Destino no encontrado' }, { status: 404 })
    }
    return HttpResponse.json(destino)
  }),

  // GraphQL: vuelos y hoteles de un destino
  api.query('GetOpcionesViaje', async ({ variables }) => {
    await delay(700)
    const { destinoId } = variables
    if (!destinos.some((d) => d.id === destinoId)) {
      return HttpResponse.json({ errors: [{ message: 'Destino no encontrado' }] })
    }
    // __typename lo pide Apollo para guardar cada objeto en su caché
    return HttpResponse.json({
      data: {
        vuelos: vuelosPorDestino[destinoId].map((v) => ({ __typename: 'Vuelo', ...v })),
        hoteles: hotelesPorDestino[destinoId].map((h) => ({ __typename: 'Hotel', ...h })),
      },
    })
  }),

  // REST: lista de entrenamientos
  http.get('*/api/entrenamientos', async () => {
    await delay(700)
    return HttpResponse.json(entrenamientos)
  }),

  // REST: un entrenamiento, o 404 si no existe
  http.get('*/api/entrenamientos/:id', async ({ params }) => {
    await delay(700)
    const entrenamiento = entrenamientos.find((e) => e.id === params.id)
    if (!entrenamiento) {
      return HttpResponse.json({ mensaje: 'Entrenamiento no encontrado' }, { status: 404 })
    }
    return HttpResponse.json(entrenamiento)
  }),

  // GraphQL: ejercicios y calorías de un entrenamiento
  api.query('GetDetalleEntrenamiento', async ({ variables }) => {
    await delay(700)
    const { id } = variables
    const detalle = detallesPorEntrenamiento[id]
    if (!detalle) {
      // El código NOT_FOUND le dice a la app que no existe
      return HttpResponse.json({
        errors: [{ message: 'Entrenamiento no encontrado', extensions: { code: 'NOT_FOUND' } }],
      })
    }
    return HttpResponse.json({
      data: {
        detalleEntrenamiento: {
          __typename: 'DetalleEntrenamiento',
          id,
          caloriasQuemadas: detalle.caloriasQuemadas,
          ejercicios: detalle.ejercicios.map((e) => ({ __typename: 'Ejercicio', ...e })),
        },
      },
    })
  }),
]
