import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "";
const Biblioteca = () => {
  const navigate = useNavigate();
  const [miBiblioteca, setMiBiblioteca] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    cargarBiblioteca(token);
  }, [navigate]);

  const cargarBiblioteca = async (token) => {
    const res = await fetch(`${API_URL}/api/juegos/biblioteca`, {
      headers: { "x-auth-token": token },
    });
    const data = await res.json();
    setMiBiblioteca(data);
  };

  const actualizarEstado = async (juegoId, nuevoEstado) => {
    const token = localStorage.getItem("token");
    await fetch(`${API_URL}/api/juegos/progreso`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-auth-token": token },
      body: JSON.stringify({ juegoId, estado: nuevoEstado }),
    });
    cargarBiblioteca(token);
  };

  const actualizarHoras = async (juegoId, estadoActual, horas) => {
    const token = localStorage.getItem("token");
    await fetch(`${API_URL}/api/juegos/progreso`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-auth-token": token },
      body: JSON.stringify({
        juegoId,
        estado: estadoActual,
        horasCompletado: Number(horas),
      }),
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
            <Link to="/estadisticas">Estadísticas</Link>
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
              {entrada.juego.portadaUrl && (
                <img
                  src={entrada.juego.portadaUrl}
                  alt={entrada.juego.titulo}
                  style={{
                    width: "100%",
                    height: "140px",
                    objectFit: "contain",
                    backgroundColor: "rgba(0, 0, 0, 0.2)", // Fondo oscuro por si la imagen es delgada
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
                {entrada.estado === "Completado" && (
                  <div
                    style={{
                      marginTop: "15px",
                      paddingTop: "10px",
                      borderTop: "1px solid #2d3748",
                    }}
                  >
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                        marginBottom: "5px",
                      }}
                    >
                      HORAS INVERTIDAS:
                    </label>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <input
                        type="number"
                        min="0"
                        defaultValue={entrada.horasCompletado}
                        id={`horas-${entrada.juego._id}`}
                        style={{
                          width: "80px",
                          padding: "8px",
                          background: "#0f1015",
                        }}
                      />
                      <button
                        onClick={() =>
                          actualizarHoras(
                            entrada.juego._id,
                            entrada.estado,
                            document.getElementById(
                              `horas-${entrada.juego._id}`,
                            ).value,
                          )
                        }
                        style={{
                          padding: "8px 12px",
                          background: "#6366f1",
                          width: "auto",
                        }}
                      >
                        Guardar
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <Link
                to={`/foro/${entrada.juego.apiId}/${encodeURIComponent(entrada.juego.titulo)}`}
                style={{
                  display: "block",
                  textAlign: "center",
                  background: "#2d3748",
                  color: "white",
                  padding: "8px",
                  borderRadius: "4px",
                  marginTop: "10px",
                }}
              >
                Ver Foro de Discusión
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Biblioteca;
