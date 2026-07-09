import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL || "";
const Estadisticas = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    cargarEstadisticas(token);
  }, [navigate]);

  const cargarEstadisticas = async (token) => {
    try {
      // Consumiendo nuestra propia API analítica
      const res = await fetch(`${API_URL}/api/estadisticas/resumen`, {
        headers: { "x-auth-token": token },
      });
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error("Error cargando estadísticas", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!stats)
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        Calculando analíticas...
      </div>
    );

  return (
    <div className="app-container">
      <header className="dashboard-header">
        <div>
          <h1>Motor Analítico </h1>
          <div style={{ marginTop: "10px", display: "flex", gap: "15px" }}>
            <Link to="/dashboard">Catálogo Mundial</Link>
            <Link to="/biblioteca">Mi Biblioteca</Link>
            <Link to="/estadisticas" style={{ fontWeight: "bold" }}>
              Estadísticas
            </Link>
          </div>
        </div>
        <button onClick={handleLogout} className="btn-danger">
          Cerrar Sesión
        </button>
      </header>

      {/* Tarjetas de Estadísticas usando CSS en línea para mantenerlo simple y modular */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            background: "#1c1d25",
            padding: "30px",
            borderRadius: "12px",
            border: "1px solid #6366f1",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "3rem", margin: "0", color: "#6366f1" }}>
            {stats.horasTotales}
          </h2>
          <p
            style={{
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "1px",
              fontSize: "0.9rem",
              marginTop: "10px",
            }}
          >
            Horas Totales Invertidas
          </p>
        </div>

        <div
          style={{
            background: "#1c1d25",
            padding: "30px",
            borderRadius: "12px",
            border: "1px solid #2d3748",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "3rem", margin: "0" }}>{stats.totalJuegos}</h2>
          <p
            style={{
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "1px",
              fontSize: "0.9rem",
              marginTop: "10px",
            }}
          >
            Juegos en Biblioteca
          </p>
        </div>

        <div
          style={{
            background: "#1c1d25",
            padding: "30px",
            borderRadius: "12px",
            border: "1px solid #10b981",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "3rem", margin: "0", color: "#10b981" }}>
            {stats.completados}
          </h2>
          <p
            style={{
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "1px",
              fontSize: "0.9rem",
              marginTop: "10px",
            }}
          >
            Juegos Completados
          </p>
        </div>

        <div
          style={{
            background: "#1c1d25",
            padding: "30px",
            borderRadius: "12px",
            border: "1px solid #f59e0b",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "3rem", margin: "0", color: "#f59e0b" }}>
            {stats.jugando}
          </h2>
          <p
            style={{
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "1px",
              fontSize: "0.9rem",
              marginTop: "10px",
            }}
          >
            Jugando Actualmente
          </p>
        </div>
      </div>
    </div>
  );
};

export default Estadisticas;
