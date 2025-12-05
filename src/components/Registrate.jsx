import React from 'react'

export default function Registrate() {
  return (
    <div className='cuerpo'>
        <a href="login.html"></a>
        <div class="registro-container">
        <h1>Registro de Inscripción</h1>
        <p class="subtitulo">Por favor, complete los siguientes campos para realizar su inscripción.</p>

        <form class="registro-form">


      <h2>Datos Personales</h2>
      <div class="form-group">
        <div class="campo">
          <label>Nombre(s) <span>*</span></label>
          <input type="text" placeholder="Ej. Juan" required/>
        </div>
        <div class="campo">
          <label>Apellido(s) <span>*</span></label>
          <input type="text" placeholder="Ej. Pérez García" required/>
        </div>
      </div>

      <div class="form-group">
        <div class="campo">
          <label>Fecha de Nacimiento <span>*</span></label>
          <input type="date" required/>
        </div>
        <div class="campo">
          <label>Género <span>*</span></label>
          <select required>
            <option value="">Seleccionar...</option>
            <option>Masculino</option>
            <option>Femenino</option>
            <option>Otro</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <div class="campo">
          <label>Nacionalidad <span>*</span></label>
          <input type="text" placeholder="Ej. Riocachero" required/>
        </div>
      </div>


      <h2>Información de Contacto</h2>
      <div class="form-group">
        <div class="campo">
          <label>Correo Electrónico <span>*</span></label>
          <input type="email" placeholder="Ej. juan.perez@example.com" required/>
        </div>
        <div class="campo">
          <label>Número de Teléfono <span>*</span></label>
          <input type="tel" placeholder="+57 300 633 6666" required/>
        </div>
      </div>

      <div class="form-group">
        <div class="campo">
          <label>Dirección <span>*</span></label>
          <input type="text" placeholder="Peluichua" required/>
        </div>
      </div>


      <h2>Detalles de la Inscripción</h2>
      <div class="form-group">
        <div class="campo">
          <label>Curso <span>*</span></label>
          <select required>
            <option value="">Seleccionar...</option>
            <option>Mantenimiento de Equipos</option>
            <option>Gestión de Activos</option>
            <option>Electricidad Industrial</option>
          </select>
        </div>
        <div class="campo">
          <label>Modalidad Preferida <span>*</span></label>
          <div class="modalidad">
            <label><input type="radio" name="modalidad" required/> Presencial</label>
            <label><input type="radio" name="modalidad"/> En Línea</label>
            <label><input type="radio" name="modalidad"/> Híbrida</label>
          </div>
        </div>
      </div>

      <div class="terminos">
        <label>
          <input type="checkbox" required/>
          He leído y acepto los <a href="#">Términos y Condiciones</a>
        </label>
      </div>

      <div class="botones">
        <button type="reset" class="btn-limpiar">Limpiar Formulario</button>
        <button type="submit" class="btn-enviar">Enviar Inscripción</button>
      </div>
     </form>
        </div>
    </div>
  )
}
