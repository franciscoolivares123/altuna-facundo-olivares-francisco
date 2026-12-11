import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
/** Ruta privada específica del BackOffice. El backend vuelve a verificar el rol. */
export default function AdminRoute(){
  const {usuario,cargando}=useAuth()
  if(cargando)return <p role="status">Validando permisos…</p>
  return usuario?.rol==='admin'?<Outlet/>:<Navigate to="/" replace/>
}
