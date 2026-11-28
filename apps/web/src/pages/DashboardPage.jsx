import "./DashboardPage.css";

const TOOLS = [
    { id: "suma", symbol: "+", title: "Sum", text: "Sum of two numbers" },
    { id: "calc", symbol: "÷", title: "Calculator", text: "Basic operations" },
    { id: "api", symbol: "{ }", title: "API Search", text: "Characters from Rick and Morty" },
    { id: "form", symbol: "✎", title: "Form", text: "Data with validation" },
];

export default function DashboardPage({ onNavigate, onLogout }) {
    return (
        <main className="dash-page">
            <header className="dash-header">
                <h1 className="dash-title">Main Menu</h1>
                <p className="dash-subtitle">Choose a tool to get started</p>
            </header>

            <section className="dash-grid">
                {TOOLS.map((tool) => (
                    <button
                        key={tool.id}
                        className={`dash-card dash-card--${tool.id}`}
                        onClick={() => onNavigate(tool.id)}
                    >
                        <span className="dash-symbol" aria-hidden="true">{tool.symbol}</span>
                        <span className="dash-card-title">{tool.title}</span>
                        <span className="dash-card-text">{tool.text}</span>
                    </button>
                ))}
            </section>

            <button className="dash-logout" onClick={onLogout}>Log out</button>
        </main>
    );
}