import Antetitulo from '../components/Antetitulo.jsx'
import Boton from '../components/Boton.jsx'
import Contenedor from '../components/Contenedor.jsx'

// Página de inicio: título, una frase y el botón a los entrenamientos
function Home() {
  return (
    <section
      aria-labelledby="titulo-inicio"
      className="rounded-b-[var(--radio-grande)] bg-[var(--superficie)] pb-14 sm:pb-20"
    >
      <Contenedor className="pt-2 md:pt-8">
        <Antetitulo>Es hora de moverse</Antetitulo>
        <h1 id="titulo-inicio" className="mt-3 text-[2.4rem] sm:text-[3.4rem]">
          Entrena <span className="text-[var(--acento)]">a tu ritmo</span>
        </h1>
        <p className="mt-4 max-w-lg text-[var(--texto-suave)] sm:text-lg">
          Elige un entrenamiento de cardio, fuerza o flexibilidad y revisa sus ejercicios.
        </p>
        <Boton to="/entrenamientos" className="mt-8">
          Ver entrenamientos
        </Boton>
      </Contenedor>
    </section>
  )
}

export default Home
