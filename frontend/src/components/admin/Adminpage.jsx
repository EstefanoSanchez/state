import { useState } from "react";
import "./adminSheet.css";
import PropertyForm from "./PropertyForm";
export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [auth, setAuth] = useState(false);
  const [view, setView] = useState("login"); // 'login', 'dashboard', 'add-property', 'edit-property'

  const handleLogin = () => {
    if (password === "123456") {
      setAuth(true);
      setView("dashboard");
    } else {
      alert("Clave incorrecta");
    }
  };

  // Login View
  if (!auth) {
    return (
      <div className="admin-page">
        <h2>Ingrese la clave</h2>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Clave de admin"
        />
        <button onClick={handleLogin}>Entrar</button>
      </div>
    );
  }

  // Dashboard View
  if (view === "dashboard") {
    return (
      <div className="admin-page">
        <h1>Bienvenido al panel de administración</h1>
        <ul>
          <li>
            <button onClick={() => setView("add-property")}>
              Subir nueva propiedad
            </button>
          </li>
          <li>
            <button onClick={() => setView("edit-property")}>
              Editar una propiedad existente
            </button>
          </li>
        </ul>
      </div>
    );
  }

  // Add Property View
  if (view === "add-property") {
    return (
      <PropertyForm password={password} onBack={() => setView("dashboard")} />
    );
  }

  // Edit Property View
  if (view === "edit-property") {
    return (
      <div className="admin-page">
        <h1>Edita tu propiedad</h1>
        <button onClick={() => setView("dashboard")}>Atrás</button>
        {/* Add property list and editing functionality here */}
      </div>
    );
  }

  return null;
}
