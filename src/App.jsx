import { useState } from "react";
import preguntas from "./preguntas";

function App() {
  const [pantalla, setPantalla] = useState("inicio");
  const [indicePregunta, setIndicePregunta] = useState(0);
  const [mensaje, setMensaje] = useState("");
  const [mostrarExplicacion, setMostrarExplicacion] = useState(false);
  const [aciertos, setAciertos] = useState(0);

  const pregunta = preguntas[indicePregunta];

  function comprobarRespuesta(index) {
    if (index === pregunta.correcta) {
      setMensaje("✅ Correcto");
      setAciertos(aciertos + 1);
    } else {
      setMensaje("❌ Incorrecto");
    }

    setMostrarExplicacion(true);
  }

  function siguientePregunta() {
    setMensaje("");
    setMostrarExplicacion(false);

    if (indicePregunta < preguntas.length - 1) {
      setIndicePregunta(indicePregunta + 1);
    } else {
      setPantalla("resultado");
    }
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "50px auto",
        fontFamily: "Arial",
        textAlign: "center",
      }}
    >
      {pantalla === "inicio" && (
        <>
          <h1>📚 OpoSocial</h1>
          <h2>Trabajo Social · Ayuntamiento de Madrid</h2>

          <button
            style={boton}
            onClick={() => setPantalla("estudiar")}
          >
            📖 Estudiar
          </button>

          <button style={boton}>📝 Simulacro</button>
          <button style={boton}>⭐ Repasar errores</button>
          <button style={boton}>📊 Estadísticas</button>
        </>
      )}

      {pantalla === "estudiar" && (
        <>
          <h3>
            Pregunta {indicePregunta + 1} de {preguntas.length}
          </h3>

          <h2>{pregunta.tema}</h2>

          <p>
            <strong>{pregunta.pregunta}</strong>
          </p>

          {!mostrarExplicacion &&
            pregunta.respuestas.map((respuesta, index) => (
              <button
                key={index}
                style={boton}
                onClick={() => comprobarRespuesta(index)}
              >
                {respuesta}
              </button>
            ))}

          {mostrarExplicacion && (
            <>
              <h3>{mensaje}</h3>

              <p>
                <strong>{pregunta.articulo}</strong>
              </p>

              <p>{pregunta.explicacion}</p>

              <button
                style={boton}
                onClick={siguientePregunta}
              >
                ➡ Siguiente pregunta
              </button>
            </>
          )}

          <button
            style={boton}
            onClick={() => setPantalla("inicio")}
          >
            ⬅ Volver al menú
          </button>
        </>
      )}

      {pantalla === "resultado" && (
        <>
          <h1>🎉 Simulacro terminado</h1>

          <h2>
            Has acertado {aciertos} de {preguntas.length}
          </h2>

          <button
            style={boton}
            onClick={() => {
              setPantalla("inicio");
              setIndicePregunta(0);
              setAciertos(0);
            }}
          >
            🔄 Volver a empezar
          </button>
        </>
      )}
    </div>
  );
}

const boton = {
  display: "block",
  width: "100%",
  padding: "15px",
  margin: "15px 0",
  fontSize: "18px",
  cursor: "pointer"
};

export default App;