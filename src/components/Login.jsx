import React from 'react'
import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className='containerP'>
      
    <div className="login-container">
        <div className="logo1">SENA</div>
        <h1>MAFIS</h1>
        <h2>Sistema de Gestión de Mantenimiento de Activos Fijos</h2>
        <p>Servicio Nacional de Aprendizaje</p>
        <h3>Inicio de sesión</h3>

        <div className="login-box">
            <form action="inicio.html" method="get">
                <input type="email" placeholder="Correo electrónico" required/>
                <input type="password" placeholder="Contraseña" required/>

                <Link className='link' to="/Dhasboard">
                <button  type="submit">Iniciar sesión</button>
                </Link>
                
            </form>

            <div className="links">
                <Link className='link' to="">Crear cuenta</Link>
                <Link className='link' to="/restablecer">Olvidé mi contraseña</Link>
                <a href="registrate.html">Registrate</a>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Login



