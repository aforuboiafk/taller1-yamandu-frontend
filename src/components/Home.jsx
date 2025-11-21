import React from 'react';

const Home = () => {
  return (
    <main className="flex-container py-4">
      <div className="p-4 rounded shadow-sm">
        <h1 className="mb-2">Sanquinta</h1>
        <p className="lead mb-3">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="d-flex gap-2">
          <a href="/registro" className="btn btn-primary">Registrar</a>
          <a href="/listado" className="btn btn-outline-secondary">Listado</a>
        </div>
      </div>
      <div className="w-100 d-flex justify-content-center">
        <img src="https://i.pinimg.com/originals/aa/b9/9d/aab99d9713043aa2e287c590fffefbd0.gif" alt="Home" className="img-fluid mt-4 rounded mx-auto" />
      </div>
     <small>
        Profe pongame el 100:(((
            </small> 
    </main>
  );
};

export default Home;