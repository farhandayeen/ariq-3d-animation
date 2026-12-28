// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const assert=require('node:assert/strict')
const src=require('esbuild').buildSync({entryPoints:['scripts/edit.js'],platform:'node',bundle:true,write:false}).outputFiles[0].text
const mod={exports:{}}
new Function('module',src)(mod)
const {editor,progress}=mod.exports
const ctx={save(){},restore(){},resetTransform(){},drawImage(){},fillRect(){}}
const canvas={width:360,height:640,cloneNode(){return this},getContext(){return ctx}}
const fx=editor(canvas)
const s={start:100,end:130,transition:{type:'dissolve',frames:11}}
const calls=[]
for(const i of [110,105,100,102,129])fx.prepare(s,i,f=>calls.push(f))
assert.deepEqual(calls,[99])
assert.equal(progress(s,100),0)
assert.equal(progress(s,105),.5)
assert.equal(progress(s,110),1)
fx.draw(ctx,s,105)
assert.equal(ctx.globalAlpha,.5)
const bars=[]
ctx.fillRect=(x,y,w,h)=>bars.push(h)
const b={start:0,end:30,letterbox:{height:.1,frames:5}}
for(const i of [0,5,24,29])fx.draw(ctx,b,i)
assert.deepEqual(bars,[0,0,64,64,64,64,0,0])
console.log('Transition timing, caching and letterbox endpoints OK')
