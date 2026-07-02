import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Biblioteca = () => {
  const navigate = useNavigate();
  const [miBiblioteca, setMiBiblioteca] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    cargarBiblioteca(token);
  }, [navigate]);

  const cargarBiblioteca = async (token) => {
    const res = await fetch("/api/juegos/biblioteca", {
      headers: { "x-auth-token": token },
    });
    const data = await res.json();
    setMiBiblioteca(data);
  };

  const actualizarEstado = async (juegoId, nuevoEstado) => {
    const token = localStorage.getItem("token");
    await fetch("/api/juegos/progreso", {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-auth-token": token },
      body: JSON.stringify({ juegoId, estado: nuevoEstado }),
    });
    cargarBiblioteca(token);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <header className="dashboard-header">
        <div>
          <h1>Mi Biblioteca </h1>
          <div style={{ marginTop: "10px", display: "flex", gap: "15px" }}>
            <Link to="/dashboard">Catálogo</Link>
            <Link to="/biblioteca" style={{ fontWeight: "bold" }}>
              Mi Biblioteca
            </Link>
          </div>
        </div>
        <button onClick={handleLogout} className="btn-danger">
          Cerrar Sesión
        </button>
      </header>

      {miBiblioteca.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "50px", color: "#9ca3af" }}>
          Tu biblioteca está vacía. Ve al Catálogo para agregar juegos.
        </p>
      ) : (
        <div className="grid-catalogo">
          {miBiblioteca.map((entrada) => (
            <div key={entrada._id} className="juego-card">
              {/* Ojo aquí: Los datos del juego vienen dentro del objeto "juego" gracias al populate de Mongoose */}
              {entrada.juego.portadaUrl && (
                <img
                  src={entrada.juego.portadaUrl}
                  alt={entrada.juego.titulo}
                  style={{
                    width: "100%",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "10px",
                  }}
                />
              )}
              <h3>{entrada.juego.titulo}</h3>
              <p>
                <strong>Género:</strong> {entrada.juego.genero}
              </p>
              <p>
                <strong>Plataforma:</strong> {entrada.juego.plataforma}
              </p>

              <div className="estado-control">
                <label>Progreso Personal</label>
                <select
                  value={entrada.estado}
                  onChange={(e) =>
                    actualizarEstado(entrada.juego._id, e.target.value)
                  }
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="Jugando">Jugando</option>
                  <option value="Completado">Completado</option>
                  <option value="Abandonado">Abandonado</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Biblioteca;
