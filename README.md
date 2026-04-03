# StudyMatch MVP

## 📋 Descripción

StudyMatch es una plataforma para conectar estudiantes universitarios que desean formar grupos de estudio basados en sus carreras, años y materias compartidas.

## 🏗️ Arquitectura (3 Capas)

```
FRONTEND (React + CSS + Vite)
    ↓ (HTTP/JSON)
BACKEND (Node.js + Express)
    ↓ (Mongoose)
DATABASE (MongoDB Atlas)
```

### Capa 1: Frontend (React)
- Login/Registro con selección de carrera
- Visualización del perfil
- Búsqueda de compañeros de estudio

### Capa 2: Backend (Express)
- Rutas: `authRoutes`, `careerRoutes`, `matchRoutes`
- Controladores: `authController`, `careerController`, `matchController`
- Modelos: `User`, `Career`

### Capa 3: Base de Datos (MongoDB)
- Colecciones: `users`, `careers`

## 🚀 Instalación

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📊 Estructura de Datos

### User
```json
{
  "_id": "ObjectId",
  "email": "user@example.com",
  "password": "hash",
  "nombre": "Juan Pérez",
  "carrera": "ObjectId",
  "anio": 2,
  "materias": ["Introducción a Python", "Cálculo II"],
  "createdAt": "2024-01-01"
}
```

### Career
```json
{
  "_id": "ObjectId",
  "nombre": "Ingeniería en Informática",
  "anios": [
    {
      "anio": 1,
      "materias": [
        { "nombre": "Introducción a Python", "codigo": "INFO101" },
        { "nombre": "Cálculo I", "codigo": "MAT101" }
      ]
    },
    {
      "anio": 2,
      "materias": [
        { "nombre": "Estructuras de Datos", "codigo": "INFO201" },
        { "nombre": "Cálculo II", "codigo": "MAT201" }
      ]
    }
  ]
}
```

## 🔌 Endpoints API

### Autenticación
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Login

### Carreras
- `GET /api/careers` - Obtener todas las carreras
- `GET /api/careers/:id` - Obtener carrera por ID
- `POST /api/careers` - Crear carrera (admin)

### Matching
- `POST /api/match` - Buscar compañeros con materias en común

## ⚙️ Cómo cargar carreras a MongoDB

### Opción 1: Usar MongoDB Compass
1. Conectate a MongoDB Atlas
2. Crea una base de datos llamada `studymatch`
3. Crea una colección `careers`
4. Inserta documentos usando el formulario
5. Copia esta estructura:

```json
{
  "nombre": "Ingeniería en Informática",
  "anios": [
    {
      "anio": 1,
      "materias": [
        { "nombre": "Introducción a Python", "codigo": "INFO101" },
        { "nombre": "Cálculo I", "codigo": "MAT101" },
        { "nombre": "Álgebra Lineal", "codigo": "MAT102" }
      ]
    },
    {
      "anio": 2,
      "materias": [
        { "nombre": "Estructuras de Datos", "codigo": "INFO201" },
        { "nombre": "Cálculo II", "codigo": "MAT201" },
        { "nombre": "Programación Orientada a Objetos", "codigo": "INFO202" }
      ]
    }
  ]
}
```

### Opción 2: Usar endpoint POST
```bash
curl -X POST http://localhost:3000/api/careers \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Ingeniería en Informática",
    "anios": [...]
  }'
```

### Opción 3: Usar Script Node.js
Crea `backend/seedCareers.js`:
```javascript
require('dotenv').config();
const mongoose = require('mongoose');
const Career = require('./src/models/Career');

mongoose.connect(process.env.MONGO_URI);

const careers = [
  {
    nombre: "Ingeniería en Informática",
    anios: [...]
  }
];

Career.insertMany(careers)
  .then(() => {
    console.log('✅ Carreras cargadas');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });
```

Luego ejecuta: `node backend/seedCareers.js`

## 🔐 Variables de Entorno

Backend `.env`:
```
PORT=3000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/studymatch
NODE_ENV=development
```

## 📦 Dependencias

### Backend
- express
- mongoose
- cors
- dotenv
- nodemon (dev)

### Frontend
- react
- react-dom
- vite
- @vitejs/plugin-react

## 🎨 Características

✅ Login/Registro con email y contraseña
✅ Selección de carrera, año y materias
✅ Búsqueda de compañeros con materias en común
✅ Interfaz responsive
✅ Gestión de sesión con localStorage

## 📝 Notas

- Las contraseñas se guardan en texto plano (usar bcrypt en producción)
- El matching busca usuarios del mismo año con al menos una materia en común
- El token de sesión se guarda en localStorage (no es seguro para producción)

## 🤝 Próximas mejoras

- Implementar JWT tokens
- Hashear contraseñas con bcrypt
- Agregar chat entre compañeros
- Sistema de calificaciones
- Notificaciones en tiempo real
