# Sistema de gestión de estudiantes

Aplicación web para administrar los registros de los estudiantes de una universidad.
Frontend en **React + Vite**, backend en **Spring Boot** y base de datos en
**PostgreSQL**, comunicados por una **API REST** y protegidos con **Spring Security**
(sesiones con cookies y roles de administrador, docente y estudiante).

```
sistema-universitario/
├── 1-entregas/       # Los tres entregables: informe en PDF y código de cada uno
│   ├── entrega-1/    # Grupo08_Entrega1.pdf + codigo-entregable-1.zip
│   ├── entrega-2/    # Grupo08_Entrega2.pdf + codigo-entregable-2.zip
│   └── entrega-3/    # Grupo08_Entrega3.pdf + codigo-entregable-3.zip
├── backend/          # Spring Boot 4.2 (Java 25) + Spring Security + PostgreSQL
├── frontend/         # React 19 + Vite 8 + React Router
└── documentos/       # Informe y evidencias de cada entregable
                      # (se mantiene en el disco, fuera del control de versiones)
```

## Entregables

| Entregable | Informe | Código |
|---|---|---|
| 1 – Integración frontend-backend | [Grupo08_Entrega1.pdf](1-entregas/entrega-1/Grupo08_Entrega1.pdf) | `1-entregas/entrega-1/codigo-entregable-1.zip` |
| 2 – Manejo de estado | [Grupo08_Entrega2.pdf](1-entregas/entrega-2/Grupo08_Entrega2.pdf) | `1-entregas/entrega-2/codigo-entregable-2.zip` |
| 3 – Autenticación y sesiones | [Grupo08_Entrega3.pdf](1-entregas/entrega-3/Grupo08_Entrega3.pdf) | `1-entregas/entrega-3/codigo-entregable-3.zip` |

## Módulos

| Módulo | Qué incluye |
|---|---|
| `backend/` | API REST de estudiantes, autenticación con Spring Security, sesiones con cookie `JSESSIONID`, cursos y calificaciones por rol |
| `frontend/` | Pantalla de inicio de sesión, rutas protegidas por rol, CRUD de estudiantes con buscador y contador, cursos y calificaciones |
| `1-entregas/` | El informe en PDF y el código de cada entrega |
| `documentos/` | Informe en Markdown, respuestas de evaluación, trazabilidad, bitácora y evidencias de cada entrega |

> La carpeta `documentos/` contiene la documentación de las tres entregas. Se entrega por
> separado (el informe en PDF) y por eso no se versiona aquí.

## Cómo levantar el proyecto

**1) Base de datos (PostgreSQL del proyecto, puerto 5433):**

```bash
cd sistema-universitario
pg_ctl -D .pgdata -l .pgdata/postgres.log -o "-p 5433 -k /tmp/opencode" start
```

**2) Backend (http://localhost:8080):**

```bash
cd backend
./mvnw spring-boot:run
```

**3) Frontend (http://localhost:5173):**

```bash
cd frontend
npm install
npm run dev
```

La documentación de la API (Swagger UI) queda en
`http://localhost:8080/swagger-ui.html`.

## Usuarios de prueba

| Usuario | Contraseña | Rol |
|---|---|---|
| `admin` | `admin123` | Administrador |
| `docente` | `docente123` | Docente |
| `estudiante` | `estudiante123` | Estudiante |

## Configuración

El backend lee estas variables de entorno, con valores por defecto para trabajar en el
equipo:

| Variable | Por defecto | Para qué sirve |
|---|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5433/universidad_db` | URL de la base de datos |
| `DB_USER` | `universidad_app` | Usuario de PostgreSQL |
| `DB_PASSWORD` | `universidad123` | Contraseña de PostgreSQL |
| `SERVER_PORT` | `8080` | Puerto del backend |
| `SESSION_TIMEOUT` | `15m` | Expiración de la sesión por inactividad |
| `CORS_ORIGINS` | `http://localhost:5173` | Orígenes permitidos por CORS |
