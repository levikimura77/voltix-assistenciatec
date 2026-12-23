const $ = s => document.querySelector(s)
const all = s => document.querySelectorAll(s)
const paths = {
 search:'M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 down:'M12 4v16m-7-7 7 7 7-7', pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6',close:'M6 6l12 12M6 18 18 6',menu:'M3 6h18M3 12h18M3 18h18',
 arrow:'M5 19 19 5M6 5h13v13',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6',
 tool:'M21 6a6 6 0 0 1-7 8L6 22l-4-4 8-8a6 6 0 0 1 8-7l-4 4 3 3Z'
}
function icon(name){
 return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'
}
all('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const devices = [
 ['Celulares',[
 ['iPhone 16','iPhone 16 ultramarino, vista traseira-1.png'],
 ['Galaxy S24 Ultra','Galaxy S24 Ultra em titânio violeta-2.png'],
 ['iPhone 15 Pro','iPhone 15 Pro em titânio natural-3.png'],
 ['Xiaomi 14','Xiaomi 14 verde-jade com câmera Leica-4.png'],
 ['Motorola Edge 50 Fusion','Motorola Edge 50 Fusion rosa premium-5.png']
 ],['Troca de tela e bateria','Reparo de câmeras e conectores de carga','Recuperação de placa e tratamento de oxidação']],
 ['Videogames',[['PlayStation 5','ps5'],['Xbox Series X','xbox-x'],['Xbox Series S','xbox-s']],
 ['Troca da porta HDMI','Limpeza interna e revisão do resfriamento','Reparo de controles e fontes de alimentação']],
 ['Computadores',[['MacBook Air','macbook'],['Dell XPS','dell'],['Lenovo ThinkPad','lenovo'],['ASUS ROG','asus'],['HP Pavilion','hp']],
 ['Instalação de SSD e expansão de memória','Troca de teclado, tela e bateria','Limpeza e manutenção do sistema de refrigeração']],
 ['Televisões',[['Samsung QLED','samsung'],['LG OLED','lg'],['TCL','tcl'],['Sony Bravia','sony'],['Philips','philips']],
 ['Troca das barras de LED','Reparo de placas e fontes','Correção de falhas de imagem, som e HDMI']]
]
const imageFolders=['celulares','videogames','computadores','televisoes']
function src(group,index){
 const file=devices[group][1][index][1]
 return 'imagens/'+imageFolders[group]+'/'+file+(file.endsWith('.png')?'':'.png')
}
const details=$('#details')
let current=0, category=0, model=0
function drawModel(n){
 const list=devices[category][1]
 model=(n+list.length)%list.length
 $('figure img').src=src(category,model)
 $('figcaption').textContent=list[model][0]+' · '+(model+1)+'/'+list.length
}
devices.forEach(([name,list,services],i)=>{
 const card=document.createElement('button')
 card.innerHTML='<strong>'+name+'</strong>'+icon('arrow')+'<img loading="lazy" alt="" src="'+src(i,[2,0,0,1][i])+'">'
 card.onclick=()=>{
  category=i
  $('#category').textContent=name
  $('#details ul').innerHTML=services.map(s=>'<li>'+s+'</li>').join('')
  drawModel(0)
  details.showModal()
 }
 $('#cards').append(card)
})
const slides=devices.map(([,models],group)=>{
 const frame=document.createElement('div')
 frame.className='frame group'+group+(group===0?' active':'')
 frame.innerHTML=(group?[0]:[1,2,0]).map(i=>'<img draggable="false" alt="" src="'+src(group,i)+'">').join('')
 $('#scene').append(frame)
 return frame
})
function carousel(root,move){
 const el=$(root)
 el.querySelector('.prev').onclick=()=>move(-1)
 el.querySelector('.next').onclick=()=>move(1)
 let start
 el.ontouchstart=e=>start=e.touches[0]
 el.ontouchend=e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY))move(dx<0?1:-1)
  start=null
 }
 el.onkeydown=e=>{
  if(e.key==='ArrowRight')move(1)
  if(e.key==='ArrowLeft')move(-1)
 }
}

carousel('#details',d=>drawModel(model+d))
$('#details a').onclick=()=>{details.close();choose(category)}
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{const r=d.getBoundingClientRect();if(e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()}
})
const orders=new Map([
 ['VX1024',['iPhone 15 Pro','Pronto para retirada','Os testes foram concluídos. Traga seu comprovante à loja.']],
 ['VX1025',['PlayStation 5','Em reparo','Estamos substituindo a porta HDMI. Depois, vamos testar a imagem e o som.']],
 ['VX1026',['Dell XPS','Em diagnóstico','A equipe está verificando a falha de alimentação. Aguarde o orçamento.']]
])
const code=$('#code'), response=$('#response')
all('.track').forEach(button=>button.onclick=()=>{
 code.value=response.textContent=''
 $('#status').showModal()
 code.focus()
})
code.oninput=()=>response.textContent=''
$('#status form').onsubmit=e=>{
 e.preventDefault()
 const order=orders.get(code.value.trim().toUpperCase())
 if(!order){response.textContent='Código não encontrado. Confira o comprovante e tente novamente.';return}
 response.innerHTML='<strong>'+order[0]+' • '+order[1]+'</strong><br>'+order[2]
}
orders.forEach((_,id)=>{
 const b=document.createElement('button')
 b.textContent=id
 b.onclick=()=>{code.value=id;$('#status form').requestSubmit()}
 $('#samples').append(b)
})
const menu=$('.menu')
function toggle(open){
 menu.setAttribute('aria-expanded',open)
 $('nav').classList.toggle('open',open)
 menu.innerHTML=icon(open?'close':'menu')
}
menu.onclick=()=>toggle(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(document.querySelector("nav").classList.contains('open') && !e.composedPath().includes(menu))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function highlight(){
 const links=[...all('nav a')]
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-2 ? links.at(-1) : links.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.4).pop()
 links.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',highlight,{passive:true})
highlight()




const booking=$('#appointment')
const fields=booking.elements
const receipt=$('#receipt')
const key='voltix-visit'
const dateFormat=new Intl.DateTimeFormat('pt-BR',{weekday:'short',day:'2-digit',month:'short',timeZone:'UTC'})
function refreshDays(){
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Recife'})
 const date=new Date(today+'T12:00:00Z')
 fields.day.replaceChildren()
 for(let d=1;d<=30;d++){
  date.setUTCDate(date.getUTCDate()+1)
  const iso=date.toISOString().slice(0,10)
  if(date.getUTCDay() && !['01-01','04-21','05-01','09-07','10-12','11-02','11-15','11-20','12-25'].includes(iso.slice(5)))
   fields.day.add(new Option(dateFormat.format(date),iso))
 }
 refreshHours()
}
function refreshHours(){
 const end=new Date(fields.day.value).getUTCDay()===6?13:18
 fields.hour.replaceChildren()
 for(let i=9;i<end;i++)fields.hour.add(new Option(String(i).padStart(2,'0')+':00'))
}
fields.day.onchange=refreshHours
refreshDays()
function showVisit(){
 booking.hidden=true
 receipt.hidden=false
 $('#receipt p').textContent=fields.device.value+' • '+fields.day.selectedOptions[0].text+' às '+fields.hour.value+' (Recife).'
}
function editVisit(){
 booking.hidden=false
 receipt.hidden=true
}
$('.edit').onclick=editVisit
$('.cancel').onclick=()=>{
 try{localStorage.removeItem(key)}catch{}
 booking.reset()
 refreshDays()
 editVisit()
}
function choose(i){
 if(booking.hidden)return
 fields.device.selectedIndex=i+1
}
fields.problem.oninput=()=>fields.problem.setCustomValidity('')
booking.onsubmit=e=>{
 e.preventDefault()
 if(!fields.problem.value.trim()){
  fields.problem.setCustomValidity('Descreva a falha do aparelho.')
  fields.problem.reportValidity()
  return
 }
 try{localStorage.setItem(key,JSON.stringify([fields.device.value,fields.day.value,fields.hour.value]))}catch{}
 showVisit()
}
try{
 const visit=JSON.parse(localStorage.getItem(key))
 if(visit&&Array.from(fields.day.options).some(o=>o.value===visit[1])){
  fields.device.value=visit[0]
  fields.day.value=visit[1]
  refreshHours()
  fields.hour.value=visit[2]
  showVisit()
 }
}catch{}

const pitches=[
 ['A bateria dura pouco?','Medimos o consumo e testamos o carregador e a porta de carga para descobrir se é hora de trocar a bateria.',3],
 ['O console desliga no meio do jogo?','Verificamos a ventilação, removemos a poeira interna e testamos o console em funcionamento para identificar superaquecimento.',1],
 ['Seu computador ficou lento?','Checamos o armazenamento e o uso de memória. Se houver espaço para uma melhoria, indicamos o SSD ou a memória compatível.',3],
 ['Tem som, mas não tem imagem?','Testamos a iluminação da tela, a fonte e a placa principal para identificar onde o sinal se perde.',2]
]
let pitch=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const promo=$('.promo')
const panels=pitches.map(([title,desc,index],i)=>{
 const copy=document.createElement('div')
 copy.innerHTML='<div class="tag">'+devices[i][0]+'</div><h2>'+title+'</h2><p>'+desc+'</p>'
 const image=document.createElement('img')
 image.alt=''
 image.loading='lazy'
 image.src=src(i,index)
 $('.pitch-copy').append(copy)
 $('.pitch-images').append(image)
 return [copy,image]
})
let promoTimer, promoVisible=false
function schedulePromo(){
 clearTimeout(promoTimer)
 if(promoVisible && !document.hidden && !reduced.matches){
  promoTimer=setTimeout(()=>slide(1),3000)
 }
}
function slide(step){
 pitch=(pitch+step+panels.length)%panels.length
 panels.forEach((pair,i)=>pair.forEach(el=>{
  el.classList.toggle('selected',i===pitch)
  el.setAttribute('aria-hidden',i!==pitch)
 }))
 $('.switch b').textContent='0'+(pitch+1)+' / 04'
 schedulePromo()
}
$('.pitch a').onclick=()=>choose(pitch)
slide(0)
carousel('.promo',slide)
new IntersectionObserver(([entry])=>{
 promoVisible=entry.intersectionRatio>=.35
 schedulePromo()
},{threshold:.35}).observe(promo)
document.addEventListener('visibilitychange',schedulePromo)
reduced.addEventListener('change',schedulePromo)
if(window.gsap && window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger)
 gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
  let timer, visible=false, opening=false
  function schedule(delay=1000){
   clearTimeout(timer)
   if(!visible || opening || document.hidden)return
   timer=setTimeout(()=>{
    slides[current].classList.remove('active')
    current=(current+1)%slides.length
    slides[current].classList.add('active')
    schedule(1400)
   },delay)
  }
  const observer=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   schedule()
  })
  observer.observe($('#scene'))
  const visibility=()=>schedule()
  document.addEventListener('visibilitychange',visibility)
  let splash, intro
  function finish(){
   if(!opening)return
   opening=false
   intro.kill()
   splash.remove()
   schedule()
  }
  if((!location.hash || location.hash==='#inicio') && scrollY<30){
   opening=true
   const images=devices.flatMap(([,models],g)=>models.map((_,i)=>src(g,i)))
   const chosen=images[Math.floor(Math.random()*images.length)]
   splash=document.createElement('div')
   splash.className='welcome'
   splash.innerHTML='<div class="logo"><img src="imagens/marca/voltix.svg" alt="">Voltix</div><div class="loader" role="status" aria-label="Carregando"></div><img class="rise" alt="" src="'+chosen+'"><button>Pular abertura →</button>'
   document.body.append(splash)
   splash.querySelector('button').focus({preventScroll:true})
   splash.onclick=finish
   splash.onkeydown=e=>{if(e.key==='Escape')finish()}
   intro=gsap.timeline({onComplete:finish})
   intro.to('.welcome .logo',{y:'-31dvh',duration:.53,ease:'power3.inOut'},.38)
    .to('.loader',{opacity:1,duration:.22},.71)
    .to('.loader',{opacity:0,duration:.2},1.35)
    .fromTo('.rise',{y:'80dvh'},{y:'3dvh',duration:.77,ease:'power3.out'},1.34)
    .to(splash,{opacity:0,duration:.54,ease:'power2.inOut'},2.48)
  }
  all('#cards, .steps, .tour, #agendar .split, #local .split, #faq .split').forEach((row,i)=>{
   gsap.from(row.children,{x:j=>(j%2===0?-1:1)*(i===0?18:52),opacity:0,duration:.63,stagger:.09,ease:'power3.out',clearProps:'opacity,transform',scrollTrigger:{trigger:row,start:'top 91%',once:true}})
  })
  return ()=>{
   observer.disconnect()
   document.removeEventListener('visibilitychange',visibility)
   finish()
   clearTimeout(timer)
   current=0
   slides.forEach((slide,i)=>slide.classList.toggle('active',i===0))
  }
 })
}
