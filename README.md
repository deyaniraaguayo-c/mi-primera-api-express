# API REST de tareas de ciberseguridad

## Informacion academica

| Campo | Informacion |
|---|---|
| Estudiante | Deyanira Aguayo |
| Carrera | Tecnico de Nivel Superior en Ciberseguridad |
| Institucion | Instituto Profesional IPG |
| Asignatura | Programacion Backend |
| Unidad | 2 - Desarrollo Avanzado de Sistemas Backend |
| Semana | 4 |
| Evaluacion | Mi primera API con Express.js |

## 1. Descripcion del proyecto

Esta aplicación permite organizar tareas relacionadas con la ciberseguridad, como revisar el antivirus, verificar respaldos y comprobar las reglas de un firewall.

El objetivo es contar con una API sencilla que permita agregar, consultar, actualizar y eliminar estas tareas, utilizando Node.js y Express.js.

## 2. Tecnologias utilizadas

- JavaScript
- Node.js 20.20.2
- Express.js 5.3.0
- npm 10.8.2
- Ubuntu Server 24.04 LTS
- curl
- Git y GitHub

## 3. Estructura del proyecto

```text
api-tareas-ciberseguridad/
├── index.js
├── routes.js
├── data.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
└── evidencias/
```

Cada archivo cumple una función diferente dentro del proyecto:

- **index.js:** inicia el servidor Express, recibe las solicitudes y controla los errores generales.
- **routes.js:** contiene las rutas y operaciones para consultar, crear, actualizar y eliminar tareas.
- **data.js:** almacena las tareas iniciales en un array de objetos.
- **package.json:** contiene las dependencias y los comandos necesarios para ejecutar la aplicación.
- **evidencias:** contiene los resultados de las pruebas realizadas.

## 4. Instalacion y ejecucion

Requisitos: Node.js y npm.

Desde el directorio del proyecto:

```bash
npm ci
npm start
```

El servidor escucha localmente en:

```text
http://127.0.0.1:3001
```

Para detenerlo, presionar Ctrl+C.

## 5. Flujo de funcionamiento

```mermaid
flowchart TD
    A[Cliente curl] --> B[index.js]
    B --> C[routes.js]
    C --> D[data.js]
    D --> C
    C --> E[Respuesta JSON]
    E --> A
```

El funcionamiento comienza cuando se realiza una petición HTTP mediante curl. El servidor recibe la solicitud y la envía a la ruta correspondiente según el método utilizado.

La ruta consulta o modifica las tareas almacenadas en memoria y devuelve una respuesta JSON junto con un código HTTP que indica el resultado de la operación.

## 6. Decisiones de diseno

Para mantener el proyecto sencillo se utiliza un array en memoria, evitando la necesidad de configurar una base de datos.

Los identificadores se generan mediante un contador incremental, lo que evita repetir identificadores durante la ejecución del servidor, incluso después de eliminar una tarea.

Antes de crear o actualizar un registro, se comprueba que el título y la descripción contengan texto y que el campo completada sea booleano.

Cuando los datos son incorrectos, la API responde con HTTP 400. Si una tarea no existe, devuelve HTTP 404. Las operaciones exitosas utilizan HTTP 200 o 201.

Al reiniciar el servidor, los cambios realizados se pierden y se cargan nuevamente las tareas definidas en data.js.

También se incorporó un manejo centralizado de errores para entregar respuestas JSON sin mostrar detalles internos del servidor.

## 7. Endpoints disponibles

| Metodo | Endpoint | Funcion | HTTP |
|---|---|---|---|
| GET | /api/tareas | Listar tareas | 200 |
| GET | /api/tareas/:id | Consultar tarea | 200 |
| POST | /api/tareas | Crear tarea | 201 |
| PUT | /api/tareas/:id | Actualizar tarea | 200 |
| DELETE | /api/tareas/:id | Eliminar tarea | 200 |

Los datos invalidos generan HTTP 400 y los registros inexistentes HTTP 404.

## 8. Pruebas funcionales

Las pruebas fueron realizadas mediante curl para comprobar
el funcionamiento de los cuatro metodos CRUD y la validacion
de datos incorrectos.

Se incluyen las peticiones ejecutadas en Ubuntu, sus respuestas
JSON y las capturas directas de una segunda ejecucion realizada
desde Windows PowerShell mediante un tunel SSH.

En las capturas se utiliza el puerto local 13001, redirigido
al puerto 3001 del servidor. Los identificadores y algunos
datos de prueba pueden variar entre ambas ejecuciones.

### 8.1. GET - Listar tareas

**Peticion ejecutada:**

```bash
curl --max-time 10 -sS -X GET http://127.0.0.1:3001/api/tareas -w '\nHTTP: %{http_code}\n'
```

**Respuesta obtenida:**

```json
{
    "ok": true,
    "datos": [
        {
            "id": 1,
            "titulo": "Revisar antivirus",
            "descripcion": "Comprobar la proteccion del equipo",
            "completada": false
        },
        {
            "id": 2,
            "titulo": "Verificar respaldos",
            "descripcion": "Revisar las copias de seguridad",
            "completada": true
        },
        {
            "id": 3,
            "titulo": "Revisar firewall",
            "descripcion": "Comprobar las reglas de acceso",
            "completada": false
        }
    ]
}
```

**Codigo HTTP obtenido:** 200

![GET - Listar tareas](evidencias/captura-real-01-get.png)

---

### 8.2. POST - Crear tarea

**Peticion ejecutada:**

```bash
curl --max-time 10 -sS -X POST http://127.0.0.1:3001/api/tareas -H 'Content-Type: application/json' -d '{"titulo": "Revisar accesos", "descripcion": "Validar permisos de usuarios", "completada": false}' -w '\nHTTP: %{http_code}\n'
```

**Respuesta obtenida:**

```json
{
    "ok": true,
    "mensaje": "Tarea creada correctamente",
    "datos": {
        "id": 5,
        "titulo": "Revisar accesos",
        "descripcion": "Validar permisos de usuarios",
        "completada": false
    }
}
```

**Codigo HTTP obtenido:** 201

![POST - Crear tarea](evidencias/captura-real-02-post.png)

---

### 8.3. PUT - Actualizar tarea

**Peticion ejecutada:**

```bash
curl --max-time 10 -sS -X PUT http://127.0.0.1:3001/api/tareas/5 -H 'Content-Type: application/json' -d '{"titulo": "Revisar accesos", "descripcion": "Permisos verificados", "completada": true}' -w '\nHTTP: %{http_code}\n'
```

**Respuesta obtenida:**

```json
{
    "ok": true,
    "mensaje": "Tarea actualizada correctamente",
    "datos": {
        "id": 5,
        "titulo": "Revisar accesos",
        "descripcion": "Permisos verificados",
        "completada": true
    }
}
```

**Codigo HTTP obtenido:** 200

![PUT - Actualizar tarea](evidencias/captura-real-03-put.png)

---

### 8.4. DELETE - Eliminar tarea

**Peticion ejecutada:**

```bash
curl --max-time 10 -sS -X DELETE http://127.0.0.1:3001/api/tareas/5 -w '\nHTTP: %{http_code}\n'
```

**Respuesta obtenida:**

```json
{
    "ok": true,
    "mensaje": "Tarea eliminada correctamente",
    "datos": {
        "id": 5,
        "titulo": "Revisar accesos",
        "descripcion": "Permisos verificados",
        "completada": true
    }
}
```

**Codigo HTTP obtenido:** 200

![DELETE - Eliminar tarea](evidencias/captura-real-04-delete.png)

---

### 8.5. Validacion de datos incorrectos

**Peticion ejecutada:**

```bash
curl --max-time 10 -sS -X POST http://127.0.0.1:3001/api/tareas -H 'Content-Type: application/json' -d '{"titulo":"","completada":"no"}' -w '\nHTTP: %{http_code}\n'
```

**Respuesta obtenida:**

```json
{
    "ok": false,
    "error": "Campos obligatorios o tipos invalidos"
}
```

**Codigo HTTP obtenido:** 400

![Validacion de datos incorrectos](evidencias/captura-real-05-error.png)

---

## 9. Resultados

| Prueba | HTTP esperado | HTTP obtenido | Resultado |
|---|---|---|---|
| GET - Listar tareas | 200 | 200 | Aprobada |
| POST - Crear tarea | 201 | 201 | Aprobada |
| PUT - Actualizar tarea | 200 | 200 | Aprobada |
| DELETE - Eliminar tarea | 200 | 200 | Aprobada |
| Validacion de datos incorrectos | 400 | 400 | Aprobada |

Las cinco pruebas documentadas obtuvieron los resultados esperados.

## 10. Limitaciones y conclusiones

Una de las principales limitaciones de esta aplicación es que la información se almacena en memoria. Esto significa que, al detener o reiniciar el servidor, los cambios realizados se pierden y se vuelven a cargar las tareas iniciales.

Para una aplicación pequeña como esta, utilizar un array permite trabajar de forma más sencilla y concentrarse en entender cómo funciona una API REST, sin tener que configurar una base de datos.

Las pruebas realizadas permiten observar cómo funcionan los métodos GET, POST, PUT y DELETE, además de la importancia de validar los datos antes de procesarlos. También muestran que no basta con que una aplicación funcione, sino que debe responder correctamente cuando se producen errores.

Desde el punto de vista de la ciberseguridad, la validación de los datos y el manejo de errores son aspectos importantes para evitar comportamientos inesperados y la exposición de información interna del servidor.

Como mejora futura, se podría incorporar una base de datos, autenticación de usuarios y una interfaz web que permita gestionar las tareas de manera más cómoda.

## 11. Referencias y herramientas de apoyo

### Material consultado

- Instituto Profesional IPG. Material de estudio de Programación Backend, Unidad 2, Semana 4.
- GitHub: plataforma utilizada como referencia para la organización y publicación del proyecto. https://github.com/

### Documentación complementaria recomendada

- Express.js. Definición y funcionamiento de rutas: https://expressjs.com/en/guide/routing/
- Express.js. Manejo de errores: https://expressjs.com/en/guide/error-handling/
- GitHub Docs. Administración de repositorios: https://docs.github.com/en/repositories
- curl. Documentación de peticiones HTTP: https://curl.se/docs/manpage.html

### Herramientas de apoyo

Para el desarrollo y las pruebas se utilizaron Ubuntu, Node.js, Express.js, curl y Git.
