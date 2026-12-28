// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const assert=require('node:assert/strict')
const source=require('esbuild').buildSync({entryPoints:['scripts/typography.js'],platform:'node',bundle:true,write:false}).outputFiles[0].text
const mod={exports:{}}
new Function('module',source)(mod)
const {layout,typography}=mod.exports
const text=[]
const ctx={save(){},restore(){},fillRect(){},beginPath(){},roundRect(){},fill(){},
 measureText(t){return {width:[...t].length*28}},fillText(t,x,y){text.push([t,x,y,this.fillStyle])}}
assert.deepEqual(layout(ctx,'abcdefgh',84),['abc','def','gh'])
const doc={speakerColors:{Ari:'#000000'}}
const s={start:0,end:30,speaker:'Ari',caption:'Pagi cerah',typography:{mode:'highlight'},letterbox:{height:.2}}
typography(ctx,doc,s,29)
assert.equal(text.at(-1)[3],'#ffffff')
assert.ok(text.every(([,x,y])=>x>=58&&y<1536))
s.typography.mode='type'
s.caption='e\u0301lan'
typography(ctx,doc,s,0)
assert.equal(text.at(-1)[0],'e\u0301')
typography(ctx,doc,s,29)
assert.equal(text.at(-1)[0],s.caption)
console.log('Wrapping, contrast, safe area and typing OK')
