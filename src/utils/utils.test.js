import { estadoDisponibilidad } from './estadoDisponibilidad.js'
import { formatearFecha, formatearFechaHora } from './formatearFecha.js'
import { formatearPrecio } from './formatearPrecio.js'

describe('estadoDisponibilidad', () => {
  test.each([
    [false, 10, 'agotado'],
    [true, 0, 'agotado'],
    [true, 4, 'pocas'],
    [true, 5, 'disponible'],
  ])('disponible: %s y cantidad: %i devuelve "%s"', (disponible, cantidad, esperado) => {
    expect(estadoDisponibilidad(disponible, cantidad)).toBe(esperado)
  })
})

describe('formatearFecha', () => {
  test('mantiene el día de la fecha del hotel', () => {
    expect(formatearFecha('2026-12-01')).toMatch(/^0?1\D+dic\D+2026$/)
  })
})

describe('formatearFechaHora', () => {
  test('pasa la hora de otro país a hora de Chile', () => {
    // 16:45 en Cancún (-05:00) son las 18:45 en Chile
    const texto = formatearFechaHora('2026-12-10T16:45:00-05:00')
    expect(texto).toContain('10-12-2026')
    expect(texto).toMatch(/(18|0?6):45/)
  })
})

describe('formatearPrecio', () => {
  test('muestra pesos chilenos con puntos y sin decimales', () => {
    expect(formatearPrecio(1290000)).toBe('$1.290.000')
  })
})
