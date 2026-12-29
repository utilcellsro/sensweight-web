"use strict";
const featureData = {
  water:{headline:"Voda, které rozumíte.",description:"Sonda 4 v 1 měří pH, teplotu, redoxní potenciál (ORP) a vodivost vody.",bullets:["Přehled hodnot a jejich vývoje v čase","Řízení připojeného dávkování nebo solinátoru","Upozornění na neobvyklé hodnoty"],detail:"Z vodivosti UCS Pool odhaduje obsah soli ve vodě. Systém vyhodnocuje pH a ORP, kontroluje podmínky dávkování a sleduje reakci vody. Pravidelná údržba, kalibrace a kontrolní testy jsou stále důležité.",metrics:[["pH","7,3",""],["ORP","700","mV"],["Voda","27","°C"]]},
  filter:{headline:"Filtrace ve správný čas.",description:"UCS Pool koordinuje oběh vody s měřením, úpravou vody a ohřevem podle nastaveného provozního režimu.",bullets:["Automatické filtrační cykly","Cirkulace při měření a dalších potřebných činnostech","Možnost ručního ovládání při údržbě"],detail:"Filtrace je důležitá pro správnou cirkulaci a stabilní měření. Systém zohledňuje provozní podmínky a umožňuje přejít do ručních funkcí při čištění a proplachu. Připojení a konkrétní nastavení řeší odborná instalace.",metrics:[["Filtrace","AUTO",""],["Cirkulace","ON",""],["Proplach","Ručně",""]]},
  heat:{headline:"Příjemná teplota bez dohadů.",description:"Připojený ohřev pracuje podle nastavených požadavků a dostupných provozních podmínek.",bullets:["Aktuální teplota vody v aplikaci","Řízení kompatibilního tepelného čerpadla","Teplota a provoz podle nastavení bazénu"],detail:"Pro konkrétní typ tepelného čerpadla je třeba ověřit ovládání, výkon a jeho vlastní ochrany. Pro výkonnější spotřebiče připravujeme varianty s odpovídajícím zapojením.",metrics:[["Voda","26,8","°C"],["Cíl","28","°C"],["Ohřev","Aktivní",""]]},
  alert:{headline:"Když něco není v pořádku, víte to.",description:"Upozornění nemají jen zobrazit poruchu. Mají pomoci pochopit, co se děje a co zkontrolovat.",bullets:["Sledování odchylek měřených hodnot a technologie","Historie upozornění pro lepší přehled","Srozumitelný další krok pro uživatele i servis"],detail:"Při nestandardních podmínkách může systém omezit příslušné operace a upozornit na konkrétní situaci. Uživatel nebo odborník podle povahy problému provede kontrolu. Funkce odpovídají konfiguraci zařízení.",metrics:[["Dohled","ON",""],["Historie","✓",""],["Upozornění","Kontrola",""]]},
  modes:{headline:"Víkend, dovolená, zima. Podle vás.",description:"Péče o bazén se mění s tím, jak ho používáte. Přepněte režim ve své aplikaci.",bullets:["Automatický režim pro běžný provoz","Víkendový režim při vyšším využití bazénu","Energetický a zimní režim podle konfigurace"],detail:"Režimy mění plán provozních cyklů a kontrol. Zimní instalace musí respektovat technické a mrazové limity konkrétního vybavení. Nastavení proto doporučujeme ověřit s odborníkem.",metrics:[["Režim","AUTO",""],["Dovolená","ECO",""],["Zima","ZIM",""]]},
  extras:{headline:"Komfort, který máte pod palcem.",description:"Vedle péče o vodu můžete podle konfigurace ovládat připojené osvětlení, vzduchovač nebo další vodní atrakce.",bullets:["Osvětlení a vybrané doplňky v mobilu","Časovače pro vybrané ruční funkce","Volitelné výstupy podle konkrétní sestavy"],detail:"Vždy záleží na elektrickém provedení, výkonu a typu připojeného zařízení. U silnějších spotřebičů je třeba vhodný stykač a odborné zapojení.",metrics:[["Světlo","ON",""],["Protiproud","OFF",""],["Časovač","15","min"]]}
};
const menuButton = document.querySelector(".menu-toggle");
const nav = document.getElementById("navlinks");
menuButton.addEventListener("click",()=>{const open=menuButton.getAttribute("aria-expanded")!=="true";menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Zavřít navigaci":"Otevřít navigaci");nav.classList.toggle("open",open)});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Otevřít navigaci")}});
const featureButtons=[...document.querySelectorAll("[data-feature]")];
function showFeature(key){
  const item=featureData[key];if(!item)return;
  featureButtons.forEach(b=>{const selected=b.dataset.feature===key;b.setAttribute("aria-selected",String(selected));b.tabIndex=selected?0:-1});
  document.getElementById("feature-panel").setAttribute("aria-labelledby","feature-"+key);
  document.getElementById("feature-headline").textContent=item.headline;
  document.getElementById("feature-description").textContent=item.description;
  const list=document.getElementById("feature-bullets");list.replaceChildren(...item.bullets.map(t=>{const li=document.createElement("li");li.textContent=t;return li}));
  document.getElementById("feature-technical").textContent=item.detail;
  document.getElementById("feature-details").open=false;
  const visual=document.getElementById("feature-visual");
  visual.innerHTML=item.metrics.map(([label,value,unit])=>'<div class="metric-illustration"><span>'+label+'</span><strong>'+value+(unit?' <small>'+unit+'</small>':'')+'</strong><div class="mini-track"><i></i></div></div>').join("");
}
featureButtons.forEach((b,i)=>{b.addEventListener("click",()=>showFeature(b.dataset.feature));b.addEventListener("keydown",e=>{let index;if(e.key==="ArrowDown"||e.key==="ArrowRight")index=(i+1)%featureButtons.length;else if(e.key==="ArrowUp"||e.key==="ArrowLeft")index=(i+featureButtons.length-1)%featureButtons.length;else if(e.key==="Home")index=0;else if(e.key==="End")index=featureButtons.length-1;else return;e.preventDefault();const next=featureButtons[index];showFeature(next.dataset.feature);next.focus()})});

document.querySelectorAll("[data-interest]").forEach(a=>a.addEventListener("click",()=>{document.getElementById("contact-interest").value=a.dataset.interest}));
document.getElementById("contact-form").addEventListener("submit", e=>{
  e.preventDefault();
  const data=new FormData(e.target);
  const subject="UCS Pool – "+data.get("interest");
  const body="Dobrý den,\n\nmám zájem o: "+data.get("interest")+"\n\n"+data.get("message")+"\n\nJméno / firma: "+data.get("name")+"\nE-mail: "+data.get("email");
  window.location.href="mailto:info@unifiedcloudsensors.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
});
