// import {baseDatos} from "../base_datos"
import { useState, useEffect } from 'react'

export default function Activos() {
  const [datos, setDatos] = useState([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [idEditar, setIdEditar] = useState(null);
  const [nuevoActivo, setNuevoActivo] = useState({
    nombreActivo: "",
    ubicacion: "",
    estado: "Activo"
  });

  const obtenerActivos = () => {
    fetch("http://localhost:5000/activos")
      .then((res) => res.json())
      .then((data) => setDatos(data))
      .catch((error) => console.error("Error fetching data:", error));
  };

  useEffect(() => {
    obtenerActivos();
  }, []);

  const resetForm = () => {
    setNuevoActivo({ nombreActivo: "", ubicacion: "", estado: "Activo" });
    setModoEdicion(false);
    setIdEditar(null);
    setMostrarForm(false);
  };

  const guardar = async () => {
    if (!nuevoActivo.nombreActivo.trim() || !nuevoActivo.ubicacion.trim())
      return alert("Por favor, completa todos los campos");

    const url = modoEdicion
      ? `http://localhost:5000/activos/${idEditar}`
      : "http://localhost:5000/activos";

    const method = modoEdicion ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoActivo)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Error en la petición");
      }

      await obtenerActivos();
      resetForm();
    } catch (error) {
      console.error(error);
      alert("Error al guardar: " + error.message);
    }
  };

  const editar = (activo) => {
    setNuevoActivo({
      nombreActivo: activo.nombreActivo,
      ubicacion: activo.ubicacion,
      estado: activo.estado
    });
    setModoEdicion(true);
    setIdEditar(activo.id);
    setMostrarForm(true);
  };

  const eliminar = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este activo?")) return;

    try {
      const res = await fetch(`http://localhost:5000/activos/${id}`, {
        method: "DELETE"
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Error al eliminar");
      }

      await obtenerActivos();
    } catch (error) {
      console.error(error);
      alert("Error al eliminar: " + error.message);
    }
  };

  return (
    <>
      <h2 className="mb-3">Activos</h2>
      <button className="btn btn-primary mb-3" onClick={() => { resetForm(); setMostrarForm(true); }}>
        Agregar Activo
      </button>

      {mostrarForm && (
        <div className='card mb-3'>
          <div className='card-body'>
            <h5>{modoEdicion ? "Editar Activo" : "Crear Activo"}</h5>
            <input className='form-control mb-2'
              placeholder='Nombre'
              value={nuevoActivo.nombreActivo}
              onChange={(e) =>
                setNuevoActivo({ ...nuevoActivo, nombreActivo: e.target.value })
              }
            />
            <input className='form-control mb-2'
              placeholder='Ubicacion'
              value={nuevoActivo.ubicacion}
              onChange={(e) =>
                setNuevoActivo({ ...nuevoActivo, ubicacion: e.target.value })
              }
            />
            <select className="form-control mb-2"
              value={nuevoActivo.estado}
              onChange={(e) =>
                setNuevoActivo({ ...nuevoActivo, estado: e.target.value })}
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
            <button className="btn btn-success me-2 btn-sm" onClick={guardar}>
              {modoEdicion ? "Actualizar" : "Guardar"}
            </button>
            <button className="btn btn-secondary btn-sm" onClick={resetForm}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Nombre</th>
            <th scope="col">Estado</th>
            <th scope="col">Ubicacion</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((activo) => (
            <tr key={(activo.id)}>
              <td>{activo.id}</td>
              <td>{activo.nombreActivo}</td>
              <td>{activo.estado}</td>
              <td>{activo.ubicacion}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editar(activo)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => eliminar(activo.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))
          }
        </tbody>
      </table>
    </>
  )
}