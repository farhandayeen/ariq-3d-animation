// Apache-2.0 • Farhan Ariq Fedayeen
const T=require('three'),assert=require('node:assert/strict')
const src=require('esbuild').buildSync({entryPoints:['scripts/visual.js'],platform:'node',bundle:true,external:['three'],write:false}).outputFiles[0].text
const mod={exports:{}}
new Function('module','require',src)(mod,require)
const {validate}=mod.exports
const scene=new T.Scene(),world=new T.Scene(),root=new T.Group()
scene.add(root)
const torso=new T.Mesh(new T.BoxGeometry(1,2,1),new T.MeshStandardMaterial())
root.add(torso);torso.position.y=1;torso.userData.body=true
const cam=new T.PerspectiveCamera(32,9/16,.03,25)
cam.position.set(0,1,9);cam.updateMatrixWorld()
const run=()=>validate(scene,world,cam,{actors:[{action:'idle'}]})
run()
root.position.y=.25
assert.throws(run,/melayang/)
root.position.set(1.3,0,0)
assert.throws(run,/terpotong/)
root.position.x=0
const prop=torso.clone()
prop.userData={custom:true};world.add(prop)
assert.throws(run,/menembus/)
world.remove(prop)
torso.material.userData.finish='fabric'
assert.throws(run,/Tekstur/)
console.log('Visual QA rejected floating, cropping, prop intersection and missing texture fixtures')
