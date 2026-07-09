import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Dashboard from "./pages/Dashboard";
import Biblioteca from "./pages/Biblioteca";
import ForoJuego from "./pages/ForoJuego";
import Estadisticas from "./pages/Estadisticas";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          {/* Rutas Privadas */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/biblioteca" element={<Biblioteca />} />
          <Route path="/foro/:apiId/:titulo" element={<ForoJuego />} />
          <Route path="/estadisticas" element={<Estadisticas />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
