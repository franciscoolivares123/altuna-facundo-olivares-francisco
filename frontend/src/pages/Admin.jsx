import { useEffect,useState } from 'react'
import { Link } from 'react-router-dom'
import { adminApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
/** Vista de administración separada de las vistas públicas. */
export default function Admin(){
  const {token}=useAuth(),[resumen,setResumen]=useState(null),[error,setError]=useState('')
  useEffect(()=>{adminApi.resumen(token).then(setResumen).catch(e=>setError(e.message))},[token])
  return <section className="section"><p className="eyebrow">BACKOFFICE · ADMINISTRACIÓN</p><h1>Panel de administración</h1><p>Gestioná el contenido y las cuentas desde un mismo lugar.</p>
    {error&&<p className="error" role="alert">{error}</p>}{!resumen&&!error&&<p role="status">Cargando estadísticas…</p>}
    {resumen&&<div className="dashboard-stats">{Object.entries(resumen).map(([nombre,cantidad])=><article className="panel" key={nombre}><p>{nombre.toUpperCase()}</p><strong>{cantidad}</strong></article>)}</div>}
    <div className="dashboard-actions"><Link className="btn" to="/videojuegos/nuevo">Agregar videojuego</Link><Link className="btn secondary" to="/jugadores/nuevo">Agregar jugador</Link><Link className="btn secondary" to="/admin/usuarios">Administrar usuarios</Link><Link className="btn secondary" to="/">Ver catálogo público</Link><Link className="btn secondary" to="/jugadores">Ver jugadores</Link></div>
  </section>
}
