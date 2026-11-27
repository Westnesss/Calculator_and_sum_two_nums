export default function DashboardPage({ onNavigate, onLogout }) {
  return (
    <div>
      <h1>Menú Principal</h1>
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
        <button onClick={() => onNavigate("suma")}>Suma</button>
        <button onClick={() => onNavigate("calc")}>Calculadora</button>
        <button onClick={() => onNavigate("api")}>Api</button>
        <button onClick={() => onNavigate("form")}>Form</button>
      </div>
      <button onClick={onLogout}>Cerrar sesión</button>
    </div>
  );
}
