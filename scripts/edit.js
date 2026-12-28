// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
export const ease=x=>x*x*(3-2*x)
export function progress(s,f){
 const n=s.transition?.frames
 return n?ease(Math.max(0,Math.min(1,(f-s.start)/(n-1)))):1
}
// Hold the outgoing clean plate. Never sample a caption or another transition.
export function editor(screen){
 const previous=screen.cloneNode(),incoming=screen.cloneNode()
 let cached=-1
 const copy=canvas=>canvas.getContext('2d').drawImage(screen,0,0)
 function prepare(s,f,raw){
  if(progress(s,f)<1&&cached!==s.start){
   raw(s.start-1)
   copy(previous)
   cached=s.start
  }
 }
 function draw(ctx,s,f){
  const p=progress(s,f),o=s.transition,w=screen.width,h=screen.height
  ctx.save()
  ctx.resetTransform()
  if(p<1){
   const type=o.type
   const image=(canvas,scale=1)=>ctx.drawImage(canvas,w*(1-scale)/2,h*(1-scale)/2,w*scale,h*scale)
   if(type==='dissolve'){
    ctx.globalAlpha=1-p
    image(previous)
   }else if(type==='fade'||type==='flash'){
    if(p<.5)image(previous)
    ctx.fillStyle=o.color??(type==='fade'?'#000000':'#fff5dc')
    ctx.globalAlpha=type==='fade'?1-Math.abs(2*p-1):.92*Math.exp(-55*(p-.5)**2)*4*p*(1-p)
    ctx.fillRect(0,0,w,h)
   }else{
    copy(incoming)
    const dir=o.direction??'left'
    const dx=dir==='left'?-1:dir==='right'?1:0,dy=dir==='up'?-1:dir==='down'?1:0
    const x=Math.round(dx*p*w),y=Math.round(dy*p*h)
    if(type==='slide'){
     ctx.drawImage(previous,x,y)
     ctx.drawImage(incoming,x-dx*w,y-dy*h)
    }else if(type==='zoom'){
     image(previous,1+.36*p)
     ctx.globalAlpha=p
     image(incoming,1+.24*(1-p))
    }else{
     image(previous)
     ctx.beginPath()
     if(type==='iris')ctx.arc(w/2,h/2,p*Math.hypot(w,h)/2,0,Math.PI*2)
     else ctx.rect(dx<0?w+x:0,dy<0?h+y:0,dx?Math.abs(x):w,dy?Math.abs(y):h)
     ctx.clip()
     image(incoming)
    }
   }
  }
  ctx.restore()
  if(s.letterbox){
   const b=s.letterbox
   const size=Math.round(h*b.height*ease(Math.min(1,(f-s.start)/b.frames,(s.end-1-f)/b.frames)))
   ctx.save();ctx.resetTransform();ctx.fillStyle=b.color??'#000000'
   ctx.fillRect(0,0,w,size);ctx.fillRect(0,h-size,w,size);ctx.restore()
  }
 }
 return {prepare,draw}
}
