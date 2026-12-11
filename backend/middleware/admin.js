/** Permite operaciones administrativas solo a usuarios con rol confirmado en MongoDB. */
export function requireAdmin(req,res,next) {
  if(req.usuario?.rol !== 'admin') return res.status(403).json({mensaje:'Solo administradores pueden realizar esta acción.'})
  next()
}
