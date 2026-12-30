# Calculator & Multi-Tool Web App (Monorepo)

Aplicación web modular construida con **React 19**, **Vite** y **Turborepo** como monorepo de npm workspaces. Incluye autenticación básica de prueba, menú principal y cuatro herramientas independientes desarrolladas bajo metodología **SDD (Spec-Driven Development)**.

## Funcionalidades

1. **Login y Menú Principal (`login-dashboard`)**
   - Validación de credenciales de prueba (sin `localStorage` ni tokens).
   - Navegación en cuadrícula `2x2` (adaptable a 1 columna en pantallas `< 600px`).
2. **Suma de dos números (`suma`)**
   - Validación de campos vacíos o no numéricos.
   - Soporte para decimales, negativos y corrección de precisión de punto flotante (`toFixed(10)`).
3. **Calculadora 4x5 (`calculadora`)**
   - Operaciones aritméticas básicas (`+`, `-`, `×`, `÷`), `00`, decimales, `DEL` y `C`.
   - Protección contra división por cero y lógica pura aislada en `apps/web/src/utils/calculatorLogic.js`.
4. **Búsqueda en API (`api-search`)**
   - Buscador de personajes de **Rick and Morty** con debounce (`useDebounce`), búsqueda inmediata y modal de detalle.
   - Manejo de estados de carga, error con reintento y cancelación con `AbortController`.
5. **Formulario de Registro (`formulario`)**
   - Construido con **React Hook Form** y validación con **Zod**.
   - Envío asíncrono (`POST`) a `https://jsonplaceholder.typicode.com/posts` con estados de carga, éxito y error.

## Estructura del monorepo

```text
.
├── .github/
│   ├── pull_request_template.md
│   └── workflows/
│       ├── ci.yml                  # Build en PR hacia develop, test y main
│       └── verificar-origen.yml    # Valida el flujo develop -> test -> main
├── apps/
│   └── web/
│       └── src/
│           ├── apis/               # Cliente Rick and Morty API
│           ├── components/         # CharacterCard, CharacterModal
│           ├── config/             # Credenciales de prueba
│           ├── hooks/              # useDebounce
│           ├── models/             # Esquema Zod del formulario
│           ├── modules/            # api-search, calculadora, formulario, suma
│           ├── pages/              # LoginPage, DashboardPage
│           ├── tests/              # Pruebas unitarias
│           └── utils/              # Lógica pura (calculatorLogic.js)
├── specs/                          # Especificaciones SDD de cada módulo
├── package.json
└── turbo.json
```

## Requisitos

- **Node.js 20** (ver `.nvmrc`)
- **npm** (workspaces habilitados)

## Instalación y ejecución

```bash
# Instalar dependencias
npm ci

# Entorno de desarrollo
npm run dev

# Verificar linting
npm run lint

# Compilar para producción
npm run build
```

## Flujo de ramas y CI

Este repositorio utiliza el flujo estricto validado por GitHub Actions:

```text
feature/*  -->  develop  -->  test  -->  main
```

- Los PR hacia `test` solo se aceptan desde `develop`.
- Los PR hacia `main` solo se aceptan desde `test`.
- Cada PR ejecuta `npm ci` y `npm run build` automáticamente.

## Especificaciones (SDD)

La documentación funcional de cada módulo se encuentra en la carpeta `specs/`:
- `specs/login-dashboard.md`
- `specs/suma.md`
- `specs/calculator.md`
- `specs/api-search.md`
- `specs/formulario.md`