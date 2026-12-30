# Login and Dashboard

## Goal
Authenticate with test credentials and navigate to 4 tools.

## Inputs
- LoginPage: username (text), password (password). Props: { onLogin }
- DashboardPage: props { onNavigate, onLogout }

## Outputs
- Login success -> onLogin()
- Dashboard buttons -> onNavigate("suma" | "calc" | "api" | "form")
- Logout -> onLogout()

## Edge cases
- Empty username (whitespace only) or empty password -> "Completa todos los campos"
- Wrong credentials -> "Usuario o contraseña incorrectos"
- Enter key submits (form onSubmit + preventDefault)

## Acceptance criteria
- Title "Menú principal", 2x2 grid, 1 column under 600px
- No localStorage, no tokens