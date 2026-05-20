# Taller Conexion API

## Portada

**Proyecto:** Conexion de API Flask con frontend Angular 21  
**Backend:** Flask  
**Frontend:** Angular 21  
**Ruta base API:** `http://127.0.0.1:5000/`

## Integrantes

| Nombre | Codigo |
| --- | --- |
| Harold Sanchez Puerta | 407145 |
| Gabriel Felipe Jaimes Gil | 407344 |

## Estructura del repositorio

```text
.
├── Login_flask/   # Backend en Flask
└── frontend/      # Frontend en Angular 21
```

## Backend Flask

```bash
cd Login_flask
python -m venv venv
venv\Scripts\activate
pip install -r files.txt
python run.py
```

El backend queda disponible en:

```text
http://127.0.0.1:5000/
```

Rutas principales:

- `POST /register`
- `POST /login`
- `GET /profile`
- `GET /users`
- `PUT /users/<id>`
- `DELETE /users/<id>`

## Frontend Angular

```bash
cd frontend
npm install
npm run start
```

El frontend queda disponible en:

```text
http://127.0.0.1:4200/
```

Vistas creadas:

- `/register`: formulario de registro conectado con `http://127.0.0.1:5000/register`
- `/login`: formulario de inicio de sesion conectado con `http://127.0.0.1:5000/login`
- `/home`: vista posterior al login correcto con texto, imagen y diseno responsive

## Evidencia de conexion

El frontend usa interfaces, servicios y componentes separados para consumir el backend Flask:

- Interfaces: `frontend/src/app/interfaces/`
- Servicios: `frontend/src/app/services/`
- Componentes: `frontend/src/app/components/`
