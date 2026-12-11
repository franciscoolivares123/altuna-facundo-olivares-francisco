import { useEffect,useState } from 'react'
import { Link } from 'react-router-dom'
import { adminApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
const vacio={nombre:'',email:'',password:'',rol:'usuario'}
/** CRUD administrativo de cuentas con validación local y validación independiente del backend. */
export default function AdminUsuarios(){
 const {token,usuario}=useAuth(),[lista,setLista]=useState([]),[form,setForm]=useState(vacio),[editando,setEditando]=useState(null),[busy,setBusy]=useState(false),[loading,setLoading]=useState(true),[error,setError]=useState(''),[mensaje,setMensaje]=useState('')
 async function cargar(){setLoading(true);try{setLista(await adminApi.usuarios(token))}catch(e){setError(e.message)}finally{setLoading(false)}}
 useEffect(()=>{cargar()},[token])
 function comenzar(u){setEditando(u.id);setForm({nombre:u.nombre,email:u.email,password:'',rol:u.rol});setError('');setMensaje('')}
 function limpiar(){setEditando(null);setForm(vacio)}
 async function guardar(e){e.preventDefault();setError('');setMensaje('')
  if(form.nombre.trim().length<2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))return setError('Ingresá nombre y correo válidos.')
  if(!editando && form.password.length<8)return setError('La contraseña necesita al menos 8 caracteres.')
  if(editando && form.password && form.password.length<8)return setError('La contraseña nueva necesita al menos 8 caracteres.')
  setBusy(true);try{if(editando)await adminApi.editarUsuario(editando,form,token);else await adminApi.crearUsuario(form,token);await cargar();limpiar();setMensaje('Usuario guardado correctamente.')}catch(e){setError(e.message)}finally{setBusy(false)}
 }
 async function borrar(u){if(!window.confirm(`¿Eliminar la cuenta de ${u.nombre}?`))return;setBusy(true);setError('');setMensaje('');try{await adminApi.eliminarUsuario(u.id,token);await cargar();setMensaje('Cuenta eliminada.')}catch(e){setError(e.message)}finally{setBusy(false)}}
 return <section className="section"><Link to="/admin">← Volver al panel</Link><p className="eyebrow">BACKOFFICE</p><h1>Administrar usuarios</h1><p>Crear, consultar, editar y eliminar cuentas. No se muestran contraseñas.</p>
 {error&&<p className="error" role="alert">{error}</p>}{mensaje&&<p className="empty" role="status">{mensaje}</p>}
 <div className="admin-grid"><section className="panel"><h2>{editando?'Editar cuenta':'Nueva cuenta'}</h2><form className="form" onSubmit={guardar}><label>Nombre<input required minLength="2" maxLength="100" value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})}/></label><label>Correo<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>{editando?'Contraseña nueva (opcional)':'Contraseña'}<input type="password" minLength="8" required={!editando} value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label><label>Rol<select value={form.rol} onChange={e=>setForm({...form,rol:e.target.value})}><option value="usuario">Usuario</option><option value="admin">Administrador</option></select></label><div className="actions"><button className="btn" disabled={busy}>{busy?'Guardando…':'Guardar'}</button>{editando&&<button className="btn secondary" type="button" onClick={limpiar}>Cancelar</button>}</div></form></section>
 <section className="panel"><h2>Usuarios registrados</h2>{loading&&<p role="status">Cargando…</p>}<div className="user-list">{lista.map(u=><article className="user-row" key={u.id}><div><strong>{u.nombre}</strong><p>{u.email}</p><small>{u.rol==='admin'?'Administrador':'Usuario'}</small></div><div className="actions"><button className="btn secondary" onClick={()=>comenzar(u)} disabled={busy}>Editar</button><button className="btn danger" onClick={()=>borrar(u)} disabled={busy||u.id===usuario.id}>Eliminar</button></div></article>)}</div>{!loading&&!lista.length&&<p>No hay usuarios.</p>}</section></div></section>
}
