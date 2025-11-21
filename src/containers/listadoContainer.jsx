import React, { useState, useEffect, useRef } from "react";
import { Toast } from "primereact/toast";
import Listado from "../components/Listado";
import { obtenerLecturas, descartarLectura } from "../services/lecturaService";

const ListadoContainer = () => {
  const [entradas, setEntradas] = useState([]);
  const toast = useRef(null);

  const cargarEntradas = () => {
    const entradasCargadas = obtenerLecturas();
    setEntradas(entradasCargadas);
  };

  const handleEliminar = (lectura) => {
    descartarLectura(lectura.medidor, lectura.fecha, lectura.hora);
    cargarEntradas();

    if (toast.current) {
      toast.current.show({
        severity: "info",
        summary: "Lectura descartada",
        life: 3000,
      });
    }
  };

  useEffect(() => {
    cargarEntradas();
  }, []);

  return (
    <div className="min-vh-100">
      <Toast ref={toast} />
      <div className="container">
        <div className="row mt-5">
          <div className="col">
            <h2 className="mb-3">Listado de Lecturas</h2>
            <Listado entradas={entradas} onEliminar={handleEliminar} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListadoContainer;