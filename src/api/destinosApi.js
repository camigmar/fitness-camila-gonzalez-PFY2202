import { crearError, pedir } from './peticiones.js'

// Peticiones REST de destinos; MSW responde en estas direcciones
const urlDestinos = `${import.meta.env.BASE_URL}api/destinos`

// Lista de todos los destinos
export async function obtenerDestinos(signal) {
  const res = await pedir(urlDestinos, signal)
  if (!res.ok) {
    throw crearError(`No se pudieron cargar los destinos (error ${res.status}).`, res.status)
  }
  return res.json()
}

// Un destino por su id
export async function obtenerDestino(id, signal) {
  const res = await pedir(`${urlDestinos}/${encodeURIComponent(id)}`, signal)
  if (res.status === 404) {
    throw crearError('El destino que buscas no existe.', 404)
  }
  if (!res.ok) {
    throw crearError(`No se pudo cargar el destino (error ${res.status}).`, res.status)
  }
  return res.json()
}
