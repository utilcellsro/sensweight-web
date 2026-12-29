(()=>{
'use strict';
const root = document.querySelector('#cela-prezentace');
if(!root)return;
const titles={
 produkt:["Péče o bazén nikdy nebyla jednodušší","Vy si dejte pauzu. My pracujeme za vás.","Jeden rozvaděč. Všechno pěkně po ruce.","Co funguje, může zůstat","I k hadicím hledáme řešení","Bazén může být dál","Představte nám svůj bazén","Vyfoťte štítek","Přehled při ranní kávě","Měření vody 4 v 1","S dávkovačem ubude práce","Napouštíte ze studny?","Co potřebuji právě já?","Sůl podle vaší sestavy","Zeptejte se vlastními slovy","Každý den bývá jiný","Elektřina za období","V sobotu přijde celá rodina","Na dovolené máte přehled","Ještě jedno koupání?","Bublinky jen na chvíli?","Bazénář má noční službu","Zkontrolujeme čerpadlo spolu","Čidlo hlásí vodu v jímce","Počasí máte v přehledu","Zazimování podle vašeho bazénu","Proplach krok po kroku","Ukažte technikovi průběh","Kolik zbývá v kanystru?","Začněte jednou fotkou"],
 mobil:["Váš bazénář odpovídá","Bazénář vám ukáže stav","Jaké zprávy dostanu","Co vidím o vodě","Vývoj vody a historie","Úprava vody","Dezinfekce vody","Kolik přípravku ještě zbývá","Ovládání zařízení","Režim podle toho, jak bazén používáte","Dovolená, zima a počasí","Když se něco pokazí","Váš bazén a pomoc bazénáře"]
};
const buttons=[...root.querySelectorAll('[data-deck]')],select=root.querySelector('#deck-select'),slide=root.querySelector('#deck-slide'),status=root.querySelector('#deck-status'),prev=root.querySelector('.deck-prev'),next=root.querySelector('.deck-next'),modal=root.querySelector('#deck-lightbox'),large=root.querySelector('#deck-large'),modalTitle=root.querySelector('#deck-modal-title'),mp=root.querySelector('.deck-modal-prev'),mn=root.querySelector('.deck-modal-next');
let kind='produkt',idx=0;
function src(i){return 'assets/deck/'+kind+'-'+String(i+1).padStart(2,'0')+'.webp'}
function render(){
 const count=titles[kind].length, title=titles[kind][idx];
 slide.src=src(idx);slide.alt=title;select.value=String(idx);status.textContent=(idx+1)+' z '+count;
 prev.disabled=mp.disabled=idx===0;next.disabled=mn.disabled=idx===count-1;
 if(modal.open){large.src=src(idx);large.alt=title;modalTitle.textContent=(idx+1)+' / '+count+' · '+title}
}
function move(delta){idx=Math.max(0,Math.min(titles[kind].length-1,idx+delta));render()}
function choose(k){kind=k;idx=0;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.deck===kind)));select.replaceChildren(...titles[kind].map((title,i)=>new Option((i+1)+' / '+titles[kind].length+' · '+title,String(i))));render()}
buttons.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.deck)));
select.addEventListener('change',()=>{idx=Number(select.value);render()});
prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));mp.addEventListener('click',()=>move(-1));mn.addEventListener('click',()=>move(1));
root.querySelector('.deck-image-button').addEventListener('click',()=>{modal.showModal();render()});
root.querySelector('.deck-close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}});
choose(kind);
document.querySelectorAll('video').forEach(v=>v.addEventListener('play',()=>{document.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause()})}));
})();
