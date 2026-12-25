function toggle(button,open){
 button.setAttribute('aria-expanded',String(open))
 const target=document.getElementById(button.getAttribute('aria-controls'))
 if(target.matches('[data-navigation]')) target.dataset.open=String(open)
 else target.hidden=!open
}
function reveal(){
 const target=document.getElementById(location.hash.slice(1))
 const button=target?.querySelector('[data-toggle]')
 if(button){toggle(button,true);button.focus()}
 target?.scrollIntoView()
}
window.addEventListener('hashchange',reveal)
if(location.hash) reveal()
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-toggle]')
 if(button)toggle(button,button.getAttribute('aria-expanded')!=='true')
 document.querySelectorAll('[data-popup][open]').forEach(p=>{if(!p.contains(event.target))p.open=false})
})
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape')return
 document.querySelectorAll('[data-popup][open]').forEach(p=>{p.open=false;p.querySelector('summary').focus()})
 document.querySelectorAll('[data-menu][aria-expanded=true]').forEach(b=>{toggle(b,false);b.focus()})
})
document.querySelectorAll('[data-slider]').forEach(root=>{
 const slides=[...root.querySelectorAll('[data-slide]')]
 const motion=root.querySelector('[data-motion]')
 let index=0, timer
 function show(i){
 slides[index].hidden=true
 index=(i+slides.length)%slides.length
 slides[index].hidden=false
 root.querySelector('[data-number]').textContent=String(index+1).padStart(2,'0')
 root.querySelector('[data-progress]').style.width=(index+1)*100/slides.length+'%'
 }
 function play(run){
 clearInterval(timer)
 timer=run?setInterval(()=>show(index+1),10000):null
 root.dataset.running=String(run)
 motion.setAttribute('aria-label',run?'Остановить анимацию и смену слайдов':'Запустить смену слайдов')
 motion.querySelector('[data-pause]').hidden=!run
 motion.querySelector('[data-play]').hidden=run
 }
 root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{play(false);show(index+Number(b.dataset.step))})
 motion.onclick=()=>play(!timer)
 root.addEventListener('focusin',e=>{if(e.target!==motion)play(false)})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)play(false)})
 show(0)
 play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
})

document.addEventListener('submit',event=>{
 const form=event.target.closest('[data-feedback]')
 if(!form)return
 event.preventDefault()
 const values=new FormData(form)
 const body=[values.get('message'),'','Имя — '+values.get('name'),'Для ответа — '+values.get('contact')].join('\r\n')
 location.href=form.action+'?subject='+encodeURIComponent('Обращение с сайта Экспертного Центра')+'&body='+encodeURIComponent(body)
})
