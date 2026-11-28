import { useState } from "react";
import "./Suma.css";

// A value is invalid if it is empty or not a number
const isInvalid = (value) => value.trim() === "" || Number.isNaN(Number(value));

export default function Suma({ onBack }) {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    // Returns a change handler bound to a specific setter; clears stale feedback
    const handleChange = (setter) => (e) => {
        setter(e.target.value);
        setResult(null);
        setError("");
    };

    const handleCalculate = (e) => {
        e.preventDefault();

        if (isInvalid(num1) || isInvalid(num2)) {
            setResult(null);
            setError("Enter both numbers");
            return;
        }

        // toFixed(10) removes floating point noise: 0.1 + 0.2 -> 0.3
        setError("");
        setResult(Number((Number(num1) + Number(num2)).toFixed(10)));
    };

    return (
        <main className="sum-page">
            <section className="sum-card">
                <h2 className="sum-title">Sum of two numbers</h2>

                <form onSubmit={handleCalculate} noValidate>
                    <div className="sum-row">
                        <div className="sum-field">
                            <label htmlFor="sum-num1">First numbers</label>
                            <input
                                id="sum-num1"
                                type="number"
                                value={num1}
                                onChange={handleChange(setNum1)}
                                aria-invalid={error !== ""}
                                aria-describedby={error !== "" ? "sum-error" : undefined}
                            />
                        </div>

                        <span className="sum-operator" aria-hidden="true">+</span>

                        <div className="sum-field">
                            <label htmlFor="sum-num2">Second numbers</label>
                            <input
                                id="sum-num2"
                                type="number"
                                value={num2}
                                onChange={handleChange(setNum2)}
                                aria-invalid={error !== ""}
                                aria-describedby={error !== "" ? "sum-error" : undefined}
                            />
                        </div>
                    </div>

                    <button className="sum-calculate" type="submit">Calculate</button>
                </form>

                <div className="sum-output" aria-live="polite">
                    {error !== "" && <p id="sum-error" className="sum-error" role="alert">{error}</p>}
                    {error === "" && result !== null && (
                        <p className="sum-result">Result: <strong>{result}</strong></p>
                    )}
                    {error === "" && result === null && (
                        <p className="sum-placeholder">The result will appear here</p>
                    )}
                </div>

                <button className="sum-back" onClick={onBack}>Back</button>
            </section>
        </main>
    );
}