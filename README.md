# Todo App Con Agente IA OpenCode

Aplicación web de lista de tareas (Todo) construida con **React** en el frontend y **Express** en el backend. Desarrollada de forma iterativa y refactorizada utilizando OpenCode y Context7 MCP.

## Funcionalidades

- **CRUD completo:** Crear, listar, editar y eliminar tareas.
- **Búsqueda eficiente:** Filtrado de tareas por texto del lado del servidor.
- **Panel de detalle:** Edición inline de título, descripción y estado de completado.

## Stack técnico

| Capa       | Tecnologías                          |
|------------|--------------------------------------|
| Frontend   | React 19, Vite 8, Zustand, CSS      |
| Backend    | Node.js, Express 4                   |
| Datos      | En memoria (no persiste al reiniciar) |

## Requisitos

- Node.js 18+

## Inicio rápido

```bash
npm install
npm run dev
```

Esto inicia el servidor en `http://localhost:3001` y el cliente en `http://localhost:5173`.

## Scripts disponibles

| Comando            | Descripción                                         |
|--------------------|-----------------------------------------------------|
| `npm run dev`      | Inicia servidor y cliente simultáneamente           |
| `npm run dev:server` | Servidor Express con recarga automática           |
| `npm run dev:client` | Cliente Vite con HMR                               |
| `npm run build`    | Build de producción del cliente (directorio `dist/`) |

## Estructura del proyecto

```
├── client/              # Frontend React + Vite
│   └── src/
│       ├── components/  # Componentes: TodoForm, TodoList, TodoSearch
│       ├── store/       # Estado global con Zustand
│       ├── App.jsx      # Componente principal
│       └── main.jsx     # Punto de entrada
├── server/              # Backend Express
│   └── src/
│       ├── models/      # Modelo de datos en memoria
│       ├── handlers.js  # Manejadores de rutas
│       └── index.js     # Punto de entrada del servidor
├── AGENTS.md            # Notas de desarrollo para opencode
├── STACK.md             # Resumen del stack técnico
└── package.json         # Dependencias y scripts compartidos
```

## API REST

| Método | Endpoint               | Descripción            |
|--------|------------------------|------------------------|
| GET    | `/api/todos`           | Listar todas las tareas |
| POST   | `/api/todos`           | Crear tarea            |
| GET    | `/api/todos/search?q=` | Buscar tareas          |
| GET    | `/api/todos/:id`       | Obtener tarea por ID   |
| PUT    | `/api/todos/:id`       | Actualizar tarea       |
| DELETE | `/api/todos/:id`       | Eliminar tarea         |

## Notas

- Los datos se almacenan únicamente en memoria: al reiniciar el servidor se pierden.
- El cliente en desarrollo redirige las peticiones `/api` al backend mediante el proxy de Vite.
