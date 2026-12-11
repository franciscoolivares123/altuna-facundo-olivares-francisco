import bcrypt from 'bcryptjs'
import { db } from '../config/database.js'
import { ObjectId } from 'mongodb'
import { errorHttp } from '../utils/validation.js'
const collection = db.collection('usuarios')
const publico = u => ({ id:String(u._id), nombre:u.nombre, email:u.email, rol:u.rol === 'admin' ? 'admin' : 'usuario' })
export async function registrar(datos) {
  const nombre = typeof datos?.nombre === 'string' ? datos.nombre.trim() : ''
  const email = typeof datos?.email === 'string' ? datos.email.trim().toLowerCase() : ''
  const password = datos?.password
  if (nombre.length < 2 || nombre.length > 100) throw errorHttp(400, 'El nombre debe tener entre 2 y 100 caracteres.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) throw errorHttp(400, 'Ingresá un correo válido.')
  if (typeof password !== 'string' || password.length < 8 || password.length > 72) throw errorHttp(400, 'La contraseña debe tener entre 8 y 72 caracteres.')
  if (await collection.findOne({ email })) throw errorHttp(409, 'El correo ya está registrado.')
  const passwordHash = await bcrypt.hash(password, 12)
  try {
    const { insertedId } = await collection.insertOne({ nombre, email, passwordHash, rol:'usuario', creado: new Date() })
    return { id: String(insertedId), nombre, email, rol:'usuario' }
  } catch (e) {
    if (e.code === 11000) throw errorHttp(409, 'El correo ya está registrado.')
    throw e
  }
}
export async function ingresar(datos) {
  const email = typeof datos?.email === 'string' ? datos.email.trim().toLowerCase() : ''
  const usuario = await collection.findOne({ email })
  if (!usuario || typeof datos?.password !== 'string' || !(await bcrypt.compare(datos.password, usuario.passwordHash))) throw errorHttp(401, 'Correo o contraseña incorrectos.')
  return publico(usuario)
}
export async function buscarPublicoPorId(id) {
  if (typeof id !== 'string' || !/^[a-f0-9]{24}$/i.test(id)) return null
  const usuario = await collection.findOne({ _id: new ObjectId(id) }, { projection: { nombre: 1, email: 1, rol: 1 } })
  return usuario ? publico(usuario) : null
}
export async function prepararUsuarios() { await collection.createIndex({ email: 1 }, { unique: true }) }

/** Listado seguro para el BackOffice; nunca devuelve hashes. */
export async function listarUsuarios() {
  const lista = await collection.find({}, {projection:{nombre:1,email:1,rol:1,creado:1}}).sort({creado:-1}).toArray()
  return lista.map(u=>({...publico(u), creado:u.creado}))
}
/** Validación compartida para altas y modificaciones administrativas. */
function normalizarDatos(datos, edicion=false) {
  if(!datos || typeof datos !== 'object' || Array.isArray(datos)) throw errorHttp(400,'Datos inválidos.')
  const keys = edicion ? ['nombre','email','password','rol'] : ['nombre','email','password','rol']
  if(Object.keys(datos).some(k=>!keys.includes(k))) throw errorHttp(400,'Campos no permitidos.')
  const nombre = typeof datos.nombre === 'string' ? datos.nombre.trim() : ''
  const email = typeof datos.email === 'string' ? datos.email.trim().toLowerCase() : ''
  if(nombre.length < 2 || nombre.length > 100) throw errorHttp(400,'El nombre debe tener entre 2 y 100 caracteres.')
  if(email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw errorHttp(400,'Correo inválido.')
  if(!['admin','usuario'].includes(datos.rol)) throw errorHttp(400,'Rol inválido.')
  if(!edicion || datos.password) {
    if(typeof datos.password !== 'string' || datos.password.length < 8 || datos.password.length > 72) throw errorHttp(400,'Contraseña de 8 a 72 caracteres.')
  }
  return { nombre,email,rol:datos.rol }
}
function idSeguro(id) {
  if(typeof id !== 'string' || !/^[a-f0-9]{24}$/i.test(id)) throw errorHttp(400,'ID inválido.')
  return new ObjectId(id)
}
export async function crearUsuarioAdmin(datos) {
  const base=normalizarDatos(datos)
  const passwordHash=await bcrypt.hash(datos.password,12)
  try {
    const resultado=await collection.insertOne({...base,passwordHash,creado:new Date()})
    return {id:String(resultado.insertedId),...base}
  } catch(e) { if(e.code===11000) throw errorHttp(409,'Correo ya registrado.'); throw e }
}
export async function editarUsuarioAdmin(id,datos,adminId) {
  const base=normalizarDatos(datos,true)
  if(id===adminId && base.rol!=='admin') throw errorHttp(400,'No podés quitarte el permiso de administrador.')
  if(datos.password) base.passwordHash=await bcrypt.hash(datos.password,12)
  try {
    const r=await collection.updateOne({_id:idSeguro(id)},{$set:base})
    if(!r.matchedCount) throw errorHttp(404,'Usuario no encontrado.')
  } catch(e) { if(e.code===11000) throw errorHttp(409,'Correo ya registrado.'); throw e }
  return buscarPublicoPorId(id)
}
export async function eliminarUsuarioAdmin(id,adminId) {
  if(id===adminId) throw errorHttp(400,'No podés eliminar tu propia cuenta administradora.')
  const r=await collection.deleteOne({_id:idSeguro(id)})
  if(!r.deletedCount) throw errorHttp(404,'Usuario no encontrado.')
}
