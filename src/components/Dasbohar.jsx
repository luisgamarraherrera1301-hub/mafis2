import React from 'react'
import { Link } from 'react-router-dom'

export default function Dhasboard() {
  return (
    <div>
       <aside className="sidebar">
        <div className="logo">
            <img src="./img/logoSenaNaranja.png" alt="MAFIS Logo"/>
            <span>MAFIS</span>
        </div>
        <nav className="menu">
            <Link classNameName='link' to="/">
            <a href="inicio.html" className="menu-item ">
                <span className="icon"></span>
                <span>Inicio</span>
            </a>
            </Link>
            <a href="#" className="menu-item ">
                <span className="icon"></span>
                <span>Dashboard</span>
            </a>
            <a href="#" className="menu-item">
                <span className="icon"></span>
                <span>Operaciones</span>
            </a>
            <a href="#" className="menu-item">
                <span className="icon"></span>
                <span>Activos y Recursos</span>
            </a>
            <a href="reporte.html" className="menu-item">
                <span className="icon"></span>
                <span>Análisis y Reportes</span>
            </a>
            <a href="#" className="menu-item">
                <span className="icon"></span>
                <span>Administración</span>
            </a>
        </nav>
    </aside>

    <main className="main-content">
    
        <header className="header">
            <div className="connection-status">
                <span className="status-indicator"></span>
                <div>
                    <div className="status-title">Conectado</div>
                    <div className="status-subtitle">Conexión estable</div>
                </div>
            </div>
            <div className="user-info">
                <span>Bienvenido, <strong>Jair Atencio Martinez</strong></span>
                <a href="#" className="config-link">⚙️ Configuración</a>
                <a href="index.html" className="logout-link">🚪 Salir</a>
            </div>
        </header>

       
        <section className="welcome-section">
            <div className="welcome-header">
                <div>
                    <h1>¡Hola, Jose!</h1>
                    <p>Aquí tienes un resumen de tu sistema MAFIS</p>
                </div>
                <a href="./reporte.html">
                    <button className="btn-report">Reportar Falla</button>
                </a>
            </div>
            
            <div className="time-filters">
                <span className="filter-label">Período de análisis:</span>
                <button className="time-btn active">24 horas</button>
                <button className="time-btn">7 días</button>
                <button className="time-btn">30 días</button>
                <button className="time-btn">3 meses</button>
            </div>
        </section>

        <section className="system-status">
            <div className="section-header">
                <h2>Estado General del Sistema</h2>
                <div className="update-time">
                    <span className="update-indicator"></span>
                    <span>Actualizado hace 0 min</span>
                </div>
            </div>

           
            <div className="indicators-section">
                <div className="indicators-header">
                    <h3>Indicadores Críticos</h3>
                    <span className="realtime-badge">⏱️ Tiempo real</span>
                </div>

                <div className="indicators-grid">
               
                    <div className="indicator-card">
                        <div className="indicator-icon red">🛑</div>
                        <div className="indicator-content">
                            <div className="indicator-title">Órdenes Vencidas</div>
                            <div className="indicator-value">0</div>
                            <div className="indicator-description">Requieren atención inmediata</div>
                            <span className="badge badge-normal">Normal</span>
                        </div>
                    </div>

             
                    <div className="indicator-card">
                        <div className="indicator-icon yellow">⏰</div>
                        <div className="indicator-content">
                            <div className="indicator-title">Vencen en 24h</div>
                            <div className="indicator-value">7</div>
                            <div className="indicator-description">Próximas a vencer</div>
                            <span className="badge badge-critical">Crítico</span>
                        </div>
                    </div>

                    <div className="indicator-card">
                        <div className="indicator-icon orange">📦</div>
                        <div className="indicator-content">
                            <div className="indicator-title">Stock Crítico</div>
                            <div className="indicator-value">0</div>
                            <div className="indicator-description">Repuestos bajo mínimo</div>
                            <span className="badge badge-normal">Normal</span>
                        </div>
                    </div>

  
                    <div className="indicator-card">
                        <div className="indicator-icon green">✓</div>
                        <div className="indicator-content">
                            <div className="indicator-title">Cumplimiento</div>
                            <div className="indicator-value">90.9%</div>
                            <div className="indicator-description">Mantenimiento preventivo</div>
                            <span className="badge badge-normal">Normal</span>
                        </div>
                    </div>
                </div>

                <div className="last-update">
                    Última actualización: 14:29:38
                </div>
            </div>

            <div className="metrics-section">
                <h3>Métricas del Sistema</h3>
    
            </div>
        </section>
    </main>
    </div>
  )
}
