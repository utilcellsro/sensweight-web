(()=>{
const zoom=document.querySelector('.expandphone'),playarea=document.getElementById('telefon');
function largePhone(force){
 const on=typeof force==='boolean'?force:!playarea.classList.contains('maximized');
 playarea.classList.toggle('maximized',on);document.getElementById('poolDemo').toggleAttribute('data-max',on);document.body.classList.toggle('locked',on);
 zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'Zpět na web ×':'Zvětšit';
 if(!on)playarea.scrollIntoView({block:'center'});
}
zoom.onclick=()=>largePhone();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&playarea.classList.contains('maximized'))largePhone(false)});

document.querySelectorAll('[data-demo]').forEach(button=>button.addEventListener('click',()=>{
 document.getElementById('poolDemo').onDemo(button.dataset.demo);
 playarea.scrollIntoView({block:'center'});
}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.getElementById('poolDemo').onDemo('stop')});
window.addEventListener('hashchange',()=>{if(playarea.classList.contains('maximized'))largePhone(false)});

})();
