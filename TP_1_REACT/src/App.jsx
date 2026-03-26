import { useState } from "react";
import Listado from "./Componentes/Listado";
import Formulario from "./Componentes/Formulario";

function App() {
  const [citas, setCitas] = useState([]); //agregar algo que guarde los datos dinamicos???, citas es array y los gauarda y tipo setcitas es la funcion que los modoifica, y el use state empieza vacio tipo sigma

function agregarCita(cita) {
  setCitas([...citas, cita]); //agrega todos los elemtnos y crea el objeto
}

//aqu tipo hacemos la funcion
  return (
    <div>
      <Formulario agregarCita={agregarCita} />
      <Listado citas={citas} />
    </div>
  );
}

export default App;

//okey a lo mejor era hacer todas las funciones dentro app, pero asi queda mas organizado. osea no dentro de app pero del archivo app.jsx