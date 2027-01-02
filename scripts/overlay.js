// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
export function sky(ctx,s,t,fx){
 const wash=color=>{if(color){ctx.fillStyle=color;ctx.fillRect(0,0,1080,1920)}}
 wash({night:fx?'#17205850':'#0a144682',morning:'#fff1b122',evening:'#ea652636'}[s.time])
 wash({rain:'#29456444',cloudy:'#54586c40',fog:'#d8e5ec38'}[s.weather])
 const rain=s.weather==='rain'
 if(!rain&&s.weather!=='snow')return
 ctx.fillStyle='#edfbffac'
 for(let i=0;i<163;i++){
  const x=(i*317+2050+76*Math.sin(t+i*8))%1080,y=(i*743+t*(rain?1260:156)+i*i)%1980-30
  if(rain)ctx.fillRect(x,y,2,22)
  else{ctx.beginPath();ctx.arc(x,y,3+i%5,0,2*Math.PI);ctx.fill()}
 }
}
export function subtitle(ctx,text){
 ctx.save()
 ctx.translate(519,0);ctx.scale(1.16,1)
 ctx.font='56px Anton';ctx.textAlign='center';ctx.lineJoin='round'
 const lines=['']
 for(const w of text.toUpperCase().split(/\s+/)){
  const line=(lines.at(-1)+' '+w).trim()
  if(lines.at(-1)&&ctx.measureText(line).width>800)lines.push(w)
  else lines[lines.length-1]=line
 }
 ctx.strokeStyle='#201716';ctx.lineWidth=3.6;ctx.fillStyle='white'
 lines.forEach((l,i)=>{
  const y=1557-68*(lines.length-1-i)
  ctx.shadowColor='#190f0ce0';ctx.shadowBlur=7*ctx.getTransform().a;ctx.shadowOffsetY=3*ctx.getTransform().a
  ctx.strokeText(l,0,y,800);ctx.shadowColor='transparent';ctx.fillText(l,0,y,800)
 })
 ctx.restore()
}

export function ronaSubtitle(ctx,text,speaker){
 ctx.save()
 ctx.textAlign='center'
 ctx.lineJoin='round'
 const x=540,bottom=1556,width=900
 ctx.font='53px Anton'
 const lines=['']
 for(const word of text.toLocaleUpperCase('id').trim().split(/\s+/)){
  const line=(lines.at(-1)+' '+word).trim()
  if(lines.at(-1)&&ctx.measureText(line).width>width)lines.push(word)
  else lines[lines.length-1]=line
 }
 const top=bottom-60*(lines.length-1)
 ctx.lineWidth=5
 ctx.strokeStyle='#252025'
 ctx.fillStyle='#fffdf6'
 ctx.shadowColor='#211914a8'
 ctx.shadowBlur=2
 ctx.shadowOffsetY=2.5
 lines.forEach((line,index)=>{
  ctx.strokeText(line,x,top+60*index,width)
  ctx.fillText(line,x,top+60*index,width)
 })
 if(speaker){
  const label=speaker.toLocaleUpperCase('id')
  ctx.font='23px Anton'
  ctx.letterSpacing='3px'
  ctx.fillStyle='#f1cc7f'
  ctx.strokeStyle='#30251d'
  ctx.lineWidth=2.8
  ctx.strokeText(label,x,top-58,width)
  ctx.fillText(label,x,top-58,width)
 }
 ctx.restore()
}

export function chatBubble(ctx,a,u){
 if(!['readWA','replyWA'].includes(a?.action))return
 ctx.save()
 ctx.font='bold 44px sans-serif';ctx.textAlign='left'
 function bubble(x,y,text,color){
  const w=Math.min(735,ctx.measureText(text).width+82)
  ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,95,32);ctx.fill()
  ctx.fillStyle='#164238';ctx.fillText(text,x+41,y+63,653)
 }
 bubble(85,81,a.message||'Pesan masuk','#fafffb')
 if(a.action==='replyWA'){
  const text=u>.68?a.reply||'Terkirim ✓✓':'.'.repeat(1+Math.floor(u*12)%3)
  bubble(994-Math.min(735,ctx.measureText(text).width+82),190,text,'#b7f4c3')
 }
 ctx.restore()
}
