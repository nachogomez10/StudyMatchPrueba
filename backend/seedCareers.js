require('dotenv').config(); 
// carga las variables de entorno desde el archivo .env (ej: MONGO_URI)

const mongoose = require('mongoose'); 
// importa mongoose para conectar con MongoDB

const Career = require('./src/models/Career'); 
// importa el modelo Career (estructura de las carreras)


// =======================
// CONEXIÓN A MONGODB
// =======================
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true, 
  // usa el nuevo parser de conexión

  useUnifiedTopology: true 
  // usa el nuevo motor de conexión de MongoDB
})

.then(async () => {
  console.log('✅ Conectado a MongoDB'); 
  // mensaje si conecta bien


  // =======================
  // LIMPIAR DATOS (opcional)
  // =======================
  await Career.deleteMany({}); 
  // elimina todas las carreras existentes en la colección

  console.log('🗑️ Carreras anteriores eliminadas');


  // =======================
  // DATOS DE EJEMPLO
  // =======================
  const careers = [
    {
      nombre: "Ingeniería en Informática", // nombre de la carrera

      anios: [ // lista de años

        {
          anio: 1, // primer año

          materias: [ // materias de ese año
            { nombre: "Introducción a Python", codigo: "INFO101" },
            { nombre: "Cálculo I", codigo: "MAT101" },
            { nombre: "Álgebra Lineal", codigo: "MAT102" },
            { nombre: "Lógica Computacional", codigo: "INFO102" }
          ]
        },

        {
          anio: 2,
          materias: [
            { nombre: "Estructuras de Datos", codigo: "INFO201" },
            { nombre: "Cálculo II", codigo: "MAT201" },
            { nombre: "Programación Orientada a Objetos", codigo: "INFO202" },
            { nombre: "Bases de Datos", codigo: "INFO203" }
          ]
        },

        {
          anio: 3,
          materias: [
            { nombre: "Algoritmos Avanzados", codigo: "INFO301" },
            { nombre: "Sistemas Operativos", codigo: "INFO302" },
            { nombre: "Redes de Computadores", codigo: "INFO303" },
            { nombre: "Ingeniería de Software", codigo: "INFO304" }
          ]
        }
      ]
    },

    {
      nombre: "Ingeniería Civil",

      anios: [
        {
          anio: 1,
          materias: [
            { nombre: "Cálculo I", codigo: "MAT101" },
            { nombre: "Álgebra Lineal", codigo: "MAT102" },
            { nombre: "Física I", codigo: "FIS101" },
            { nombre: "Dibujo Técnico", codigo: "CIV101" }
          ]
        },

        {
          anio: 2,
          materias: [
            { nombre: "Cálculo II", codigo: "MAT201" },
            { nombre: "Física II", codigo: "FIS201" },
            { nombre: "Resistencia de Materiales", codigo: "CIV201" },
            { nombre: "Topografía", codigo: "CIV202" }
          ]
        }
      ]
    },

    {
      nombre: "Administración de Empresas",

      anios: [
        {
          anio: 1,
          materias: [
            { nombre: "Introducción a la Administración", codigo: "ADM101" },
            { nombre: "Contabilidad Básica", codigo: "ADM102" },
            { nombre: "Economía I", codigo: "ECO101" },
            { nombre: "Matemáticas Financieras", codigo: "MAT101" }
          ]
        },

        {
          anio: 2,
          materias: [
            { nombre: "Gestión de Recursos Humanos", codigo: "ADM201" },
            { nombre: "Finanzas Corporativas", codigo: "ADM202" },
            { nombre: "Marketing Estratégico", codigo: "ADM203" },
            { nombre: "Economía II", codigo: "ECO201" }
          ]
        }
      ]
    }
  ];


  // =======================
  // INSERTAR EN LA BD
  // =======================
  const result = await Career.insertMany(careers); 
  // inserta todas las carreras en MongoDB

  console.log(`✅ ${result.length} carreras cargadas exitosamente`);


  // =======================
  // MOSTRAR EN CONSOLA
  // =======================
  console.log('\n📋 Carreras disponibles:');

  result.forEach((career, index) => {
    console.log(`${index + 1}. ${career.nombre}`);
    // muestra cada carrera con su número
  });


  process.exit(0); 
  // termina el script correctamente
})

.catch(err => {
  console.error('❌ Error:', err.message); 
  // muestra error si falla la conexión

  process.exit(1); 
  // termina el script con error
});