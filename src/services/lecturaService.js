const localKey = 'lecturas';

const registrarLectura = (lectura) => {
    let lista = [];
    const datos = localStorage.getItem(localKey);
    if (datos) {
        lista = JSON.parse(datos);
    }
    lista.push(lectura);
    localStorage.setItem(localKey, JSON.stringify(lista));
}

const obtenerLecturas = () => {
    const datos = localStorage.getItem(localKey);
    if (datos) {
        return JSON.parse(datos);
    }
    return [];
}

const descartarLectura = (  medidor, fecha, hora) => {
    const datos = localStorage.getItem(localKey);
    if (datos) {
        let lista = JSON.parse(datos);
        lista = lista.filter(lectura => !(lectura.medidor === medidor && lectura.fecha === fecha && lectura.hora === hora));
        localStorage.setItem(localKey, JSON.stringify(lista));
    }
}

const obtenerLecturasPorTipo = (tipo) => {
    const datos = localStorage.getItem(localKey);
    if (datos) {
        let lista = JSON.parse(datos);
        return lista.filter(lectura => lectura.tipo === tipo);
    }
    return [];
}

export {
    registrarLectura,
    obtenerLecturas,
    descartarLectura,
    obtenerLecturasPorTipo
}