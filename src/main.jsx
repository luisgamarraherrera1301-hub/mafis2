import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


//  que es sincronia y asincrono 

// significa que  una cosa  debe de terminar para que otra comience 
//  el codigo se ejecuta de manera secuencial  
//   bloqueando la siguinete linea de codigo  
// es como una compra en una tienda  

// que es asincrono 
// significa que una cosa puede comenzar sin necesidad de que la anterior termine 
//  se pueden ejecutar varias cosas al mismo tiempo  sin bloquear la siguiente  
// tu siguien haciendo cosas mientras esperas la respuesta de la anterior 