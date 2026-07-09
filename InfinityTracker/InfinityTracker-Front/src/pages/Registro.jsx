import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "";
const Registro = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleRegistro = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/auth/registrar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token); // Autentica al usuario inmediatamente
        navigate("/dashboard");
      } else {
        setError(data.msg || "Error al registrar el usuario");
      }
    } catch (err) {
      setError("Error de conexión con el servidor");
    }
  };

  return (
  <div className="auth-container">
    <h2>Ingresar a InfinityTracker</h2>
    {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
    
    <form onSubmit={handleLogin} className="form-group">
      <input 
        type="email" 
        placeholder="Correo Electrónico" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input 
        type="password" 
        placeholder="Contraseña" 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Iniciar Sesión</button>
    </form>
    <p>¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link></p>
  </div>
);
};

export default Registro;
