import React, { useState, useRef } from "react";
import { Button } from "primereact/button";
import { Calendar } from "primereact/calendar";
import { Dropdown } from "primereact/dropdown";
import { Editor } from "primereact/editor";
import { InputNumber } from "primereact/inputnumber";
import { RadioButton } from "primereact/radiobutton";
import { Messages } from "primereact/messages";

const RegistroForm = ({ onAgregarEntrada }) => {
  const [fecha, setFecha] = useState(null); // Date object
  const [fechaTexto, setFechaTexto] = useState(""); // formatted dd-MM-yyyy HH:mm
  const [medidor, setMedidor] = useState(null);
  const [direccion, setDireccion] = useState("");
  const [valor, setValor] = useState(null);
  const [tipoMedida, setTipoMedida] = useState(null);

  const msgs = useRef(null);

  const medidores = ["01","02","03","04","05","06","07","08","09","10"];

  const tipos = [
    { label: "Kilowatts", value: "Kilowatts" },
    { label: "Watts", value: "Watts" },
    { label: "Temperatura", value: "Temperatura" },
  ];

  const formatFecha = (d) => {
    if (!d) return "";
    const dd = String(d.getDate()).padStart(2, "0");
    const MM = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const HH = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${dd}-${MM}-${yyyy} ${HH}:${mm}`;
  };

  const validarFormulario = () => {
    const errores = [];

    const regexFecha = /^\d{2}-\d{2}-\d{4} \d{2}:\d{2}$/;

    if (!fecha || !fechaTexto || !regexFecha.test(fechaTexto)) {
      errores.push({
        severity: "error",
        summary: "Fecha inválida",
        detail: "La fecha debe estar completa con formato dd-MM-yyyy HH:mm",
        sticky: true,
      });
    }

    if (!medidor) {
      errores.push({
        severity: "error",
        summary: "Medidor requerido",
        detail: "Seleccione un medidor (01 - 10)",
        sticky: true,
      });
    }

    // direccion: Editor returns HTML string; trim tags to check content
    const direccionTexto = direccion ? direccion.replace(/<[^>]*>/g, "").trim() : "";
    if (!direccionTexto) {
      errores.push({
        severity: "error",
        summary: "Dirección requerida",
        detail: "Ingrese la dirección",
        sticky: true,
      });
    }

    if (!valor || valor <= 0 || valor > 500 || !Number.isInteger(valor)) {
      errores.push({
        severity: "error",
        summary: "Valor inválido",
        detail: "El valor debe ser un entero entre 1 y 500",
        sticky: true,
      });
    }

    if (!tipoMedida) {
      errores.push({
        severity: "error",
        summary: "Tipo de medida requerido",
        detail: "Seleccione Kilowatts, Watts o Temperatura",
        sticky: true,
      });
    }

    return errores;
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (msgs.current) msgs.current.clear();

    const errores = validarFormulario();
    if (errores.length > 0) {
      if (msgs.current) msgs.current.show(errores);
      return;
    }

    const nuevaEntrada = {
      fecha: fechaTexto,
      medidor,
      direccion, // HTML from Editor
      valor,
      tipoMedida,
    };

    if (onAgregarEntrada) onAgregarEntrada(nuevaEntrada);

    // limpiar
    setFecha(null);
    setFechaTexto("");
    setMedidor(null);
    setDireccion("");
    setValor(null);
    setTipoMedida(null);

    if (msgs.current) {
      msgs.current.show([
        { severity: "success", summary: "Registro agregado", detail: "La entrada fue creada", sticky: false },
      ]);
    }
  };

  return (
    <form onSubmit={manejarEnvio} className="p-fluid p-3 rounded bg-light shadow-sm text-dark">
      <Messages ref={msgs} />

      <div className="form-group mb-3">
        <label htmlFor="fecha">Fecha y Hora (dd-MM-yyyy HH:mm) *</label>
        <Calendar
          id="fecha"
          value={fecha}
          onChange={(e) => {
            setFecha(e.value);
            setFechaTexto(formatFecha(e.value));
          }}
          showTime
          hourFormat="24"
          showIcon
          placeholder="Seleccione fecha y hora"
        />
        <small className="text-muted d-block mt-1">Formato validado: dd-MM-yyyy HH:mm</small>
      </div>

      <div className="form-group mb-3">
        <label htmlFor="medidor">Medidor *</label>
        <Dropdown
          id="medidor"
          value={medidor}
          options={medidores}
          onChange={(e) => setMedidor(e.value)}
          placeholder="Seleccione medidor"
        />
      </div>

      <div className="form-group mb-3">
        <label>Dirección *</label>
        <Editor
          style={{ height: "120px" }}
          value={direccion}
          onTextChange={(e) => setDireccion(e.htmlValue)}
          placeholder="Ingrese la dirección"
        />
      </div>

      <div className="form-group mb-3">
        <label htmlFor="valor">Valor *</label>
        <InputNumber
          id="valor"
          value={valor}
          onValueChange={(e) => setValor(e.value)}
          mode="decimal"
          showButtons
          useGrouping={false}
          placeholder="Ingrese valor"
        />
        <small className="text-muted d-block mt-1">Entero entre 1 y 500</small>
      </div>

      <div className="form-group mb-3">
        <label>Tipo de Medida *</label>
        <div className="d-flex gap-3">
          {tipos.map((t) => (
            <div key={t.value} className="d-flex align-items-center">
              <RadioButton
                inputId={`tipo-${t.value}`}
                name="tipoMedida"
                value={t.value}
                onChange={(e) => setTipoMedida(e.value)}
                checked={tipoMedida === t.value}
              />
              <label htmlFor={`tipo-${t.value}`} className="ms-2 mb-0">{t.label}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="d-flex gap-2">
        <Button type="submit" label="Registrar" icon="pi pi-save" />
        <Button type="button" label="Limpiar" className="p-button-secondary" onClick={() => {
          if (msgs.current) msgs.current.clear();
          setFecha(null); setFechaTexto(""); setMedidor(null); setDireccion(""); setValor(null); setTipoMedida(null);
        }} />
      </div>
    </form>
  );
};

export default RegistroForm;