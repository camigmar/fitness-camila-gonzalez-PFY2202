import Antetitulo from '../components/Antetitulo.jsx'
import Boton from '../components/Boton.jsx'
import Contenedor from '../components/Contenedor.jsx'
import Tarjeta from '../components/Tarjeta.jsx'

// Categorías del inicio (datos fijos, no vienen de la API)
const categorias = [
  { emoji: '🏃', titulo: 'Cardio', texto: 'Mejora tu resistencia y tu corazón.' },
  { emoji: '🏋️', titulo: 'Fuerza', texto: 'Gana músculo con ejercicios guiados.' },
  { emoji: '🧘', titulo: 'Flexibilidad', texto: 'Estira, relájate y muévete mejor.' },
]

// Datos destacados (también fijos). El emoji es decorativo y no se lee
const datos = [
  { valor: '6', texto: 'entrenamientos' },
  { valor: '3', texto: 'categorías' },
  { valor: '🔥', texto: 'Ejercicios y calorías en cada uno', decorativo: true },
]

// Página de inicio: título arriba, categorías y datos destacados
function Home() {
  return (
    <>
      <section
        aria-labelledby="titulo-inicio"
        className="rounded-b-[var(--radio-grande)] bg-[var(--superficie)] pb-10 sm:pb-12"
      >
        <Contenedor className="flex flex-col gap-6 pt-4 md:flex-row md:items-end md:justify-between md:pt-8">
          <div>
            <Antetitulo>Es hora de moverse</Antetitulo>
            <h1 id="titulo-inicio" className="mt-3 text-[2.4rem] sm:text-[3.2rem]">
              Entrena <span className="text-[var(--acento)]">a tu ritmo</span>
            </h1>
            <p className="mt-3 max-w-lg text-[var(--texto-suave)] sm:text-lg">
              Elige un entrenamiento de cardio, fuerza o flexibilidad y revisa sus ejercicios.
            </p>
          </div>
          <Boton to="/entrenamientos" className="self-start md:self-auto">
            Ver entrenamientos
          </Boton>
        </Contenedor>
      </section>

      <Contenedor className="pt-10 sm:pt-12">
        <section aria-labelledby="titulo-categorias">
          <h2 id="titulo-categorias" className="text-[1.8rem] sm:text-[2.2rem]">
            Elige tu categoría
          </h2>
          {/* Grilla: 1 columna en móvil y 3 en escritorio */}
          <ul className="m-0 mt-6 grid list-none gap-6 p-0 md:grid-cols-3">
            {categorias.map((categoria) => (
              <li key={categoria.titulo}>
                <Tarjeta como="article" className="flex h-full flex-col p-6">
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--acento-tenue)] text-3xl"
                  >
                    {categoria.emoji}
                  </span>
                  <h3 className="mt-4 text-xl">{categoria.titulo}</h3>
                  <p className="mt-1 text-[var(--texto-suave)]">{categoria.texto}</p>
                  {/* mt-auto deja el botón abajo para que las tarjetas queden parejas */}
                  <div className="mt-auto pt-5">
                    <Boton to="/entrenamientos" variante="contorno" tamano="chico">
                      Ver {categoria.titulo.toLowerCase()}
                    </Boton>
                  </div>
                </Tarjeta>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="titulo-datos" className="mt-10 sm:mt-12">
          <h2 id="titulo-datos" className="sr-only">
            Datos destacados
          </h2>
          <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
            {datos.map((dato) => (
              <li
                key={dato.texto}
                className="flex items-center gap-4 rounded-[var(--radio)] border border-solid border-[var(--borde)] bg-[var(--superficie)] px-6 py-5"
              >
                <span
                  aria-hidden={dato.decorativo}
                  className="text-3xl font-semibold text-[var(--acento)]"
                >
                  {dato.valor}
                </span>
                <span className="text-[var(--texto-suave)]">{dato.texto}</span>
              </li>
            ))}
          </ul>
        </section>
      </Contenedor>
    </>
  )
}

export default Home
