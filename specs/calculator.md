# Spec: Calculator Module (`Calculadora`)

## Objective
Implement a mobile-style 4x5 grid basic calculator supporting chained arithmetic operations, decimal handling, single-character deletion, and division-by-zero protection.

## Inputs & Controls
- Numeric keys: `0`–`9`, `00`, and decimal separator `.`.
- Binary operators: `+`, `-`, `×`, `÷`.
- Action controls: `C` (full reset), `DEL` (remove last character), and `=` (evaluate expression).
- Navigation control: `"Back to menu"` button triggering `onBack`.

## Behavior Rules & Edge Cases
1. **Initial state:** Display starts at `"0"`.
2. **Leading zeros:** Typing a digit replaces `"0"`. Pressing `"00"` while display is `"0"` keeps `"0"`.
3. **Decimal separator:** Only one `.` is allowed per operand (`"1..2"` is blocked). Pressing `.` after an operator or `"Error"` resets the operand to `"0."`.
4. **Backspace (`DEL`):** Deletes the rightmost character of the active operand; reverts to `"0"` if empty or `"-"`.
5. **Division by zero:** Displays `"Error"`; pressing any digit or `C` resets the state.
6. **Floating-point precision:** Rounds results to 10 decimal places (`Number(raw.toFixed(10))`) to avoid binary inaccuracies such as `0.1 + 0.2`.
7. **Responsive typography:** Reduces display font size when the output exceeds 10 characters.

## Acceptance Criteria
- Every source file (`calculatorLogic.js`, `Calculadora.jsx`, `Calculadora.css`) stays strictly under 100 lines.
- Pure arithmetic and state-transition logic is isolated in `apps/web/src/utils/calculatorLogic.js`.
- All UI labels, identifiers, and documentation are written in English.
