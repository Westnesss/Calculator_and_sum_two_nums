import { useState } from "react";
import { TEST_CREDENTIALS } from "../config/credentials";
import "./LoginPage.css";

export default function LoginPage({ onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault(); // stop the browser from reloading the page
        const cleanUsername = username.trim();

        if (cleanUsername === "" || password === "") {
            setError("Fill in all the fields");
            return;
        }

        const isValid =
            cleanUsername === TEST_CREDENTIALS.username &&
            password === TEST_CREDENTIALS.password;

        if (!isValid) {
            setError("Incorrect username or password");
            return;
        }

        setError("");
        onLogin();
    };

    return (
        <main className="login-page">
            <form className="login-card" onSubmit={handleSubmit} noValidate>
                <span className="login-badge" aria-hidden="true">◐</span>
                <h1 className="login-title">Welcome</h1>
                <p className="login-subtitle">Log in to open your toolbox</p>

                <label className="login-label" htmlFor="login-username">Username</label>
                <input
                    id="login-username"
                    className="login-input"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    aria-invalid={error !== ""}
                />

                <label className="login-label" htmlFor="login-password">Password</label>
                <input
                    id="login-password"
                    className="login-input"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-invalid={error !== ""}
                />

                {error !== "" && (
                    <p className="login-error" role="alert">{error}</p>
                )}

                <button className="login-submit" type="submit">Submit</button>
            </form>
        </main>
    );
}