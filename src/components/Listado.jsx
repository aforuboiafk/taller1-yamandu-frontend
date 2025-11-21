import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";

const Listado = ({ entradas, onEliminar }) => {
  const [tipoSeleccionado, setTipoSeleccionado] = useState(null);

  const filtrarEntradas = () => {
    if (!tipoSeleccionado) {
      return entradas;
    }
    return entradas.filter((e) => e.tipoMedida === tipoSeleccionado);
  };

  const getUnidad = (tipo) => {
    switch (tipo) {
      case "Kilowatts":
        return "kW";
      case "Watts":
        return "W";
      case "Temperatura":
        return "°C";
      default:
        return "";
    }
  };

  // Obtener tipos únicos para el dropdown
  const obtenerTipos = () => {
    const tiposUnicos = [...new Set(entradas.map((e) => e.tipoMedida))];
    return tiposUnicos.map((t) => ({ label: t, value: t }));
  };

  const formatearFecha = (fechaCompleta) => {
    if (!fechaCompleta) return { fecha: "", hora: "" };
    const partes = fechaCompleta.split(" ");
    return {
      fecha: partes[0] || "",
      hora: partes[1] || "",
    };
  };

  const fechaTemplate = (rowData) => {
    const { fecha } = formatearFecha(rowData.fecha);
    return <span>{fecha}</span>;
  };

  const horaTemplate = (rowData) => {
    const { hora } = formatearFecha(rowData.fecha);
    return <span>{hora}</span>;
  };

  const valorTemplate = (rowData) => {
    const unidad = getUnidad(rowData.tipoMedida);
    return (
      <span>
        {rowData.valor} {unidad}
      </span>
    );
  };

  const accionesTemplate = (rowData) => {
    return (
      <Button
        label="Descartar Lectura"
        icon="pi pi-trash"
        className="p-button-danger p-button-sm"
        onClick={() => onEliminar(rowData)}
      />
    );
  };

  return (
    <div>
      <div className="mb-3">
        <label htmlFor="filtroTipo" className="block mb-2">
          Filtrar por Tipo de Medida
        </label>
        <Dropdown
          id="filtroTipo"
          value={tipoSeleccionado}
          options={obtenerTipos()}
          onChange={(e) => setTipoSeleccionado(e.value)}
          placeholder="Todos los tipos"
          showClear
        />
      </div>

      <div className="bg-light">
        <DataTable
          value={filtrarEntradas()}
          tableStyle={{ minWidth: "50rem" }}
          paginator
          rows={10}
          emptyMessage="No hay lecturas registradas"
          sortField="fecha"
          sortOrder={-1}
        >
          <Column
            field="fecha"
            header="Fecha"
            sortable
            body={fechaTemplate}
          ></Column>
          <Column
            field="fecha"
            header="Hora"
            body={horaTemplate}
          ></Column>
          <Column field="medidor" header="Medidor" sortable></Column>
          <Column
            field="valor"
            header="Valor"
            body={valorTemplate}
            sortable
          ></Column>
          <Column
            header="Acciones"
            body={accionesTemplate}
            style={{ width: "200px" }}
          ></Column>
        </DataTable>
      </div>
    </div>
  );
};

export default Listado;