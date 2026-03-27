# Gestor de Tareas (Node.js + React + PostgreSQL)

Aplicación full-stack con enfoque en **Clean Architecture**, priorizando **seguridad** y **estabilidad**.

## Stack
- Backend: Node.js, Express, PostgreSQL
- Frontend: React + Vite
- Auth: JWT (access token)
- Validación: Zod
- Seguridad: Helmet, CORS restrictivo, rate limiting, consultas parametrizadas

## Estructura
- `backend/`: API REST con arquitectura limpia
- `frontend/`: SPA React

## Requisitos
- Node.js 20+
- PostgreSQL 14+

## Configuración rápida
1. Copia variables de entorno:
   - `backend/.env.example` -> `backend/.env`
   - `frontend/.env.example` -> `frontend/.env`
2. Crea la base de datos y ejecuta migraciones:
   ```bash
   cd backend
   npm install
   npm run migrate
   npm run dev
   ```
3. Inicia frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Buenas prácticas aplicadas
- Capas desacopladas: dominio, aplicación e infraestructura
- Repositorios e interfaces para testabilidad
- Manejo centralizado de errores
- Configuración segura por entorno
- Sanitización y validación de entrada
- Hashing de contraseñas con bcrypt
