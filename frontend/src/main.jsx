import React from 'react'; 
// importa React (necesario para trabajar con componentes)

import { createRoot } from 'react-dom/client'; 
// importa la función para renderizar la app en el DOM (React moderno)

import App from './App.jsx'; 
// importa el componente principal de la aplicación

import './styles/index.css'; 
// importa los estilos globales

// selecciona el elemento HTML con id="root" del index.html
const root = createRoot(document.getElementById('root')); 

// renderiza el componente App dentro del div#root
root.render(<App />);