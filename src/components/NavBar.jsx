import React from "react";
import { Menubar } from 'primereact/menubar';
const items = [
    {
        label: 'Inicio',
        url: '/'
    },
    {
        label: 'Registro',
        url: '/registro'
    },
    {
        label: 'Listado',
        url: '/listado'
    }
];


const NavBar = () => {
    return (
        <div>
            <Menubar model={items} />
        </div>
    );
}
export default NavBar;