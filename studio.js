const $=s=>document.querySelector(s), home=$('main'), modal=$('dialog'), movie=$('video')
const links=[...document.querySelectorAll('nav a')], colors={games:'#ff83ce',marbel:'#7bf7ff',caretaker:'#ffc17c'}
const keys=Object.keys(colors)
const layers=keys.map(k=>{const el=document.createElement('div');el.className=k;$('.ghosts').append(el);return el})
function render(data){
 window.studio=data
 $('#face').src=data.portrait
 home.classList.toggle('inverse',data.invert)
 $('#motto').textContent=data.tagline
 keys.forEach((k,i)=>layers[i].style.backgroundImage='url("'+data[k].image+'")')
}
function focusArt(k){
 home.classList.toggle('active',!!k)
 home.style.setProperty('--glow',colors[k]||'#c194ff')
 layers.forEach((el,i)=>el.classList.toggle('on',k===keys[i]))
}
links.forEach((a,i)=>{
 for(const e of ['mouseenter','focus'])a.addEventListener(e,()=>focusArt(keys[i]))
 for(const e of ['mouseleave','blur'])a.addEventListener(e,()=>focusArt(''))
})
function route(){
 const k=location.hash.slice(1)
 movie.pause()
 if(!keys.includes(k)){modal.close();return}
 const d=studio[k]
 modal.style.setProperty('--glow',colors[k])
 $('small').textContent=links[keys.indexOf(k)].textContent
 $('#heading').textContent=d.title
 $('#body').textContent=d.body
 $('#art').src=movie.poster=d.image
 $('#art').hidden=$('#note').hidden=k==='games'
 movie.hidden=k!=='games'
 $('#visit').href=d.link
 $('#visit').textContent=d.button+' ↗'
 if(!modal.open)modal.showModal()
}
modal.onclose=()=>{movie.pause();focusArt('');if(location.hash)history.replaceState(null,'',location.pathname+location.search)}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
window.onhashchange=route
render(studio);route()
if(parent!==window) window.addEventListener('message',e=>{
 if(e.source===parent && e.origin===location.origin && e.data?.draft && keys.every(k=>/^https:\/\//.test(e.data.draft[k].link))){render(e.data.draft);route()}
})
