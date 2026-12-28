// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const segmenter=new Intl.Segmenter('id',{granularity:'grapheme'})
const chars=text=>Array.from(segmenter.segment(text),x=>x.segment)
export function layout(ctx,text,width){
 const lines=['']
 for(const word of text.trim().split(/\s+/)){
  const next=(lines.at(-1)+' '+word).trim()
  if(ctx.measureText(next).width<=width){lines[lines.length-1]=next;continue}
  if(lines.at(-1))lines.push('')
  for(const c of chars(word)){
   if(lines.at(-1)&&ctx.measureText(lines.at(-1)+c).width>width)lines.push('')
   lines[lines.length-1]+=c
  }
 }
 return lines
}
export function typography(ctx,doc,s,f){
 const o=s.typography,colors=doc.speakerColors??{}
 const cue=doc.subtitles?doc.subtitles.find(c=>f>=c.start&&f<c.end):{text:s.caption,start:s.start,end:s.end}
 const who=cue?.speaker??s.speaker
 const accent=Object.hasOwn(colors,who)?colors[who]:'#ffcd58'
 const luminance=accent.slice(1).match(/../g).reduce((n,c,i)=>{
  const v=parseInt(c,16)/255
  return n+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
 },0)
 const ink=luminance>.179?'#000000':'#ffffff'
 const margin=Math.max(108,1920*(s.letterbox?.height??0)+26)
 let top=margin,bottom=Math.min(1920-margin,s.demoLabel?1635:1760)
 ctx.save()
 ctx.textAlign='left';ctx.textBaseline='middle'
 function box(x,y,w,h){
  ctx.fillStyle='#101c30ed';ctx.beginPath();ctx.roundRect(x,y,w,h,24);ctx.fill()
 }
 if(o.location){
  ctx.font='bold 39px sans-serif'
  const w=Math.min(895,ctx.measureText(o.location).width)
  box(58,top,w+70,76)
  ctx.fillStyle='#ffce61';ctx.beginPath();ctx.arc(89,top+38,9,0,2*Math.PI);ctx.fill()
  ctx.fillStyle='#ffffff';ctx.fillText(o.location,111,top+39,895)
  top+=95
 }
 if(o.title){
  let size=94,lines
  do{
   ctx.font='bold '+size+'px sans-serif'
   lines=layout(ctx,o.title,870)
   if(lines.length<=3||size<=38)break
   size-=4
  }while(true)
  const step=size*1.2,h=lines.length*step+82
  if(!s.actors.length&&!cue?.text&&!o.name)top=Math.max(top,900-h/2)
  const p=Math.min(1,(f-s.start+1)/Math.min(10,s.end-s.start))
  ctx.save();ctx.globalAlpha=p;ctx.translate(0,25*(1-p))
  box(58,top,964,h)
  ctx.fillStyle=accent;ctx.fillRect(454,top+25,172,8)
  ctx.fillStyle='#fff5d4';ctx.textAlign='center'
  lines.forEach((l,i)=>ctx.fillText(l,540,top+50+(i+.5)*step,870))
  ctx.restore()
 }
 if(cue?.text?.trim()){
  let size=58,lines
  do{
   ctx.font='bold '+size+'px sans-serif'
   lines=layout(ctx,cue.text,886)
   if(lines.length<=3||size<=34)break
   size-=2
  }while(true)
  const step=size*1.32
  bottom-=step*lines.length+38
  box(58,bottom,964,step*lines.length+38)
  const words=lines.flatMap(l=>l.split(' '))
  const ratio=(f-cue.start)/Math.max(1,cue.end-cue.start-1)
  const active=Math.min(words.length-1,Math.floor(ratio*words.length))
  let left=Math.ceil(Math.min(1,(f-cue.start+1)/Math.max(1,.8*(cue.end-cue.start)))*words.reduce((n,w)=>n+chars(w).length,0))
  let index=0
  lines.forEach((l,j)=>{
   let x=540-ctx.measureText(l).width/2
   for(const word of l.split(' ')){
    const units=chars(word),y=bottom+19+(j+.5)*step
    const hot=o.mode==='highlight'&&index===active
    const w=ctx.measureText(word).width
    if(hot){ctx.fillStyle=accent;ctx.beginPath();ctx.roundRect(x-6,y-step*.46,w+12,step*.92,10);ctx.fill()}
    ctx.fillStyle=hot?ink:'#ffffff'
    ctx.fillText(o.mode==='type'?units.slice(0,Math.max(0,left)).join(''):word,x,y)
    x+=w+ctx.measureText(' ').width;left-=units.length;index++
   }
  })
  ctx.fillStyle=accent;ctx.fillRect(78,bottom+20,6,step*lines.length)
  bottom-=12
 }
 if(o.name){
  ctx.font='bold 43px sans-serif'
  const w=Math.min(890,ctx.measureText(o.name).width)
  ctx.fillStyle=accent;ctx.beginPath();ctx.roundRect(58,bottom-80,w+64,80,22);ctx.fill()
  ctx.fillStyle=ink;ctx.fillText(o.name,90,bottom-39,890)
 }
 ctx.restore()
}
