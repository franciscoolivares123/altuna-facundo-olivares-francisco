import { client,db } from '../config/database.js'
const email=process.argv[2]?.trim().toLowerCase()
if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error('Uso: npm run admin -- correo@ejemplo.com (registrar primero en la web)')
  process.exit(1)
}
try {
  await client.connect()
  const resultado=await db.collection('usuarios').updateOne({email},{$set:{rol:'admin'}})
  if(!resultado.matchedCount) throw new Error('No existe esa cuenta: primero registrala desde el FrontOffice.')
  console.log('Administrador configurado. Cerrá sesión e ingresá nuevamente.')
} catch(e) { console.error(e.message);process.exitCode=1 }
finally {await client.close()}
