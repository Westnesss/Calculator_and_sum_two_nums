import { useState } from "react";
import { INITIAL_STATE, nextCalculatorState } from "../../utils/calculatorLogic";
import "./Calculadora.css";

const KEYPAD_BUTTONS = [
  { label: "C", variant: "func" },
  { label: "÷", variant: "op" },
  { label: "×", variant: "op" },
  { label: "DEL", variant: "func" },
  { label: "7", variant: "num" },
  { label: "8", variant: "num" },
  { label: "9", variant: "num" },
  { label: "-", variant: "op" },
  { label: "4", variant: "num" },
  { label: "5", variant: "num" },
  { label: "6", variant: "num" },
  { label: "+", variant: "op" },
  { label: "1", variant: "num" },
  { label: "2", variant: "num" },
  { label: "3", variant: "num" },
  { label: "=", variant: "equals" },
  { label: "00", variant: "num" },
  { label: "0", variant: "num" },
  { label: ".", variant: "num" },
];

export default function Calculadora({ onBack }) {
  const [calcState, setCalcState] = useState(INITIAL_STATE);

  const handleKeyPress = (key) => {
    setCalcState((prevState) => nextCalculatorState(prevState, key));
  };

  const isCompactDisplay = calcState.current.length > 10;

  return (
    <section className="calc-wrapper" aria-label="Basic calculator">
      <div className="calc-device">
        <div className="calc-subdisplay" aria-hidden="true">
          {calcState.previous && calcState.operator
            ? `${calcState.previous} ${calcState.operator}`
            : "\u00A0"}
        </div>
        <output
          className={`calc-display ${isCompactDisplay ? "calc-display--compact" : ""}`}
          aria-live="polite"
        >
          {calcState.current}
        </output>
        <div className="calc-grid">
          {KEYPAD_BUTTONS.map((btn) => (
            <button
              key={btn.label}
              type="button"
              className={`calc-btn calc-btn--${btn.variant}`}
              onClick={() => handleKeyPress(btn.label)}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
      <button type="button" className="calc-back-btn" onClick={onBack}>
        Back to menu
      </button>
    </section>
  );
}
