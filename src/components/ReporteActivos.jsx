import React from 'react'

export default function ReporteActivos() {
  return (
<div className='cuerpo1'>

<div className="container">
  <div className="header">
    <div className="logo">SENA</div>
    <h1>MAFIS</h1>
    <p>Sistema de Gestión de Mantenimiento<br />Servicio Nacional de Aprendizaje</p>
    <h3>Reporte De Falla</h3>
  </div>
  <form className="report-form">
    <label htmlFor="correo">Correo electrónico</label>
    <input type="email" id="correo" placeholder="Correo electrónico" required />
    <label htmlFor="codigo">Nombre de Activo</label>
    <input type="text" id="codigo" placeholder="Ej: Aire Acondicionado" required />
    <label htmlFor="ubicacion">Ubicación del Activo</label>
    <input type="text" id="ubicacion" placeholder="Ej: Centro de Diseño y Metrología - Ambiente 305" required />
    <label htmlFor="falla">Fecha de Falla</label>
    <input type="date" id="falla" required />
    <label htmlFor="descripcion">Descripción de la Falla</label>
    <textarea id="descripcion" placeholder="Describe la falla con el mayor detalle posible..." rows={4} required defaultValue={""} />
    <label>Prioridad</label>
    <div className="prioridad">
      <label><input type="radio" name="prioridad" defaultValue="baja" /> Baja</label>
      <label><input type="radio" name="prioridad" defaultValue="alta" /> Alta</label>
      <label><input type="radio" name="prioridad" defaultValue="critica" /> Crítica</label>
    </div>
    <label htmlFor="archivo">Adjuntar evidencia</label>
    <div className="upload-area">
      <p>Arrastre y suelte archivos aquí o haga clic para seleccionar</p>
      <p className="format">Formatos permitidos: JPG, PNG, MP4, PDF (máx. 5 archivos, 10 MB por archivo)</p>
      <input type="file" id="archivo" multiple />
    </div>
    <div className="buttons">
      <button type="reset" className="cancel">Cancelar</button>
      <button type="submit" className="submit">Reportar Falla</button>
    </div>
  </form>
</div>
</div>

  )
}
