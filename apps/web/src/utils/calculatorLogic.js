export const INITIAL_STATE = {
  current: "0",
  previous: null,
  operator: null,
  overwrite: false,
};

const OPERATORS = ["+", "-", "×", "÷"];

function compute(leftOperand, rightOperand, operator) {
  const a = Number(leftOperand);
  const b = Number(rightOperand);
  if (operator === "÷" && b === 0) return "Error";

  const operations = {
    "+": a + b,
    "-": a - b,
    "×": a * b,
    "÷": a / b,
  };
  const raw = operations[operator];
  return Number.isFinite(raw) ? String(Number(raw.toFixed(10))) : "Error";
}

function appendDigit(state, token) {
  if (state.current === "Error" || state.overwrite) {
    const initial = token === "." ? "0." : token === "00" ? "0" : token;
    return { ...state, current: initial, overwrite: false };
  }
  if (token === "." && state.current.includes(".")) return state;
  if (state.current === "0" && token !== ".") {
    return { ...state, current: token === "00" ? "0" : token };
  }
  return { ...state, current: state.current + token };
}

function deleteLastChar(state) {
  if (state.current === "Error" || state.overwrite) {
    return { ...state, current: "0", overwrite: false };
  }
  const trimmed = state.current.slice(0, -1);
  return { ...state, current: trimmed === "" || trimmed === "-" ? "0" : trimmed };
}

function applyOperator(state, nextOperator) {
  if (state.current === "Error") return INITIAL_STATE;
  if (state.operator && !state.overwrite && state.previous !== null) {
    const result = compute(state.previous, state.current, state.operator);
    return {
      current: result,
      previous: result === "Error" ? null : result,
      operator: result === "Error" ? null : nextOperator,
      overwrite: true,
    };
  }
  return { ...state, previous: state.current, operator: nextOperator, overwrite: true };
}

export function nextCalculatorState(state, key) {
  if (key === "C") return INITIAL_STATE;
  if (key === "DEL") return deleteLastChar(state);
  if (OPERATORS.includes(key)) return applyOperator(state, key);

  if (key === "=") {
    if (!state.operator || state.previous === null || state.current === "Error") {
      return state;
    }
    const result = compute(state.previous, state.current, state.operator);
    return { current: result, previous: null, operator: null, overwrite: true };
  }

  return appendDigit(state, key);
}
