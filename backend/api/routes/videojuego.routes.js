import { Router } from 'express'
import { requireAuth } from '../../middleware/auth.js'
import { requireAdmin } from '../../middleware/admin.js'
import * as controller from '../controllers/videojuego.controller.js'
const router = Router()
router.get('/', controller.listar)
router.get('/:id', controller.obtener)
router.post('/', requireAuth, requireAdmin, controller.crear)
router.put('/:id', requireAuth, requireAdmin, controller.reemplazar)
router.delete('/:id', requireAuth, requireAdmin, controller.eliminar)
export default router
