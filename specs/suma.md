# Sum of two numbers

## Goal
Add two user-provided numbers. Props: { onBack }

## Inputs
- num1, num2 (strings, type="number")

## Outputs
- result: null initially, then Number((n1 + n2).toFixed(10))

## Edge cases
- Empty or NaN input -> "Ingresa ambos números"
- 0.1 + 0.2 -> 0.3 | negatives, decimals, large numbers supported
- Result 0 must still be displayed
- Editing an input clears the previous result

## Acceptance criteria
- "Volver al menú" calls onBack()