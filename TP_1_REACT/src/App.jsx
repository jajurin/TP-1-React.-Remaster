import { useState } from "react";

function App() {
  const [citas] = useState([
    {
      mascota: "adri",
      dueño: "Alan laizerovich",
      fecha: "2026-03-29",
      hora: "18:00",
      sintomas: "No toma agua"
    }
  ]);

  return (
  <div>
    <Titulo />
    <Formulario />
    <Listado citas={citas} />
  </div>
);
}




function Titulo() {
  return <h1>Administrador de citas</h1>;
}

function Formulario() {
  return (
    <div className="formulario">
      <h2>Crear Cita</h2>

      <form>
        <input placeholder="Mascota..."/>
        <input placeholder="Nombre del dueño..."/>
        <input type="date"/>
        <input type="time"/>
        <textarea placeholder="Síntomas"></textarea>

        <button type="submit">Agregar</button>
      </form>
    </div>
  );
}


function Listado({ citas }) {
  return (
    <div className="listado">
      <h2>citas</h2>

      {citas.map((cita, i) => (
        <Cita numero={i} cita={cita} />
      ))}
    </div>
  );
}

function Cita({ cita }) {
  return (
    <div className="cita">
      <p>Mascota:{cita.mascota}</p>
      <p>Dueño:{cita.dueño}</p>
      <p>Fecha: {cita.fecha}</p>
      <p>Síntomas: {cita.sintomas}</p>

      <button className="eliminar">Eliminar</button>
    </div>
  );
}

export default App;