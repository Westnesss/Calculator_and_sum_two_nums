import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import Suma from "./modules/suma/Suma";
import Calculadora from "./modules/calculadora/Calculadora";
import ApiSearch from "./modules/api-search/ApiSearch";
import Formulario from "./modules/formulario/Formulario";

export default function App() {
  const [vista, setVista] = useState("login");

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "1.5rem" }}>
      {vista === "login" && <LoginPage onLogin={() => setVista("dashboard")} />}

      {vista === "dashboard" && (
        <DashboardPage
          onNavigate={(destino) => setVista(destino)}
          onLogout={() => setVista("login")}
        />
      )}

      {vista === "suma" && <Suma onBack={() => setVista("dashboard")} />}
      {vista === "calc" && <Calculadora onBack={() => setVista("dashboard")} />}
      {vista === "api" && <ApiSearch onBack={() => setVista("dashboard")} />}
      {vista === "form" && <Formulario onBack={() => setVista("dashboard")} />}
    </main>
  );
}
