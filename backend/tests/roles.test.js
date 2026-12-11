import test from 'node:test'
import assert from 'node:assert/strict'
import { requireAdmin } from '../middleware/admin.js'
function fakeReq(rol){return {usuario:{rol}}}
function fakeRes(){return {statusCode:200,body:null,status(c){this.statusCode=c;return this},json(b){this.body=b;return this}}}
test('permite el rol admin',()=>{let siguiente=false;requireAdmin(fakeReq('admin'),fakeRes(),()=>{siguiente=true});assert.equal(siguiente,true)})
test('rechaza usuarios comunes con HTTP 403',()=>{const res=fakeRes();let siguiente=false;requireAdmin(fakeReq('usuario'),res,()=>{siguiente=true});assert.equal(res.statusCode,403);assert.equal(siguiente,false)})
test('rechaza acceso sin usuario',()=>{const res=fakeRes();requireAdmin({},res,()=>{});assert.equal(res.statusCode,403)})
