import React, { useState, useEffect, useRef } from 'react';
import { Toast } from 'primereact/toast';
import RegistroForm from '../components/registroForm';
import { obtenerLecturas, registrarLectura } from '../services/lecturaService';

const RegistroContainer = () => {
    const [entradas, setEntradas] = useState([]);
    const toast = useRef(null);
    
    
    const cargarEntradas = () => {
        const entradasCargadas = obtenerLecturas();
        setEntradas(entradasCargadas);
    };
    
    // Cargar entradas al montar el componente
    useEffect(() => {
        cargarEntradas();
    }, []);

    const agregarEntrada = (nuevaEntrada) => {
        // Validar duplicado: mismo medidor y misma fecha
        if(entradas.find((e) => 
            e.medidor === nuevaEntrada.medidor && e.fecha === nuevaEntrada.fecha)){
            toast.current.show({ 
                severity: "error", 
                summary: "Entrada duplicada", 
                detail: "Ya existe una lectura para ese medidor en esa fecha",
                sticky: true 
            });
            return;
        }

        registrarLectura(nuevaEntrada);
        cargarEntradas();
        toast.current.show({ 
            severity: "success", 
            summary: "Entrada agregada",
            detail: "Lectura registrada correctamente",
            sticky: true 
        });
    };

    return (
        <div className=" min-vh-100">
            <Toast ref={toast} />
            <div className='container'>
                <div className="row mt-5">
                    <div className="col">
                        <RegistroForm onAgregarEntrada={agregarEntrada} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegistroContainer;