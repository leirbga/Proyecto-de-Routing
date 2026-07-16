# 📚 API de Cursos: Sistema de Gestión de Datos (C.R.U.D)

Proyecto backend desarrollado con **Node.js** y **Express** que implementa un sistema modular de administración de datos utilizando enrutadores de Express (Routers). Permite ver, agregar, actualizar y eliminar cursos (Programación y Matemáticas) utilizando diferentes métodos y rutas HTTP.

---

## 🚀 Características y Rutas (Endpoints)

La API cuenta con los siguientes endpoints estructurados y modularizados mediante `express.Router()` para interactuar con la lista de cursos:

### 🏠 Ruta Principal
* **`GET /`**: Devuelve un mensaje de bienvenida confirmando la disponibilidad del servidor.
* **`GET /cursos`**: Devuelve la lista completa de todos los cursos disponibles en la plataforma (tanto matemáticas como programación).

### 💻 Módulo de Programación (`/cursos/programacion`)
* **`GET /cursos/programacion`**: Obtiene todos los cursos de programación disponibles.
* **`GET /cursos/programacion/:tema`**: Filtra los cursos por un tema específico (por ejemplo, `python`, `javascript`).
* **`POST /cursos/programacion`**: Agrega un nuevo curso de programación. Requiere enviar un JSON en el cuerpo (`body`) de la petición.
* **`PUT /cursos/programacion/:id`**: Actualiza por completo un curso de programación existente buscando por su ID.
* **`PATCH /cursos/programacion/:id`**: Realiza una actualización parcial (por ejemplo, solo cambiar la duración o el título) de un curso de programación.
* **`DELETE /cursos/programacion/:id`**: Elimina de forma definitiva un curso según su ID.

### 🧮 Módulo de Matemáticas (`/cursos/matematicas`)
* **`GET /cursos/matematicas`**: Obtiene todos los cursos de matemáticas.
* **`GET /cursos/matematicas/:tema`**: Filtra los cursos de matemáticas por tema (por ejemplo, `calculo`, `algebra`).
* **`POST /cursos/matematicas`**: Agrega un nuevo curso de matemáticas. Requiere enviar un JSON en el cuerpo (`body`) de la petición.
* **`PUT /cursos/matematicas/:id`**: Actualiza por completo un curso de matemáticas existente buscando por su ID.
* **`PATCH /cursos/matematicas/:id`**: Realiza una actualización parcial de un curso de matemáticas.
* **`DELETE /cursos/matematicas/:id`**: Elimina un curso de matemáticas según su ID.

---

## ⚙️ Estructura del Proyecto

La arquitectura del proyecto está organizada de forma limpia y modularizada para facilitar su escalabilidad:

```text
├── cursos/
│   └── cursos.js            # Base de datos local en memoria (JSON/Objetos)
├── routers/
│   ├── matematicas.js       # Rutas y lógica para el módulo de Matemáticas
│   └── programacion.js      # Rutas y lógica para el módulo de Programación
├── app.js                   # Servidor principal y punto de entrada de la aplicación
├── package.json             # Dependencias y scripts del proyecto
└── README.md                # Documentación del proyecto

---
# Desarrollado por Jose Oviedo [text](https://github.com/leirbga/Proyecto-de-Routing)
