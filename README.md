Aplicación web interactiva para registrar el progreso de videojuegos, gestionar reseñas y calcular promedios comunitarios de tiempo de completado.

##  Stack Tecnológico
* **Frontend:** React, Vite
* **Backend:** Node.js, Express
* **Base de Datos:** Relacional / No-Relacional (Seguimiento de tiempos y catálogos)
* **Seguridad:** JSON Web Tokens (JWT)

##  Flujo de Trabajo y Control de Versiones

Este repositorio utiliza el modelo **Git Flow** para garantizar un desarrollo ordenado e integraciones seguras:

### Estructura de Ramas
* `main`: Código estable y desplegado en producción. No se admiten commits directos.
* `develop`: Rama principal de integración. Todo el código nuevo se fusiona aquí para pruebas generales antes de pasar a producción.
* `feature/*`: Ramas individuales para desarrollar nuevas funcionalidades (ej. `feature/RF-01-auth`). Se crean a partir de `develop` y se fusionan mediante Pull Requests.

### Políticas de Contribución
1. Nunca hacer *push* directamente a `main` o `develop`.
2. Crear una rama `feature/nombre-descriptivo` para cada nuevo requerimiento funcional (RF).
3. Los mensajes de commit deben seguir la convención de Conventional Commits (ej. `feat:`, `fix:`, `chore:`).
4. Todo Pull Request hacia `develop` debe contar con la aprobación de al menos un revisor del equipo.