(()=>{'use strict';
const tabs=[...document.querySelectorAll('[data-pres-tab]')];
if(!tabs.length)return;
const prev=document.getElementById('pres-prev'),next=document.getElementById('pres-next');
let active=0;
function select(i,focus=false,bring=false){
 active=Math.min(Math.max(0,i),tabs.length-1);
 tabs.forEach((tab,j)=>{
  const selected=j===active;
  tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;
  document.getElementById(tab.getAttribute('aria-controls')).hidden=!selected;
 });
 prev.disabled=active===0;next.disabled=active===tabs.length-1;
 if(focus)tabs[active].focus({preventScroll:true});
 if(bring)document.querySelector('.presentation-tabs').scrollIntoView({block:'start',behavior:'smooth'});
}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(i));tab.addEventListener('keydown',e=>{
 let target=null;if(e.key==='ArrowRight')target=(i+1)%tabs.length;else if(e.key==='ArrowLeft')target=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')target=0;else if(e.key==='End')target=tabs.length-1;if(target!==null){e.preventDefault();select(target,true)}
})});
prev.addEventListener('click',()=>select(active-1,false,true));
next.addEventListener('click',()=>select(active+1,false,true));
const dialog=document.getElementById('pres-lightbox'),im=document.getElementById('pres-lightbox-image');
document.querySelectorAll('[data-pres-enlarge]').forEach(button=>button.addEventListener('click',()=>{im.src=button.dataset.presEnlarge;im.alt=button.querySelector('img').alt;dialog.showModal()}));
document.getElementById('pres-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
