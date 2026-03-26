import { useState } from "react";

function Formulario({ agregarCita }) {
  const [mascota, setMascota] = useState("");
  const [dueno, setDueno] = useState("");

  function enviar(e) {
    e.preventDefault();
agregarCita({
  mascota: mascota,
  dueno: dueno 
});

    setMascota("");
    setDueno("");
  }

  return (
    <form onSubmit={enviar}>
      <input
        placeholder="Mascota"
        value={mascota}
        onChange={(e) => setMascota(e.target.value)}
      />

      <input
        placeholder="Dueño"
        value={dueno}
        onChange={(e) => setDueno(e.target.value)}
      />

      <button>Agregar</button>
    </form>
  );
}

export default Formulario;