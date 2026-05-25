# AGENTS.md

## Development

```bash
# Start both client and server (recommended)
npm run dev          # root - runs concurrently: server on :3001, client on :5173

# Start individually if needed
npm run dev:client   # Vite dev server (client/, proxies /api to :3001)
npm run dev:server   # Express with --watch (server/, auto-restart on changes)
npm run build        # Client only (vite build), server has no build step
```

## Architecture & Patterns

- **Monorepo**: `client/` (React+Vite) and `server/` (Express) with shared root package.json
- **RESTful API**: CRUD endpoints (`GET/POST /api/todos`, `GET/PUT/DELETE /api/todos/:id`) + search (`GET /api/todos/search?q=`)
- **React Architecture**: 
  - Functional components with hooks (`useEffect`, Zustand store hooks)
  - Component composition (`App` → `TodoForm`/`TodoSearch`/`TodoList`)
  - Controlled components for form inputs
  - Conditional rendering for detail panel (title, description, completed editing)
  - Callback props pattern for parent-child communication
- **Client-Server Separation**: 
  - Vite dev server proxies `/api` → `http://localhost:3001` to avoid CORS
  - JSON over HTTP for data transfer
- **State Management**: 
  - Zustand global store (`client/src/store/todoStore.js`) for todo list, selected item, and search query
  - Local component state only for ephemeral UI (form inputs, edit fields in `TodoList`)
  - Server-driven search (`searchQuery` change triggers `GET /api/todos/search?q=`)
  - In-memory storage on server (array-based model)
- **Modular Backend**: 
  - Separation of concerns: routes → handlers → model
  - ES Modules (`"type": "module"`)
  - Dependency injection pattern in route handlers

## Technologies

- **Frontend**: React 19, Vite 8, ES modules, CSS custom properties, Zustand
- **Backend**: Node.js, Express 4, CORS middleware
- **Dev Tools**: concurrently (for running multiple processes), ESLint
- **No database**: In-memory store (`server/src/models/todo.model.js`) - data resets on restart
- **No testing framework**: No test scripts configured

## Key Files

- Entry points: `client/src/main.jsx`, `server/src/index.js`
- API handlers: `server/src/handlers.js`
- Data model: `server/src/models/todo.model.js`
- Vite proxy config: `client/vite.config.js`
- Zustand store: `client/src/store/todoStore.js`
- React components: `client/src/components/TodoList.jsx`, `client/src/components/TodoForm.jsx`, `client/src/components/TodoSearch.jsx`

## Gotchas

1. **Always run both services** - the app requires both client and server running
2. **ESM imports** - all imports/exports use ES module syntax (no CommonJS)
3. **State persistence** - todo data is lost on server restart (in-memory only)
4. **Build output** - only client builds (`dist/` directory), server runs directly from source
5. **Development proxies** - client dev server automatically proxies `/api` requests to backend
6. **Hot reloading** - server uses Node's built-in `--watch` flag, client uses Vite HMR

## Tools

When you need to search docs, use `context7` tools.