# Task Management App - Prueba Técnica Full Stack

Aplicación full stack para gestión de tareas (CRUD), desarrollada con **Angular** (frontend) y **Node.js + Express** (backend), cumpliendo los requisitos de la prueba técnica.

---

## 1) Objetivo del proyecto

Construir una aplicación funcional para administrar tareas, permitiendo:

- Crear tareas
- Listar tareas
- Editar tareas
- Eliminar tareas
- Cambiar estado de tareas (`pending → in_progress → done`)

Además, se aplican buenas prácticas de validación, manejo de errores, separación de responsabilidades y arquitectura escalable.

---

## 2) Tecnologías utilizadas

### Frontend
- Angular
- TypeScript
- RxJS
- Angular HttpClient
- Formularios Reactivos

### Backend
- Node.js
- Express
- UUID (identificadores)
- CORS
- Dotenv

> **Versiones recomendadas**
- Node.js: `18+`
- npm: `9+`
- Angular CLI: `17+` (o la versión instalada en el proyecto)

---

## 3) Estructura del proyecto

```text
task-management-app/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── app/server
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── interfaces/
│   │   │   └── ...
│   │   ├── environments/
│   │   └── ...
│   └── package.json
└── README.md
```

---

## 4) Instalación paso a paso

### 4.1 Clonar repositorio

````bash
git clone <URL_DEL_REPO>
cd task-management-app

    4.2 Instalar dependencias backend

        cd backend
        npm install

    4.3 Instalar dependencias frontend

        cd ../frontend
        npm install

5) Variables de entorno

    Crear archivo .env en backend/:

        # filepath: .env
        PORT=3000
        CORS_ORIGIN=http://localhost:4200

6) Ejecución en desarrollo
    6.1 Backend
        Desde backend/: npm run dev

        API disponible en:
        http://localhost:3000

    6.2 Frontend
        Desde frontend/: npm start
        Aplicación disponible en:
        http://localhost:4200

7) Comunicación backend ↔ frontend

    El frontend consume la API REST del backend mediante HttpClient y Observables.

    Base URL (ejemplo): http://localhost:3000/api
    Recurso principal: /tasks
    Manejo de errores HTTP en UI (mensajes para 400/404/500/timeout)

8) Modelo de datos de tarea

    interface Task {
    id: string;
    title: string; // obligatorio, 1-100
    description?: string; // opcional, max 500
    status: 'pending' | 'in_progress' | 'done';
    createdAt: string; // timestamp ISO
    updatedAt: string; // timestamp ISO
    }

9) Endpoints REST implementados

    GET /api/tasks
    Lista todas las tareas.

    200 OK

    Response ejemplo
        {
        "success": true,
        "data": [
            {
            "id": "3f284524-4c9e-47bc-a8f7-19b80cf715b3",
            "title": "Tarea 1",
            "description": "Descripción",
            "status": "pending",
            "createdAt": "2026-07-31T13:59:57.701Z",
            "updatedAt": "2026-07-31T13:59:57.701Z"
            }
        ]
        }

    GET /api/tasks/:id
    Obtiene una tarea por ID.

    200 OK
    404 Not Found
    POST /api/tasks
    Crea una tarea.

    201 Created
    400 Bad Request

    Request ejemplo
        {
        "title": "Nueva tarea",
        "description": "Opcional",
        "status": "pending"
        }
    
    PUT /api/tasks/:id
    Actualiza una tarea.

    200 OK
    400 Bad Request
    404 Not Found

    DELETE /api/tasks/:id
    Elimina una tarea.

    200 OK
    404 Not Found

10) Validaciones implementadas

    Backend
    title obligatorio
    Longitud title: 1-100
    Longitud description: <= 500
    status obligatorio y enum: pending | in_progress | done
    Respuestas de error descriptivas
    Manejo robusto con try/catch + middleware de errores

    Frontend
    Formularios reactivos
    Validaciones de campos requeridos y longitudes
    Tipado fuerte en TypeScript
    Mensajes de error amigables para usuario

11) Funcionalidades implementadas

    Listado de tareas
    Crear tarea
    Editar tarea
    Eliminar tarea
    Cambio de estado de tarea
    Integración completa frontend/backend
    Validaciones backend/frontend
    Manejo de errores HTTP

12) Decisiones técnicas principales

    Angular + Express por simplicidad, productividad y ecosistema.
    Arquitectura por capas en backend (controllers/services/models/middleware) para escalabilidad.
    Tipado fuerte en frontend para reducir errores en tiempo de compilación.
    Respuestas consistentes de API (success, data, message) para facilitar consumo.
    Validación en ambos lados para seguridad y mejor UX.

13) Scripts útiles

    Backend (backend/package.json)
        npm run dev      # desarrollo
        npm start        # producción
    
    Frontend (frontend/package.json)
        npm start        # ng serve
        npm run build    # build producción
        npm test         # tests (si configurados)

14) Posibles mejoras futuras

    Agregar autenticación básica (token mock o JWT)
    Mejorar UI responsive con framework visual (Bootstrap/Tailwind)
    Implementar pruebas unitarias en backend y frontend
    Agregar paginación, filtros y búsqueda
    Integrar documentación de API (Swagger)
    Persistencia en base de datos relacional

15) Checklist antes de entrega

    Repositorio público y accesible
    Código limpio y sin archivos innecesarios
    README completo y actualizado
    Backend y frontend levantan sin errores
    Endpoints CRUD probados
    Validaciones y manejo de errores verificados

16) Autor

    Desarrollado por: Erwin Poveda Serrano
    Desarrollador Full Stack