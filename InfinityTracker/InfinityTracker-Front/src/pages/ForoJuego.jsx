import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL || "";
const ForoJuego = () => {
  const { apiId, titulo } = useParams(); // Obtenemos los datos de la URL
  const navigate = useNavigate();
  const [comentarios, setComentarios] = useState([]);
  const [nuevoMensaje, setNuevoMensaje] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    cargarComentarios(token);
  }, [apiId, navigate]);

  const cargarComentarios = async (token) => {
    try {
      const res = await fetch(`${API_URL}/api/foro/${apiId}`, {
        headers: { "x-auth-token": token },
      });
      const data = await res.json();
      setComentarios(data);
    } catch (error) {
      console.error("Error cargando comentarios", error);
    }
  };

  const publicarMensaje = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${API_URL}/api/foro/${apiId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-auth-token": token },
        body: JSON.stringify({ texto: nuevoMensaje }),
      });

      const comentarioAgregado = await res.json();
      setComentarios([comentarioAgregado, ...comentarios]);
      setNuevoMensaje(""); // Limpiamos el input
    } catch (error) {
      console.error("Error publicando", error);
    }
  };

  return (
    <div className="app-container">
      <header className="dashboard-header">
        <div>
          <Link
            to="/dashboard"
            style={{ color: "#9ca3af", textDecoration: "none" }}
          >
            ← Volver al Catálogo
          </Link>
          <h1 style={{ marginTop: "10px" }}>Foro: {titulo} 💬</h1>
        </div>
      </header>

      {/* Formulario para publicar */}
      <div
        style={{
          background: "#1c1d25",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "30px",
          border: "1px solid #2d3748",
        }}
      >
        <form
          onSubmit={publicarMensaje}
          style={{ display: "flex", gap: "15px" }}
        >
          <input
            type="text"
            placeholder="Escribe tu opinión sobre el juego..."
            value={nuevoMensaje}
            onChange={(e) => setNuevoMensaje(e.target.value)}
            required
            style={{ flex: 1 }}
          />
          <button type="submit" style={{ width: "150px" }}>
            Publicar
          </button>
        </form>
      </div>

      {/* Lista de comentarios */}
      <div>
        {comentarios.length === 0 ? (
          <p style={{ textAlign: "center", color: "#9ca3af" }}>
            No hay comentarios aún. ¡Sé el primero en opinar!
          </p>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "15px" }}
          >
            {comentarios.map((msg) => (
              <div
                key={msg._id}
                style={{
                  background: "#0f1015",
                  padding: "15px",
                  borderRadius: "8px",
                  borderLeft: "4px solid #6366f1",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <strong style={{ color: "#6366f1" }}>
                    {msg.usuario?.email.split("@")[0]}
                  </strong>
                  <span style={{ fontSize: "0.8rem", color: "#9ca3af" }}>
                    {new Date(msg.fecha).toLocaleString()}
                  </span>
                </div>
                <p style={{ margin: 0, lineHeight: "1.5" }}>{msg.texto}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ForoJuego;
