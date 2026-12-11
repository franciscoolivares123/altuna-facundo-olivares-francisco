import { Router } from 'express'
import { requireAuth } from '../../middleware/auth.js'
import { requireAdmin } from '../../middleware/admin.js'
import * as usuarios from '../../services/usuario.service.js'
import { db } from '../../config/database.js'
const router=Router()
router.use(requireAuth,requireAdmin)
router.get('/resumen',async(_req,res)=>res.json({
  usuarios:await db.collection('usuarios').countDocuments(),
  videojuegos:await db.collection('videojuegos').countDocuments({eliminado:{$ne:true}}),
  jugadores:await db.collection('jugadores').countDocuments()
}))
router.get('/usuarios',async(_req,res)=>res.json(await usuarios.listarUsuarios()))
router.post('/usuarios',async(req,res)=>res.status(201).json(await usuarios.crearUsuarioAdmin(req.body)))
router.put('/usuarios/:id',async(req,res)=>res.json(await usuarios.editarUsuarioAdmin(req.params.id,req.body,req.usuario.id)))
router.delete('/usuarios/:id',async(req,res)=>{await usuarios.eliminarUsuarioAdmin(req.params.id,req.usuario.id);res.status(204).end()})
export default router
