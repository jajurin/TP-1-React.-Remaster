import Cita from "./Citas";

function Listado({ citas }) {
  return (
    <div>
      {citas.map((cita, index) => (
        <Cita 
          key={index}
          mascota={cita.mascota}
          dueno={cita.dueno}
        />
      ))}
    </div>
  );
}

export default Listado;