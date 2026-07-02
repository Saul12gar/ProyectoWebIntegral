import { useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Dashboard = () => {
  const navigate = useNavigate();
  const [juegos, setJuegos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    cargarCatalogo(token);
  }, [navigate]);

  const cargarCatalogo = async (token) => {
    setCargando(true);
    const res = await fetch('/api/juegos', { headers: { 'x-auth-token': token } });
    const data = await res.json();
    setJuegos(data);
    setCargando(false);
  };

  const agregarABiblioteca = async (juego) => {
    const token = localStorage.getItem('token');
    await fetch('/api/juegos/agregar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
      // Enviamos todos los datos del juego de RAWG para que MongoDB lo guarde
      body: JSON.stringify(juego) 
    });
    cargarCatalogo(token); 
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div>
      <header className="dashboard-header">
        <div>
          <h1>Catálogo RAWG </h1>
          <div style={{ marginTop: '10px', display: 'flex', gap: '15px' }}>
            <Link to="/dashboard" style={{ fontWeight: 'bold' }}>Catálogo Mundial</Link>
            <Link to="/biblioteca">Mi Biblioteca</Link>
          </div>
        </div>
        <button onClick={handleLogout} className="btn-danger">Cerrar Sesión</button>
      </header>

      {cargando ? (
        <p style={{ textAlign: 'center', marginTop: '50px' }}>Conectando con RAWG API...</p>
      ) : (
        <div className="grid-catalogo">
          {juegos.map(juego => (
            <div key={juego.rawgId} className="juego-card">
              {/* Mostramos la imagen de RAWG */}
              {juego.portadaUrl && (
                <img 
                  src={juego.portadaUrl} 
                  alt={juego.titulo} 
                  style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px', marginBottom: '10px' }} 
                />
              )}
              <h3>{juego.titulo}</h3>
              <p><strong>Género:</strong> {juego.genero || 'N/A'}</p>
              <p><strong>Plataforma:</strong> {juego.plataforma || 'N/A'}</p>
              
              <div className="estado-control">
                {juego.enBiblioteca ? (
                  <button disabled style={{ background: '#2d3748', cursor: 'not-allowed' }}>
                    ✔ En tu biblioteca
                  </button>
                ) : (
                  <button onClick={() => agregarABiblioteca(juego)}>
                    + Agregar a Biblioteca
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;