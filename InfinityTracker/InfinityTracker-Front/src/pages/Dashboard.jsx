import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "";

const Dashboard = () => {
  const navigate = useNavigate();
  const [juegos, setJuegos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  // 1. Actualiza el useEffect para indicar que ES la carga inicial
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    cargarCatalogo(token, true); // Pasamos "true" aquí
  }, [navigate]);

  // 2. Modifica cargarCatalogo para que reciba ese booleano
  const cargarCatalogo = async (token, isInitialLoad = false) => {
    if (isInitialLoad) setCargando(true); // Solo carga si es la primera vez
    try {
      const res = await fetch(`${API_URL}/api/juegos`, {
        headers: { "x-auth-token": token },
      });
      const data = await res.json();
      setJuegos(data);
    } catch (error) {
      console.error(error);
    } finally {
      if (isInitialLoad) setCargando(false);
    }
  };

  // 3. Al agregar a la biblioteca, no pasamos nada (o pasamos false)
  const agregarABiblioteca = async (juego) => {
    const token = localStorage.getItem("token");
    await fetch(`${API_URL}/api/juegos/agregar`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-auth-token": token },
      body: JSON.stringify(juego),
    });
    cargarCatalogo(token, false); // Recarga silenciosa, sin colapsar la pantalla
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const juegosFiltrados = juegos.filter((juego) =>
    juego.titulo.toLowerCase().includes(busqueda.toLowerCase()),
  );

  return (
    <div>
      <header className="dashboard-header">
        <div>
          <h1>Catálogo InfinityTracker </h1>
          <div style={{ marginTop: "10px", display: "flex", gap: "15px" }}>
            <Link to="/dashboard" style={{ fontWeight: "bold" }}>
              Catálogo Mundial
            </Link>
            <Link to="/biblioteca">Mi Biblioteca</Link>
            <Link to="/estadisticas">Estadísticas</Link>
          </div>
        </div>
        <button onClick={handleLogout} className="btn-danger">
          Cerrar Sesión
        </button>
      </header>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="🔍 Buscar videojuego por título..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {cargando ? (
        <p style={{ textAlign: "center", marginTop: "50px" }}>
          Conectando con CheapShark API...
        </p>
      ) : (
        <div className="grid-catalogo">
          {juegosFiltrados.map((juego) => (
            // Fíjate que ahora usamos apiId como key
            <div key={juego.apiId} className="juego-card">
              {juego.portadaUrl && (
                <img
                  src={juego.portadaUrl}
                  alt={juego.titulo}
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
              <h3>{juego.titulo}</h3>
              <p>
                <strong>Plataforma:</strong> {juego.plataforma}
              </p>

              <div className="estado-control">
                {juego.enBiblioteca ? (
                  <button
                    disabled
                    style={{ background: "#2d3748", cursor: "not-allowed" }}
                  >
                    ✔ En tu biblioteca
                  </button>
                ) : (
                  <button onClick={() => agregarABiblioteca(juego)}>
                    + Agregar a Biblioteca
                  </button>
                )}
              </div>
              <Link
                to={`/foro/${juego.apiId}/${encodeURIComponent(juego.titulo)}`}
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
};;

export default Dashboard;
