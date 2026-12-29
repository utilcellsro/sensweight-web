(function(){'use strict';
const host=document.getElementById('poolDemo');
if(!host||host.shadowRoot)return;
const shadow=host.attachShadow({mode:'open'});
const defs=[{"id": "ph", "title": "pH", "unit": "", "c": ["#F0F9FF", "#D7EEFF", "#1883DC", "#125A9D", "#186DD8", "#0953B6", "#64CFFB"], "symbol": "<path d=\"M12 2C10.8 4 4.8 10.1 4.8 14.3a7.2 7.2 0 0 0 14.4 0C19.2 10.1 13.2 4 12 2Z\" fill=\"currentColor\" fill-opacity=\".09\"/><path d=\"M8.2 14.7a4 4 0 0 0 3 3.2\"/>"}, {"id": "orp", "title": "ORP", "unit": "mV", "c": ["#FFFAF1", "#FFE9C9", "#E58A11", "#995209", "#BE600F", "#9F4102", "#FFC058"], "symbol": "<path d=\"m13.7 2-10 12.1h7.1L9.9 22l10.4-12.8h-7.5Z\" fill=\"currentColor\" fill-opacity=\".13\"/>"}, {"id": "temp", "title": "Teplota vody", "unit": "°C", "c": ["#EDFCF8", "#CFF3E9", "#059D88", "#006E5C", "#078779", "#006658", "#4AE7D2"], "symbol": "<path d=\"M14.4 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0Z\"/><path d=\"M11.4 9.5V17m6.3-11h1.7m-1.7 3.5h1.7\"/><circle cx=\"11.4\" cy=\"17\" r=\"2.2\" stroke=\"none\" fill=\"currentColor\"/>"}, {"id": "salt", "title": "Salinita", "unit": "kg/m³", "c": ["#F8F5FF", "#E8E1FE", "#8562DB", "#6146AA", "#7351C2", "#4D35A2", "#C2A3FF"], "symbol": "<path d=\"m12 2.4 8.4 4.7v9.7L12 21.6l-8.4-4.8V7.1Z\" fill=\"currentColor\" fill-opacity=\".07\"/><path d=\"m3.9 7.3 8.1 4.8 8.1-4.8M12 12.1v9.2M8 4.9l8 4.6\" />"}];
const icons={
 phone:'M7 2h10q1 0 1 1v18q0 1-1 1H7q-1 0-1-1V3q0-1 1-1M10 5h4M11 19h2',desktop:'M2 4h20v13H2zM12 17v4M8 21h8',
 home:'M3 10 12 3l9 7v10H15v-7H9v7H3z',sliders:'M4 6h7m4 0h5M4 12h2m4 0h10M4 18h10m4 0h2M11 4v4M7 10v4m9 2v4',
 graph:'M4 20h17M6 16V9m6 7V4m6 12v-5',person:'M4 21a8 7 0 0 1 16 0M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 down:'m6 9 6 6 6-6',chev:'m9 6 6 6-6 6',bell:'M18 9a6 6 0 0 0-12 0c0 4-2 6-2 8h16c0-2-2-4-2-8M10 20q2 2 4 0M12 2V1',
 globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 9 0 1 1-8 0 4 9 0 1 1 8 0M3 12h18',
 scenes:'M3 6h18v14H3zM6 3h12M10 10l5 3-5 3z',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0m-13 0 3 3 5-6',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.4',
 alert:'M12 3 1.8 20h20.4zM12 9v4m0 3v.4',close:'M5 5l14 14m0-14L5 19',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 star:'m10 4 2.4 6.6L19 13l-6.6 2.4L10 22l-2.4-6.6L1 13l6.6-2.4zM19 1v6m-3-3h6',
 pool:'M2 16q2 2 5 0t5 0 5 0 5 0M2 20q2 2 5 0t5 0 5 0 5 0M6 12V5a2 2 0 0 1 4 0M15 12V5a2 2 0 0 1 4 0M6 8h9M6 12h9',
 play:'M7 4v16l13-8z',pause:'M8 5v14m8-14v14',reset:'M4 4v6h6M4 10a8.6 8.6 0 1 1 1 7',
 trend:'M3 18 9 11l4 4L21 6M3 3v18h18',can:'M4 7h16v14H4zM5 7V4h3v3m3 0V3h7v4M4 15h16m-4-4h4',
 wave:'M2 7q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 17q2 2 5 0t5 0 5 0 5 0',
 light:'M9 17c0-3-4-4-4-9a7 7 0 1 1 14 0c0 5-4 6-4 9zM10 21h4',
 snow:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M4 11l3-2-1-4M18 19l-1-4 3-2M6 19l1-4-3-2M18 5l-1 4 3 2',
 leaf:'M5 18Q0 6 21 3q0 21-16 15zm-2 3L15 9',
 wind:'M3 8h9a3 3 0 1 0-3-3M2 12h16a3 3 0 1 0-3-3M4 16h10a3 3 0 1 1-3 3',
 book:'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h3',edit:'m4 16 13-13 4 4L8 20l-5 1zM14 6l4 4'
};
const I=(k,w=20)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${defs.find(d=>d.id===k)?.symbol||`<path d="${icons[k]||icons.info}"/>`}</svg>`;
icons.back='M20 12H4m7 7-7-7 7-7';icons.volume='M4 9h4l5-4v14l-5-4H4zM16 8q5 4 0 8m3-11q7 7 0 14';



shadow.innerHTML="<style>\n\n#senspool-telefon .sp-frame{display:block;--sea:#006f72;--ink:#072e42;--dim:#426475;--edge:#d8e6e9;--aqua:#e3f7f3;--sand:#ffda50;--sh:0 2px 6px #14344808}\n#senspool-telefon .sp-frame *{box-sizing:border-box}\n#senspool-telefon .sp-frame button,#senspool-telefon .sp-frame input,#senspool-telefon .sp-frame textarea,#senspool-telefon .sp-frame select{font:inherit;color:inherit;max-width:100%}\n#senspool-telefon .sp-frame button{background:none;border:0;padding:0;text-align:inherit;touch-action:manipulation;line-height:1.26}\n#senspool-telefon .sp-frame button:disabled{opacity:.52;cursor:default}\n#senspool-telefon .sp-frame button:active{filter:brightness(.93)}\n#senspool-telefon .sp-frame svg{vertical-align:middle;flex-shrink:0}\n#senspool-telefon .sp-frame p,#senspool-telefon .sp-frame h2,#senspool-telefon .sp-frame h3{margin:0}\n#senspool-telefon .sp-frame h2,#senspool-telefon .sp-frame h3{line-height:1.16;letter-spacing:-.036em}\n#senspool-telefon .sp-frame h2{font-size:21px}\n#senspool-telefon .sp-frame h3{font-size:17px}\n#senspool-telefon .sp-frame .app{height:100%;display:grid;grid-template-rows:48px 35px minmax(0,1fr) 56px;position:relative;isolation:isolate;overflow:hidden}\n#senspool-telefon .sp-frame .top,#senspool-telefon .sp-frame .simtime,#senspool-telefon .sp-frame .pair,#senspool-telefon .sp-frame .phrow,#senspool-telefon .sp-frame .devrow,#senspool-telefon .sp-frame .sky,#senspool-telefon .sp-frame .running,#senspool-telefon .sp-frame .option,#senspool-telefon .sp-frame .heading,#senspool-telefon .sp-frame .guide-top,#senspool-telefon .sp-frame .myturn strong,#senspool-telefon .sp-frame .qa,#senspool-telefon .sp-frame .main,#senspool-telefon .sp-frame .secondary,#senspool-telefon .sp-frame .softbtn,#senspool-telefon .sp-frame .textbtn{display:flex;align-items:center}\n#senspool-telefon .sp-frame .top{background:white;padding:2px 10px 0;justify-content:space-between}\n#senspool-telefon .sp-frame .top button,#senspool-telefon .sp-frame .tick,#senspool-telefon .sp-frame .logo,#senspool-telefon .sp-frame .goBack,#senspool-telefon .sp-frame .current{display:flex;align-items:center;justify-content:center;min-height:39px;font-weight:bold}\n#senspool-telefon .sp-frame .logo{letter-spacing:-.05em;font-size:15px;white-space:nowrap}\n#senspool-telefon .sp-frame .logo span{color:var(--sea);margin-left:3px}\n#senspool-telefon .sp-frame .goBack{color:var(--sea);font-size:14px}\n#senspool-telefon .sp-frame .goBack svg{margin-right:4px}\n#senspool-telefon .sp-frame .current{background:#e2f5f2;color:#006563;padding:0 9px;border-radius:10px;font-size:13px;border:1px solid #bce7df}\n#senspool-telefon .sp-frame .current svg{margin-left:4px}\n#senspool-telefon .sp-frame .square{width:37px;position:relative;color:#24546b;border-radius:50%}\n#senspool-telefon .sp-frame .square>i{background:#ac3a1b;position:absolute;right:1px;top:2px;width:16px;height:16px;color:white;font:700 11px/16px SPDM,Arial;border-radius:50%}\n#senspool-telefon .sp-frame .simtime{justify-content:space-between;font-size:12px;padding:0 11px;color:#245266;background:white;border-bottom:1px solid var(--edge)}\n#senspool-telefon .sp-frame .simtime>span{display:flex;align-items:center;font-weight:bold}\n#senspool-telefon .sp-frame .simtime>span svg{margin-right:4px}\n#senspool-telefon .sp-frame .tick{font-size:12px;min-height:31px;color:var(--sea);padding:0 6px;border-radius:7px}\n#senspool-telefon .sp-frame .tick:hover,#senspool-telefon .sp-frame .square:hover,#senspool-telefon .sp-frame .goBack:hover{background:#eaf7f7}\n#senspool-telefon .sp-frame .scroll{overflow-y:auto;overflow-x:hidden;min-height:0;padding:10px 12px 19px;scrollbar-width:thin;scrollbar-color:#b9d1d6 transparent;outline:none}\n#senspool-telefon .sp-frame .scroll::-webkit-scrollbar{width:4px}\n#senspool-telefon .sp-frame .scroll::-webkit-scrollbar-thumb{background:#accbce;border-radius:4px}\n#senspool-telefon .sp-frame .foot{display:grid;grid-template-columns:1fr .9fr 1.4fr .92fr 1.28fr;background:white;border-top:1px solid #dce5e9;padding:4px 5px 5px}\n#senspool-telefon .sp-frame .tab{display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:10px;text-align:center;font-size:10.4px;color:#526c7c;letter-spacing:-.025em;font-weight:700;min-width:0}\n#senspool-telefon .sp-frame .tab svg{margin-bottom:3px}\n#senspool-telefon .sp-frame .chosen,#senspool-telefon .sp-frame .tab:hover{color:#006468;background:#dcf4f0}\n#senspool-telefon .sp-frame .summary{background:linear-gradient(115deg,#053949e8,#025c6cc9),var(--lake) right center/cover,#134762;border-radius:15px;color:white;padding:12px 13px 9px;overflow:hidden}\n#senspool-telefon .sp-frame .summary.night{background-color:#10293b;background-blend-mode:multiply}\n#senspool-telefon .sp-frame .summary.winter{background:linear-gradient(115deg,#114465,#367b93)}\n#senspool-telefon .sp-frame .sky,#senspool-telefon .sp-frame .running{justify-content:space-between;font-size:12px;color:#e3fbff}\n#senspool-telefon .sp-frame .sky span{font-size:14px;color:#fff;font-weight:bold;max-width:69%;overflow-wrap:anywhere}\n#senspool-telefon .sp-frame .readings{display:grid;color:white;width:100%;grid-template-columns:1.2fr 1fr 1fr;padding:13px 0 11px}\n#senspool-telefon .sp-frame .readings b{font-size:21px;letter-spacing:-.04em;white-space:nowrap}\n#senspool-telefon .sp-frame .readings b+b{border-left:1px solid #ffffff3d;padding-left:13px}\n#senspool-telefon .sp-frame .readings small{display:block;font-size:11.5px;font-weight:400;color:#d9f9ff;letter-spacing:0;margin-top:2px}\n#senspool-telefon .sp-frame .running{border-top:1px solid #ffffff40;padding-top:5px;font-weight:bold;justify-content:flex-start}\n#senspool-telefon .sp-frame .running button{margin-left:auto;display:flex;align-items:center;min-height:28px}\n#senspool-telefon .sp-frame .led{height:7px;width:7px;border-radius:100%;background:#c9e5e9;margin-right:6px}\n#senspool-telefon .sp-frame .led.on{background:#72f9ae}\n#senspool-telefon .sp-frame .led.err{background:#ffbc65}\n#senspool-telefon .sp-frame .quick,#senspool-telefon .sp-frame .metrics,#senspool-telefon .sp-frame .toggles,#senspool-telefon .sp-frame .durations,#senspool-telefon .sp-frame .five{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}\n#senspool-telefon .sp-frame .quick{margin:9px 0 0}\n#senspool-telefon .sp-frame .qa,#senspool-telefon .sp-frame .softbtn,#senspool-telefon .sp-frame .secondary,#senspool-telefon .sp-frame .main,#senspool-telefon .sp-frame .textbtn{border-radius:11px;justify-content:center;text-align:center;min-height:44px;font-size:14px;font-weight:700;padding:8px;color:white;width:100%}\n#senspool-telefon .sp-frame .qa svg,#senspool-telefon .sp-frame .softbtn svg{margin-right:6px}\n#senspool-telefon .sp-frame .main svg{margin-left:6px}\n#senspool-telefon .sp-frame .teal,#senspool-telefon .sp-frame .main{background:var(--sea)}\n#senspool-telefon .sp-frame .yellow{background:var(--sand);color:#082e42}\n#senspool-telefon .sp-frame .blue{background:#1b6685}\n#senspool-telefon .sp-frame .steel{background:#366c78}\n#senspool-telefon .sp-frame .secondaryrow .qa{min-height:40px}\n#senspool-telefon .sp-frame .qa:hover,#senspool-telefon .sp-frame .main:hover{filter:brightness(1.07)}\n#senspool-telefon .sp-frame .guide,#senspool-telefon .sp-frame .listbox,#senspool-telefon .sp-frame .dev,#senspool-telefon .sp-frame .myturn,#senspool-telefon .sp-frame .option,#senspool-telefon .sp-frame .metric,#senspool-telefon .sp-frame .canbtn{background:white;border:1px solid var(--edge);border-radius:14px;padding:12px;margin:9px 0 0;box-shadow:var(--sh)}\n#senspool-telefon .sp-frame .guide{background:#fff;border-color:#cfe3e6;padding:11px 13px 12px}\n#senspool-telefon .sp-frame .guide-top{align-items:center}\n#senspool-telefon .sp-frame .guide-top>div{min-width:0}\n#senspool-telefon .sp-frame .guide-top small{font-size:10px;display:block;font-weight:bold;text-transform:uppercase;letter-spacing:.08em;color:var(--sea);margin-bottom:2px}\n#senspool-telefon .sp-frame .droid{width:41px;height:41px;flex-shrink:0;border-radius:50%;background:var(--droid) 40.1% 17.4%/705% 705%;margin-right:10px}\n#senspool-telefon .sp-frame .guide p,#senspool-telefon .sp-frame .myturn p{font-size:14.2px;line-height:1.43;color:#25475a;margin-top:7px;overflow-wrap:anywhere}\n#senspool-telefon .sp-frame .guide.warn{background:#fff8e6;border-color:#f1d38c}\n#senspool-telefon .sp-frame .guide.stop{background:#ffefeb;border-color:#f5c2b9}\n#senspool-telefon .sp-frame .guide.good{background:#e5f7f2;border-color:#b2e4d7}\n#senspool-telefon .sp-frame .guide.warn h3{color:#82510c}\n#senspool-telefon .sp-frame .guide.stop h3{color:#932f26}\n#senspool-telefon .sp-frame .myturn{padding:10px 13px}\n#senspool-telefon .sp-frame .myturn p{margin-top:4px}\n#senspool-telefon .sp-frame .subt{font-size:16px;font-weight:bold;margin:13px 0 4px;letter-spacing:-.026em}\n#senspool-telefon .sp-frame .heading{margin:4px 0 12px}\n#senspool-telefon .sp-frame .heading svg{color:var(--sea);margin-right:8px}\n#senspool-telefon .sp-frame .muted{color:var(--dim)}\n#senspool-telefon .sp-frame .hint{font-size:13px;line-height:1.45;margin:8px 0 10px}\n#senspool-telefon .sp-frame .option{display:grid;grid-template-columns:34px minmax(0,1fr) 18px;gap:10px;text-align:left;width:100%;padding:11px 10px}\n#senspool-telefon .sp-frame .option>i{background:var(--aqua);color:var(--sea);display:grid;place-items:center;width:34px;height:34px;border-radius:10px}\n#senspool-telefon .sp-frame .option b{font-size:14.8px;letter-spacing:-.018em}\n#senspool-telefon .sp-frame .option>svg{color:#387886}\n#senspool-telefon .sp-frame .option small{display:block;font-size:12.7px;line-height:1.32;color:var(--dim);margin-top:3px}\n#senspool-telefon .sp-frame .option.selected,#senspool-telefon .sp-frame .option:hover{border-color:#72beb6;background:#e6f7f3}\n#senspool-telefon .sp-frame .option.selected>i{background:var(--sea);color:white}\n#senspool-telefon .sp-frame .main,#senspool-telefon .sp-frame .secondary,#senspool-telefon .sp-frame .textbtn{margin-top:9px}\n#senspool-telefon .sp-frame .main{font-size:15px;min-height:46px}\n#senspool-telefon .sp-frame .secondary,#senspool-telefon .sp-frame .softbtn{background:white;color:var(--sea);border:1px solid #add5d2}\n#senspool-telefon .sp-frame .textbtn{background:transparent;color:var(--sea);min-height:38px}\n#senspool-telefon .sp-frame .secondary:hover,#senspool-telefon .sp-frame .softbtn:hover,#senspool-telefon .sp-frame .textbtn:hover{background:#ebfaf8}\n#senspool-telefon .sp-frame .devrow,#senspool-telefon .sp-frame .pair{font-size:13.6px;justify-content:space-between;line-height:1.35}\n#senspool-telefon .sp-frame .pair b{text-align:right;margin-left:10px}\n#senspool-telefon .sp-frame .pair span,#senspool-telefon .sp-frame .devrow span{color:#486675}\n#senspool-telefon .sp-frame .pair{padding:9px 0}\n#senspool-telefon .sp-frame .pair+.pair{border-top:1px solid #dce9ec}\n#senspool-telefon .sp-frame .listbox .subt:first-child{margin-top:1px}\n#senspool-telefon .sp-frame .listbox .pair:first-child{padding-top:2px}\n#senspool-telefon .sp-frame .listbox .pair:last-child{padding-bottom:2px}\n#senspool-telefon .sp-frame .devrow small{color:#366775;font-size:11px;margin-right:3px}\n#senspool-telefon .sp-frame .devrow span{font-size:12px;font-weight:bold}\n#senspool-telefon .sp-frame .devrow .yes{color:#08634b}\n#senspool-telefon .sp-frame .toggles{margin-top:8px}\n#senspool-telefon .sp-frame .softbtn{min-height:38px;background:#eff9f7;font-size:13.5px;padding:7px 3px}\n#senspool-telefon .sp-frame .metrics{margin-top:0}\n#senspool-telefon .sp-frame .metric{margin:0;text-align:left;padding:13px 9px}\n#senspool-telefon .sp-frame .metric b,#senspool-telefon .sp-frame .metric span,#senspool-telefon .sp-frame .metric small{display:block}\n#senspool-telefon .sp-frame .metric span{font-size:13.4px;font-weight:bold;color:var(--sea)}\n#senspool-telefon .sp-frame .metric b{font-size:20px;letter-spacing:-.04em;margin:8px 0 3px;white-space:nowrap}\n#senspool-telefon .sp-frame .metric small{font-size:12px;color:var(--dim)}\n#senspool-telefon .sp-frame .fld{font-size:13px;font-weight:bold;display:block;margin:10px 0 12px}\n#senspool-telefon .sp-frame .fld input,#senspool-telefon .sp-frame .fld select{border:1px solid #afcbce;margin-top:5px;background:white;border-radius:9px;font-size:16px;display:block;width:100%;min-width:0;padding:9px 8px;min-height:44px;font-weight:400}\n#senspool-telefon .sp-frame .fld:first-child{margin-top:0}\n#senspool-telefon .sp-frame .quick .fld{margin:0 0 8px;align-self:end}\n#senspool-telefon .sp-frame .gauge{border-radius:6px;background:#e5eef0;height:10px;overflow:hidden}\n#senspool-telefon .sp-frame .gauge i{display:block;background:var(--sea);height:100%}\n#senspool-telefon .sp-frame .durations{grid-template-columns:repeat(4,1fr);gap:4px}\n#senspool-telefon .sp-frame .five{grid-template-columns:repeat(5,1fr);gap:4px}\n#senspool-telefon .sp-frame .canbtn{padding:12px 1px;text-align:center;font-size:13px;font-weight:bold}\n#senspool-telefon .sp-frame .canbtn i{display:block;margin:0 auto 10px;width:22px;height:41px;border-radius:5px;border:2px solid #187370;background:linear-gradient(to top,#51cfb5 var(--pct),white var(--pct))}\n#senspool-telefon .sp-frame #saltCalc{background:var(--aqua);padding:15px;border-radius:10px;color:var(--sea)}\n#senspool-telefon .sp-frame #saltCalc strong{font-size:23px}\n#senspool-telefon .sp-frame #whisper{position:absolute;left:11px;right:11px;bottom:61px;padding:11px 14px;background:#062f43;color:white;box-shadow:0 4px 18px #1235;border-radius:10px;pointer-events:none;font-size:13px}\n@media(max-width:390px){\n#senspool-telefon .sp-frame .qa{font-size:13px;padding:7px 4px}\n#senspool-telefon .sp-frame .qa svg{width:16px;margin-right:4px}\n#senspool-telefon .sp-frame .scroll{padding:9px}\n#senspool-telefon .sp-frame .readings b{font-size:18px}\n#senspool-telefon .sp-frame .tab{font-size:9.7px}\n#senspool-telefon .sp-frame .app{grid-template-rows:45px 33px minmax(0,1fr) 52px}}\n@media(max-width:345px){\n#senspool-telefon .sp-frame .qa{font-size:12.1px}\n#senspool-telefon .sp-frame .logo{font-size:12px}\n#senspool-telefon .sp-frame .current{padding:0 4px}\n#senspool-telefon .sp-frame .top{padding:1px 5px}\n#senspool-telefon .sp-frame .square{width:32px}\n#senspool-telefon .sp-frame .readings b+b{padding-left:7px}\n#senspool-telefon .sp-frame .guide p{font-size:13px}\n#senspool-telefon .sp-frame .option{gap:6px}\n#senspool-telefon .sp-frame .tab{font-size:9px}\n#senspool-telefon .sp-frame .simtime{font-size:11px}\n#senspool-telefon .sp-frame .simtime button{font-size:11px}\n#senspool-telefon .sp-frame .subt{font-size:15px}}\n#senspool-telefon .sp-frame .square>i{display:grid;place-items:center;right:-2px;top:-1px;line-height:1;text-align:center;border:1px solid white;width:18px;height:18px}\n#senspool-telefon .sp-frame .guide p,#senspool-telefon .sp-frame .myturn p{font-size:15px}\n#senspool-telefon .sp-frame .guide-top small{font-size:11px}\n#senspool-telefon .sp-frame .tab{font-size:11px}\n@media(min-width:400px){\n#senspool-telefon .sp-frame .guide p,#senspool-telefon .sp-frame .myturn p{font-size:16px}}\n@media(max-width:350px){\n#senspool-telefon .sp-frame .guide p,#senspool-telefon .sp-frame .myturn p{font-size:14px}\n#senspool-telefon .sp-frame .tab{font-size:10px}}\n#senspool-telefon .sp-frame .tr-view{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;min-width:0;color:#073449;font-size:14px;line-height:1.4;--trTeal:#007a7a;--trText:#073449;--trMuted:#466675;--trLine:#dbe8eb}\n#senspool-telefon .sp-frame .tr-view *{box-sizing:border-box;min-width:0}\n#senspool-telefon .sp-frame .tr-view h2,#senspool-telefon .sp-frame .tr-view h3,#senspool-telefon .sp-frame .tr-view h4,#senspool-telefon .sp-frame .tr-view p{margin:0;color:var(--trText)}\n#senspool-telefon .sp-frame .tr-view h2{font-size:23px;letter-spacing:-.7px;line-height:1.22}\n#senspool-telefon .sp-frame .tr-view h3{font-size:18px;line-height:1.26;letter-spacing:-.35px}\n#senspool-telefon .sp-frame .tr-view h4{font-size:15px;line-height:1.35}\n#senspool-telefon .sp-frame .tr-view .tr-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:8px 10px;border:0;border-radius:10px;font:inherit;font-weight:700;line-height:1.22;color:var(--trTeal);background:transparent;box-shadow:none;text-transform:none;touch-action:manipulation;cursor:inherit}\n#senspool-telefon .sp-frame .tr-view .tr-btn:disabled{opacity:.42;cursor:default}\n#senspool-telefon .sp-frame .tr-view .tr-btn:active:not(:disabled){filter:brightness(.91)}\n#senspool-telefon .sp-frame .tr-card{padding:12px;background:white;border-radius:16px;border:1px solid var(--trLine)}\n#senspool-telefon .sp-frame .tr-view .tr-w100{width:100%}\n#senspool-telefon .sp-frame .tr-view .tr-main,#senspool-telefon .sp-frame .tr-view .tr-tab .tr-btn[aria-pressed=true]{background:var(--trTeal);color:white;min-height:42px}\n#senspool-telefon .sp-frame .tr-view .tr-quiet,#senspool-telefon .sp-frame .tr-view .tr-arrow{background:#e5f4f3;color:#075e61}\n#senspool-telefon .sp-frame .tr-view .tr-danger{color:#a5363c}\n#senspool-telefon .sp-frame .tr-view .tr-seg{display:grid;gap:3px;grid-template-columns:repeat(3,minmax(0,1fr));border-radius:11px;background:#e6f0f3;padding:3px}\n#senspool-telefon .sp-frame .tr-view .tr-seg .tr-btn{font-size:13px;font-weight:700;letter-spacing:-.2px;min-height:37px;padding:7px 1px;color:#36586b;white-space:nowrap;border-radius:8px}\n#senspool-telefon .sp-frame .tr-view .tr-metric{grid-template-columns:.73fr .88fr 1.25fr 1.14fr;background:white;padding:0;gap:1px}\n#senspool-telefon .sp-frame .tr-view .tr-metric .tr-btn{font-size:12.5px}\n#senspool-telefon .sp-frame .tr-view .tr-metric .tr-btn[aria-pressed=true]{color:#005d5e;background:#d9f4f0}\n#senspool-telefon .sp-frame .tr-view .tr-tab .tr-btn[aria-pressed=true]{background:var(--trTeal);color:white}\n#senspool-telefon .sp-frame .tr-view .tr-span .tr-btn[aria-pressed=true]{background:white;color:#00595b;box-shadow:0 1px 3px #07344914}\n#senspool-telefon .sp-frame .tr-reading{display:grid;grid-template-columns:40px minmax(0,1fr) 40px;align-items:center;gap:4px;text-align:center;margin:15px 0 7px;font-variant-numeric:tabular-nums}\n#senspool-telefon .sp-frame .tr-reading strong{font-size:26px;letter-spacing:-.9px;line-height:1.15}\n#senspool-telefon .sp-frame .tr-reading strong small{font-size:14px;letter-spacing:0}\n#senspool-telefon .sp-frame .tr-reading div>span{display:block;color:var(--trMuted);font-size:12px;margin-top:3px}\n#senspool-telefon .sp-frame .tr-view .tr-reading .tr-arrow{font-size:27px;font-weight:500;line-height:1;padding:0 0 4px;min-height:40px}\n#senspool-telefon .sp-frame .tr-view .tr-plot{width:100%;display:block;padding:0;cursor:crosshair;outline-offset:1px}\n#senspool-telefon .sp-frame .tr-view .tr-svg{display:block;width:100%;height:auto;max-width:none;overflow:visible}\n#senspool-telefon .sp-frame .tr-view .tr-svg text{font:500 12.5px SPDM,Arial,sans-serif;fill:var(--trMuted);letter-spacing:-.2px;font-variant-numeric:tabular-nums}\n#senspool-telefon .sp-frame .tr-tip{text-align:center;color:var(--trMuted);font-size:12px;margin:6px 0 3px}\n#senspool-telefon .sp-frame .tr-view .tr-related{display:block;text-align:left;background:#fff5da;padding:9px;font-size:13px;overflow-wrap:anywhere;width:100%;margin-top:7px;color:#6b490a}\n#senspool-telefon .sp-frame .tr-key{color:#996700}\n#senspool-telefon .sp-frame .tr-extremes{display:grid;grid-template-columns:1fr 1fr;margin:12px 0;gap:5px;text-align:center;font-size:12px;color:var(--trMuted);font-variant-numeric:tabular-nums}\n#senspool-telefon .sp-frame .tr-extremes b{font-size:13px;color:var(--trText);white-space:nowrap}\n#senspool-telefon .sp-frame .tr-extremes>div+div{border-left:1px solid var(--trLine)}\n#senspool-telefon .sp-frame .tr-energy{display:flex;align-items:center;justify-content:space-between;font-size:14px;padding:4px 3px;font-weight:700}\n#senspool-telefon .sp-frame .tr-energy b{font-weight:700;color:#006666;margin-left:6px}\n#senspool-telefon .sp-frame .tr-energy span{display:block;font-size:12px;color:var(--trMuted);font-weight:400;margin-top:2px}\n#senspool-telefon .sp-frame .tr-view .tr-empty{padding:15px 4px;color:var(--trMuted);font-size:14px;line-height:1.55}\n#senspool-telefon .sp-frame .tr-view .tr-events{list-style:none;padding:0;margin:0}\n#senspool-telefon .sp-frame .tr-events li{list-style:none;padding:11px 1px 12px;overflow-wrap:anywhere}\n#senspool-telefon .sp-frame .tr-events li:first-child{padding-top:2px}\n#senspool-telefon .sp-frame .tr-events li:last-child{padding-bottom:2px}\n#senspool-telefon .sp-frame .tr-events li+li{border-top:1px solid var(--trLine)}\n#senspool-telefon .sp-frame .tr-events time{display:block;font-size:12px;color:var(--trMuted);line-height:1.45;margin-bottom:4px}\n#senspool-telefon .sp-frame .tr-events li p{font-size:14px;line-height:1.46;white-space:pre-line}\n#senspool-telefon .sp-frame .tr-events li h4+p{margin-top:4px}\n#senspool-telefon .sp-frame .tr-events li strong{display:block;margin-top:10px}\n#senspool-telefon .sp-frame .tr-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(66px,1fr));gap:4px;margin-top:8px}\n#senspool-telefon .sp-frame .tr-view .tr-opts .tr-btn{background:#f0f7f8;padding:8px 1px;font-size:13px}\n#senspool-telefon .sp-frame .tr-form{display:grid;grid-template-columns:minmax(0,1fr);gap:13px}\n#senspool-telefon .sp-frame .tr-pair,#senspool-telefon .sp-frame .tr-actions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:9px}\n#senspool-telefon .sp-frame .tr-actions{grid-template-columns:minmax(0,.8fr) minmax(0,1.3fr)}\n#senspool-telefon .sp-frame .tr-view .tr-form label{display:block;font-size:13px;font-weight:700;letter-spacing:0;color:var(--trText);line-height:1.3}\n#senspool-telefon .sp-frame .tr-form input,#senspool-telefon .sp-frame .tr-form select,#senspool-telefon .sp-frame .tr-form textarea{display:block;font:inherit;font-weight:400;color:var(--trText);border:1px solid #a9c5cb;background:white;border-radius:9px;width:100%;min-height:43px;letter-spacing:0;max-width:100%;padding:7px;font-size:16px;box-shadow:none;margin:5px 0 0}\n#senspool-telefon .sp-frame .tr-form textarea{resize:vertical;min-height:72px}\n#senspool-telefon .sp-frame .tr-form .tr-dsc{font-size:12px;color:var(--trMuted)}\n#senspool-telefon .sp-frame .tr-form .tr-error{font-size:13px;font-weight:700;color:#a5363c}\n#senspool-telefon .sp-frame .tr-form .tr-error[hidden]{display:none}\n@media(min-width:650px){\n#senspool-telefon .sp-frame .tr-view .tr-svg{max-height:235px;max-width:418px;margin:auto}\n#senspool-telefon .sp-frame .tr-view .tr-plot{max-width:418px;margin:auto}}\n\n#senspool-telefon{display:flex;justify-content:center;align-items:flex-start;width:100%;padding:8px 0 11px;background-color:transparent;font-family:SPDM,Arial,sans-serif}\n#senspool-telefon .sp-frame{background:#082837;color:#f6fafb;box-shadow:0 0 0 1px #8aa6af,0 4px 10px #091e3126;box-sizing:border-box;width:min(394px,calc(100% - 8px));position:relative;padding:0 6px;border-radius:33px;min-width:0}\n#senspool-telefon .sp-cap{height:32px;padding:0 16px;display:flex;align-items:center;justify-content:space-between;font-size:12px;line-height:1;font-weight:700;color:#d3fbfa}\n#senspool-telefon .sp-cap i{position:absolute;background:#03131b;width:68px;height:7px;top:13px;border-radius:20px;left:calc(50% - 34px)}\n#senspool-telefon .sp-cap span:last-child{letter-spacing:.13em;font-size:11px;color:#7af3d9}\n#senspool-telefon .sp-end{font:400 11px/1.35 SPDM,Arial,sans-serif;color:#d9eeef;text-align:center;padding:7px 4px 9px}\n#senspool-telefon .sp-frame .app{height:clamp(605px,190vw,748px);min-height:0;grid-template-rows:auto auto minmax(0,1fr) auto;grid-template-columns:minmax(0,1fr);border-radius:23px;background:#f3f8f9;color:#092e43;overflow:hidden;font:400 14px/1.39 SPDM,Arial,sans-serif;text-align:left;font-variant-numeric:tabular-nums}\n#senspool-telefon .top{padding:5px 10px 1px}\n#senspool-telefon .foot{min-height:58px}\n#senspool-telefon .simtime{min-height:38px}\n#senspool-telefon .app .scroll{min-width:0;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior-y:contain;touch-action:pan-y pinch-zoom;overflow-anchor:none;scroll-padding-block:12px;padding:10px 11px 20px;scrollbar-color:#75aeb2 transparent;scrollbar-width:thin}\n#senspool-telefon .app .scroll::-webkit-scrollbar{width:6px}\n#senspool-telefon .app .scroll::-webkit-scrollbar-thumb{background:#75aeb2;border-radius:8px}\n#senspool-telefon .app .scroll.mouse-drag{cursor:grabbing;user-select:none}\n#senspool-telefon .app .foot{position:relative;box-shadow:0 -4px 12px #032f4210;z-index:1}\n#senspool-telefon .app .top,#senspool-telefon .app .simtime{position:relative;z-index:1}\n#senspool-telefon .summary{background-color:#065363}\n#senspool-telefon .app .square>i{background:#a53a21;color:white}\n#senspool-telefon .app .simtime>span>.sp-ico{margin-right:5px}\n#senspool-telefon .app .option{margin-top:7px;padding:9px}\n#senspool-telefon .app .option>i{background:var(--aqua);color:var(--sea)}\n#senspool-telefon .app .option.selected>i{background:var(--sea);color:white}\n#senspool-telefon .app .tab{font-size:11px}\n#senspool-telefon .app b,#senspool-telefon .app h2,#senspool-telefon .app h3,#senspool-telefon .app strong{font-family:inherit;font-weight:700;color:inherit}\n#senspool-telefon .app .guide p,#senspool-telefon .app .myturn p{font-size:14px}\n#senspool-telefon .app .guide.warn h3{color:#82510c}\n#senspool-telefon .app .guide.stop h3{color:#932f26}\n#senspool-telefon .app .qa{padding:9px 3px;min-height:45px}\n#senspool-telefon .app .foot .tab{min-width:0;padding:0}\n#senspool-telefon .app .sp-ico{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;vertical-align:middle}\n#senspool-telefon .app .sp-ico svg{height:100%;width:100%;stroke:currentColor}\n#senspool-telefon .app .sp-ico .fallback{font-family:Arial,sans-serif;font-style:normal;line-height:1;font-size:16px}\n#senspool-telefon .app .sp-ico:has(svg) .fallback{display:none}\n#senspool-telefon .app .qa .sp-ico,#senspool-telefon .app .heading .sp-ico,#senspool-telefon .app .goBack .sp-ico,#senspool-telefon .app .tick .sp-ico{margin-right:5px}\n#senspool-telefon .app .tab .sp-ico{margin-bottom:3px}\n#senspool-telefon .app .sp-ico svg{margin:0}\n#senspool-telefon .app [hidden]{display:none!important}\n#senspool-telefon .app .qa.yellow{color:#062e40}\n#senspool-telefon .app .textbtn{min-height:42px}\n#senspool-telefon .app .main,#senspool-telefon .app .teal{background:#006f72;color:#fff}\n#senspool-telefon .app .current{white-space:nowrap;gap:4px}\n#senspool-telefon .app .option small,#senspool-telefon .app .readings small{font-weight:400}\n#senspool-telefon .app .tr-form input,#senspool-telefon .app .tr-form select,#senspool-telefon .app .tr-form textarea{font-size:16px}\n#senspool-telefon .app .summary button{color:white}\n#senspool-telefon .app .guide-top .droid{display:block}\n#senspool-telefon .app .summary .sky b{display:flex;gap:4px;align-items:center}\n#senspool-telefon .app .tr-plot{color:inherit}\n@media(max-width:370px){\n  #senspool-telefon .app .top{padding:4px 5px 0}\n  #senspool-telefon .app .qa{font-size:12.5px}\n  #senspool-telefon .app .tab{letter-spacing:-.043em;font-size:11px}\n  #senspool-telefon .app .readings b{font-size:18px}\n  #senspool-telefon .app .square{width:32px}\n  #senspool-telefon .app .current{padding:0 5px;font-size:12px}\n  #senspool-telefon .app .scroll{padding:8px}\n  #senspool-telefon .app .summary{padding:10px}\n}\n@media(pointer:coarse){\n  #senspool-telefon .app button:not(.tab){min-height:44px}\n  #senspool-telefon .app .top .square{width:44px}\n  #senspool-telefon .app .tick{padding:0 4px;min-width:44px}\n}\n\n#senspool-telefon{flex-direction:column;align-items:center;gap:12px}\n#senspool-telefon .rp-selector{display:flex;align-items:center;gap:4px;padding:4px;border-radius:16px;background:#e2eeef;background:#e2eeef}\n#senspool-telefon .rp-selector button{font:700 14px/1.3 SPDM,Arial,sans-serif;min-height:40px;padding:8px 18px;border:0;border-radius:12px;color:#114653;color:#114653;background:transparent}\n#senspool-telefon .rp-selector button[aria-pressed=true]{background:#053e4d;color:#fff}\n#senspool-telefon .sp-frame .app .rp-cover{position:relative;display:block;isolation:isolate;width:100%;height:228px;border:0;border-radius:18px;overflow:hidden;padding:0;background:linear-gradient(180deg,#b2edf3,#fff9d6 64%,#8de1e0 65%,#62cacf);background:linear-gradient(180deg,light-dark(#a6e9f4,#07334b),light-dark(#ecfcf9,#0c606a) 63%,#83dbdb 64%,#46b5ba)}\n#senspool-telefon .rp-cover:before{content:'';position:absolute;left:0;right:0;bottom:0;height:37%;background:linear-gradient(165deg,#00636f66,#1aaba64a),var(--lake) center center/cover;clip-path:ellipse(100% 100% at 45% 100%)}\n#senspool-telefon .rp-cover:after{content:'';position:absolute;inset:auto 0 0;height:12px;background:linear-gradient(transparent,#004e5b35);pointer-events:none}\n#senspool-telefon .rp-sun{position:absolute;background:linear-gradient(165deg,#fff1ad,#ffd459);width:56px;height:56px;left:12%;top:13%;border-radius:50%;box-shadow:0 0 0 12px #fff9b736,0 0 0 24px #fff4aa23}\n#senspool-telefon .rp-dot{position:absolute;right:11px;top:11px;display:inline-flex;align-items:center;border-radius:20px;padding:6px 10px;color:#fff;background:#063746;font:700 11px/1.2 SPDM,Arial,sans-serif;letter-spacing:.02em}\n#senspool-telefon .rp-dot:before{content:'';width:6px;height:6px;border-radius:8px;background:#72f1c4;margin-right:6px}\n#senspool-telefon .rp-stage{position:absolute;bottom:0;left:56%;width:0;height:0;transform:scale(.522);perspective:1500px;pointer-events:none}\n#senspool-telefon .rp-figure{position:absolute;bottom:0;left:0;width:0;height:0;transform-style:preserve-3d}\n#senspool-telefon .rp-photo{position:absolute;width:660px;height:627px;top:-562px;left:-514px;background:var(--droid) 0 0/1254px 1254px no-repeat}\n#senspool-telefon .rp-torso{clip-path:polygon(494px 308px,565px 309px,571px 324px,582px 322px,589px 323px,593px 326px,594px 338px,597px 346px,609px 354px,620px 364px,625px 374px,626px 451px,624px 463px,620px 466px,616px 468px,609px 487px,601px 499px,598px 500px,599px 517px,597px 525px,601px 538px,606px 554px,603px 558px,607px 582px,610px 627px,421px 627px,424px 575px,426px 556px,432px 541px,429px 536px,435px 515px,425px 515px,414px 511px,400px 504px,389px 497px,384px 486px,388px 480px,396px 479px,406px 484px,427px 487px,431px 486px,425px 483px,425px 472px,428px 468px,436px 468px,443px 469px,448px 410px,440px 411px,435px 405px,432px 357px,439px 353px,456px 349px,471px 342px,482px 340px,490px 329px,496px 325px)}\n#senspool-telefon .rp-collar{position:absolute;left:-17px;top:-257px;width:74px;height:41px;border-radius:22px;background:linear-gradient(90deg,#aaa,#ddd,#9ba7b6)}\n#senspool-telefon .rp-head{clip-path:ellipse(81.25px 71.4px at 530.5px 255.8px);transform-origin:529px 319px}\n#senspool-telefon .rp-arm{transform-origin:439px 374px;clip-path:polygon(432px 356px,447px 364px,445px 398px,437px 404px,425px 405px,413px 399px,406px 399px,398px 396px,386px 388px,373px 376px,367px 367px,366px 358px,384px 332px,396px 331px,413px 340px,426px 348px)}\n#senspool-telefon .rp-hand{transform-origin:369px 356px;clip-path:polygon(386px 331px,385px 340px,382px 348px,374px 355px,366px 357px,355px 355px,339px 348px,326px 341px,318px 333px,315px 326px,314px 315px,317px 309px,324px 306px,336px 313px,350px 318px,362px 318px,366px 315px,357px 308px,353px 302px,356px 297px,362px 298px,377px 312px,384px 323px)}\n#senspool-telefon .rp-rear{position:absolute;inset:0;transform-origin:-74px -183px}\n#senspool-telefon .rp-mouth{position:absolute;top:268px;left:482px;width:53px;height:28px;border-radius:40%;background:radial-gradient(ellipse at 50% 40%,#090707 49%,#0a0808ad 68%,transparent 77%);opacity:0}\n#senspool-telefon .rp-mouth i{position:absolute;width:5px;height:5px;left:24px;top:11px;border-radius:50%;background:#ff3534;box-shadow:0 0 6px #ff001b,0 0 3px #fa3728}\n#senspool-telefon .rp-speech{display:flex;gap:8px;align-items:center;justify-content:center;position:absolute;left:12px;bottom:12px;padding:6px 10px;border-radius:18px;background:#052837df;color:#fff;font-size:12px;font-weight:700}\n#senspool-telefon .rp-eq{display:flex;align-items:center;gap:3px;height:18px}\n#senspool-telefon .rp-eq i{width:3px;height:13px;border-radius:5px;background:#7fecdf;transform:scaleY(.28)}\n#senspool-telefon .rp-eq i:nth-child(2n){transform:scaleY(.6)}\n#senspool-telefon .sp-frame .app .rp-title{font-size:19px;letter-spacing:-.7px;margin:3px 0 13px;text-align:center}\n#senspool-telefon .rp-copy{border-radius:15px;background:#fff;background:#fff;border:1px solid var(--edge);margin-top:10px;padding:14px}\n#senspool-telefon .rp-copy p{font-size:16px;line-height:1.42;letter-spacing:-.015em;margin:0;color:var(--ink)}\n#senspool-telefon .rp-copy small{color:var(--sea);font-weight:bold;letter-spacing:.09em;text-transform:uppercase;display:block;font-size:11px;margin:0 0 6px}\n#senspool-telefon .rp-voice{display:grid;grid-template-columns:1.45fr 1fr;gap:7px;margin:10px 0 0}\n#senspool-telefon .rp-voice .main,#senspool-telefon .rp-voice .secondary{margin:0;min-height:44px;font-size:14px}\n#senspool-telefon .app .rp-questions .secondary{font-size:14px;min-height:45px;padding:11px;justify-content:flex-start;text-align:left;margin-top:7px;line-height:1.28}\n#senspool-telefon .rp-questions h3{margin:16px 0 8px;font-size:16px}\n#senspool-telefon .app .rp-questions .secondary[aria-pressed=true]{background:var(--aqua);border-color:#6abbb4}\n#senspool-telefon .app .rp-feedback{font-size:12px;color:var(--dim);margin-top:8px}\n#senspool-telefon .app .rp-feedback:empty{display:none}\n#senspool-telefon .app .ask-me{min-height:46px;display:flex;justify-content:center;align-items:center;background:var(--aqua);color:var(--sea);border:1px solid #61aca8;margin-top:12px}\n#senspool-telefon .app .guide .droid{width:48px;height:48px}\n#senspool-telefon .app .rp-homelink{display:flex;align-items:center;justify-content:space-between}\n#senspool-telefon .rp-dash-left,#senspool-telefon .rp-dash-right{min-width:0}\n#senspool-telefon .app .rp-devices .subt{margin-top:15px}\n#senspool-telefon[data-view=desk] .sp-frame{width:calc(100% - 6px);max-width:980px;border-radius:18px}\n#senspool-telefon[data-view=desk] .sp-cap i{display:none}\n#senspool-telefon[data-view=desk] .sp-frame .app{height:auto;min-height:540px;grid-template-rows:auto auto 1fr auto;border-radius:12px}\n#senspool-telefon[data-view=desk] .sp-frame .app .scroll{overflow:visible}\n#senspool-telefon[data-view=desk] .app .scroll>*:not(.rp-panel):not(.rp-home){max-width:540px;margin-inline:auto}\n@media(min-width:660px){\n #senspool-telefon[data-view=desk] .sp-frame .app{display:grid;grid-template-columns:148px minmax(0,1fr);grid-template-rows:auto auto 1fr;grid-template-areas:\"menu top\" \"menu time\" \"menu main\"}\n #senspool-telefon[data-view=desk] .app .top{grid-area:top;justify-content:flex-start;gap:12px;padding:8px 16px}\n #senspool-telefon[data-view=desk] .app .top button:first-child{margin-right:auto}\n #senspool-telefon[data-view=desk] .app .simtime{grid-area:time;justify-content:flex-end;gap:15px;padding:0 16px}\n #senspool-telefon[data-view=desk] .app .simtime>span{margin-right:auto}\n #senspool-telefon[data-view=desk] .app .scroll{grid-area:main;padding:16px}\n #senspool-telefon[data-view=desk] .app .foot{grid-area:menu;display:flex;flex-direction:column;align-items:stretch;gap:6px;background:#113b4d;padding:18px 8px;border:0}\n #senspool-telefon[data-view=desk] .app .foot .tab{flex-direction:row;align-items:center;justify-content:flex-start;padding:12px 6px;color:#f5fbfb;font-size:13px;gap:8px}\n #senspool-telefon[data-view=desk] .app .foot .tab.chosen,#senspool-telefon[data-view=desk] .app .foot .tab:hover{color:#7df2dc;background:#245767}\n #senspool-telefon[data-view=desk] .app .foot .tab .sp-ico{margin-bottom:0}\n #senspool-telefon[data-view=desk] .app .rp-panel,#senspool-telefon[data-view=desk] .app .rp-home{display:grid;grid-template-columns:1.2fr 1fr;gap:16px;align-items:start}\n #senspool-telefon[data-view=desk] .app .rp-cover{height:252px}\n #senspool-telefon[data-view=desk] .app .rp-stage{transform:scale(.57)}\n #senspool-telefon[data-view=desk] .app .rp-questions h3,#senspool-telefon[data-view=desk] .app .rp-devices .subt{margin-top:1px}\n #senspool-telefon[data-view=desk] .app .rp-title{text-align:left;font-size:22px}\n #senspool-telefon[data-view=desk] .app .rp-home .quick{grid-template-columns:1fr}\n #senspool-telefon[data-view=desk] .app .rp-home .secondaryrow{grid-template-columns:1fr 1fr}\n}\n@media(min-width:840px){#senspool-telefon[data-view=desk] .app .rp-home .quick{grid-template-columns:1fr 1fr}}\n@media(max-width:355px){#senspool-telefon .app .rp-stage{transform:scale(.46)}#senspool-telefon .app .rp-cover{height:204px}#senspool-telefon .rp-copy p{font-size:15px}}\n@media(max-width:405px){#senspool-telefon .rp-dot{display:none}}\n:host{display:block;width:100%;overflow:visible;position:relative;font-family:SPDM,DM,Arial,sans-serif}\n#senspool-telefon{font:400 16px/1.41 SPDM,DM,Arial,sans-serif;box-sizing:border-box;gap:10px;padding:0;container-name:pool;container-type:inline-size}\n#senspool-telefon .sp-frame{font:400 16px/1.41 SPDM,DM,Arial,sans-serif;text-align:left;overflow:hidden}\n#senspool-telefon *{box-sizing:border-box}\n#senspool-telefon button{cursor:pointer}\n#senspool-telefon button:disabled{cursor:default}\n#senspool-telefon button:focus-visible{outline:3px solid #ee9e17;outline-offset:-3px}\n#senspool-telefon .rp-selector{position:relative;max-width:100%;border-radius:16px;box-shadow:0 1px 5px #03162222}\n#senspool-telefon .rp-selector button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px}\n#senspool-telefon .rp-selector button:not([aria-pressed=true]):hover{background:#d5e4e6}\n#senspool-telefon .app .top .off:after{content:'';position:absolute;top:50%;left:17%;width:66%;height:2px;box-shadow:0 -1px 0 white;background:#9c312e;transform:rotate(-48deg)}\n#senspool-telefon .app .scroll{scrollbar-color:#75aeb2 transparent;scrollbar-width:thin}\n#senspool-telefon .app .square:not(.off){color:#006e73;background:#e6f8f6}\n#senspool-telefon .app .top .square[data-a=\"nav:alerts\"]{color:#15425a;background:transparent}\n#senspool-telefon .app .tick{font-size:13px;font-weight:700}\n#senspool-telefon .app .top .current svg{margin:0}\n#senspool-telefon .app .rp-copy{border:1px solid #cde2e6;border-radius:16px;padding:14px;margin-top:8px;color:#0c3645}\n#senspool-telefon .rp-reader.urgent .rp-copy{background:#fff3ee;border-color:#ffcaae}\n#senspool-telefon .rp-reader.attention .rp-copy{background:#fff9e6;border-color:#f5dc8e}\n#senspool-telefon .rp-reader.done .rp-copy{background:#e5f8ee;border-color:#a1e2c5}\n#senspool-telefon .rp-reader .rp-copy small{color:#006a6e;font-size:12px;letter-spacing:.065em;margin:0}\n#senspool-telefon .rp-reader.attention .rp-copy small{color:#80470a}\n#senspool-telefon .rp-reader.urgent .rp-copy small{color:#9a3015}\n#senspool-telefon .rp-reader.done .rp-copy small{color:#096544}\n#senspool-telefon .rp-reader .rp-copy p{font-size:16px;line-height:1.43;margin-top:6px;max-width:55ch}\n#senspool-telefon .rp-reader .rp-copy p+p{border-top:1px solid #103e4824;margin-top:10px;padding-top:10px}\n#senspool-telefon .rp-reader .rp-copy .rp-fact{margin-top:9px;font-size:14px;font-weight:600;color:#254d5b;overflow-wrap:anywhere}\n#senspool-telefon .rp-small .rp-copy{padding:10px 12px}\n#senspool-telefon .rp-small .rplabel{display:flex;align-items:center}\n#senspool-telefon .rp-small .rplabel .droid{display:inline-block;width:38px;height:38px}\n#senspool-telefon .rp-dialog .rp-choice .main{margin-top:9px}\n#senspool-telefon .rp-choice h3{margin:14px 0 0;font-size:17px}\n#senspool-telefon .rp-finish{background:#e1f7f1;border-radius:14px;padding:12px;margin:10px 0}\n#senspool-telefon .rp-finish p{font-size:15px;margin-top:5px}\n#senspool-telefon .app .rp-dialog .rp-cover{height:163px}\n#senspool-telefon .app .rp-dialog .rp-stage{transform:scale(.38)}\n#senspool-telefon .app .rp-dialog .rp-sun{height:38px;width:38px}\n#senspool-telefon .app .rp-dialog .rp-speech{bottom:8px;left:8px;gap:6px}\n#senspool-telefon .app .rp-dot{font-size:12px}\n#senspool-telefon .app .rp-voice{grid-template-columns:1.2fr 1fr;gap:7px;margin-top:8px}\n#senspool-telefon .app .rp-questions .quick{margin-top:11px}\n#senspool-telefon .app .rp-speech{font-size:13px}\n#senspool-telefon .app .rp-voice button{margin:0}\n#senspool-telefon .app .rp-choice .secondary{line-height:1.36}\n#senspool-telefon .app .rp-choice .textbtn{min-height:44px}\n#senspool-telefon .sp-end{font-size:12px;padding:7px 4px 9px}\n#senspool-telefon .rp-cover .rp-speech strong{font-size:13px}\n#senspool-telefon .app .guide p,#senspool-telefon .app .myturn p,#senspool-telefon .app .hint{font-size:16px}\n#senspool-telefon .app .option b{font-size:15px}\n#senspool-telefon .app .option small,#senspool-telefon .app .pair,#senspool-telefon .app .top button.current{font-size:14px}\n#senspool-telefon .app .rp-voice button{font-size:14px;padding-inline:5px}\n#senspool-telefon .app .tab{font-size:12px}\n#senspool-telefon .app .rp-title{font-size:21px;text-wrap:balance}\n#senspool-telefon .app .case-list{display:grid;grid-template-columns:1fr;gap:8px}\n#senspool-telefon .app .case-list .option{margin:0;min-height:70px}\n#senspool-telefon .app .case-list .option:hover,#senspool-telefon .app .secondary:hover{background:#eefbfa;border-color:#65a6a6}\n#senspool-telefon .app .case-list .option:active{transform:translateY(1px)}\n#senspool-telefon .app .guide-top small{font-size:12px}\n#senspool-telefon .app .rp-small .rp-cover{display:none}\n#senspool-telefon .app .re-open{margin:0 0 10px 0;background:#fff3de;border:1px solid #e6c287;color:#672a0c;min-height:42px;font-size:14px}\n#senspool-telefon[data-view=phone] .app{height:clamp(526px,calc(100dvh - 158px),750px)}\n#senspool-telefon[data-view=desk] .sp-frame .app{min-height:clamp(536px,calc(100dvh - 170px),730px)}\n#senspool-telefon[data-view=desk] .app .scroll .case-list{max-width:none}\n#senspool-telefon[data-view=desk] .app .scroll .rp-panel{max-width:none}\n#senspool-telefon[data-view=desk] .app .scroll .rp-home{max-width:none}\n#senspool-telefon[data-view=desk] .app .top{padding-inline:13px}\n#senspool-telefon .app .option>svg:first-of-type:not(:last-child){margin-right:4px}\n#senspool-telefon .app .rp-dialog .rp-dash-left,#senspool-telefon .app .rp-dialog .rp-dash-right{min-width:0}\n@media(min-width:660px){\n #senspool-telefon[data-view=desk] .app .rp-choice h3{margin:3px 0 7px}\n #senspool-telefon[data-view=desk] .app .rp-questions .quick{margin:0 0 15px}\n #senspool-telefon[data-view=desk] .app .scroll .rp-dialog .rp-cover{height:245px}\n #senspool-telefon[data-view=desk] .app .scroll .rp-dialog .rp-stage{transform:scale(.565)}\n #senspool-telefon[data-view=desk] .app .scroll .case-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n #senspool-telefon[data-view=desk] .app .scroll .case-list .option{padding:12px}\n #senspool-telefon[data-view=desk] .app .scroll .heading,#senspool-telefon[data-view=desk] .app .scroll .case-lead{max-width:none}\n #senspool-telefon[data-view=desk] .app .foot .tab{font-size:14px}\n #senspool-telefon[data-view=desk] .app .rp-title{font-size:23px;margin-top:0}\n}\n@container pool (max-width:375px){\n #senspool-telefon .app .rp-title{font-size:18px}\n #senspool-telefon .app .rp-cover .rp-dot{display:none}\n #senspool-telefon .app .top .current{font-size:12px}\n #senspool-telefon .app .rp-voice button{font-size:13px}\n #senspool-telefon .app .rp-reader .rp-copy{padding:10px}\n #senspool-telefon .app .rp-reader .rp-copy p{font-size:15px}\n #senspool-telefon .app .rp-speech{font-size:12px;gap:4px;padding-inline:7px}\n #senspool-telefon .app .top{padding-inline:4px}\n #senspool-telefon .app .top button{width:auto}\n #senspool-telefon .app .top .square{width:37px}\n #senspool-telefon .app .tab{font-size:11px}\n #senspool-telefon .app .qa{padding:8px 3px;font-size:13px}\n #senspool-telefon .app .scroll{padding:9px}\n}\n@media(max-height:760px){\n #senspool-telefon[data-view=phone] .app .rp-dialog .rp-cover{height:139px}\n #senspool-telefon[data-view=phone] .app .rp-dialog .rp-stage{transform:scale(.33)}\n #senspool-telefon[data-view=phone] .app .rp-title{font-size:18px;margin:1px 0 8px}\n}\n@media(prefers-reduced-motion:reduce){#senspool-telefon *{scroll-behavior:auto!important;transition:none!important;animation:none!important}}\n#senspool-telefon .rp-stage{perspective:none}\n#senspool-telefon .rp-figure{transform-style:flat}\n#senspool-telefon .rp-photo.rp-head{width:162px;height:142px;left:-65px;top:-377px;background-position:-449px -185px;clip-path:none;overflow:hidden;border-radius:50%;transform-origin:80px 134px;z-index:5}\n#senspool-telefon .rp-head .rp-mouth{top:83px;left:33px}\n#senspool-telefon .rp-figure .rp-rear{z-index:1}\n#senspool-telefon .rp-figure .rp-collar{z-index:2}\n#senspool-telefon .rp-figure .rp-torso{z-index:3}\n#senspool-telefon[data-view=desk] .app .rp-title{text-align:left}\n#senspool-telefon[data-view=desk] .sp-frame .app{min-height:clamp(530px,calc(100dvh - 220px),646px)}\n#senspool-telefon[data-view=desk] .app .rp-dialog .rp-choice .main{margin-top:12px}\n#senspool-telefon .app .rp-panel .rp-choice h3{margin-top:12px}\n@media(min-width:660px){#senspool-telefon[data-view=desk] .app .rp-panel .rp-choice h3{margin-top:0}}\n:host(:not([data-solo])) #senspool-telefon[data-view=phone] .app{height:clamp(464px,calc(100dvh - 294px),712px)}\n:host([data-max]) #senspool-telefon[data-view=phone] .app{height:clamp(468px,calc(100dvh - 194px),784px)}\n#senspool-telefon .app .waiting-event{display:block;color:#385364;font-size:14px;padding:11px 12px;background:#fff;border:1px solid #d5e6e9;border-radius:12px;margin:6px 0}\n#senspool-telefon .app .waiting-event strong{display:block;margin-bottom:3px}\n#senspool-telefon .app .rp-small .rplabel small{overflow-wrap:anywhere}\n#senspool-telefon .app .rp-choice .rp-feedback{font-size:14px}\n#senspool-telefon .app .rp-choice .main,#senspool-telefon .app .rp-choice .secondary{min-height:45px}\n#senspool-telefon .app .rp-copy p.pronouncing:not(:only-of-type){border-left:3px solid #127476;padding-left:9px}\n\n</style><div id=\"senspool-telefon\" lang=\"cs\" data-view=\"phone\">\n  <div class=\"rp-selector\" aria-label=\"Zobrazení\" role=\"group\">\n    <button type=\"button\" class=\"cursor-interaction\" data-viewto=\"phone\" aria-pressed=\"true\">___MOBILE___Mobil</button>\n    <button type=\"button\" class=\"cursor-interaction\" data-viewto=\"desk\" aria-pressed=\"false\">___DESKTOP___Dashboard</button>\n  </div>\n  <div class=\"sp-frame\">\n    <div class=\"sp-cap\"><span>UCS Pool</span><i aria-hidden=\"true\"></i><span>DEMO</span></div>\n    <section class=\"app\" aria-label=\"Interaktivní demo UCS Pool\">\n      <div class=\"top\"></div>\n      <div class=\"simtime\"></div>\n      <div class=\"scroll\" role=\"region\" aria-label=\"Posuvná obrazovka bazénu\" aria-live=\"polite\"></div>\n      <div id=\"whisper\" role=\"status\" hidden></div>\n      <nav class=\"foot\" aria-label=\"Ovládání bazénu\"></nav>\n    </section>\n    <div class=\"sp-end\">Simulace · Bez připojení ke skutečnému bazénu</div>\n  </div>\n</div>\n".replace('___MOBILE___',I('phone',18)).replace('___DESKTOP___',I('desktop',21));
const root=shadow.getElementById('senspool-telefon');
const akCSS=document.createElement('style');akCSS.textContent="\n#senspool-telefon .sp-frame .app .ak-home{line-height:1.28;color:#113c4f}\n#senspool-telefon .sp-frame .app .ak-home button:focus-visible{outline:2px solid #006e78;outline-offset:2px}\n#senspool-telefon .sp-frame .app .ak-poolhead{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:13px}\n#senspool-telefon .sp-frame .app .ak-pool-name{display:flex;align-items:center;gap:9px;font-weight:750;text-align:left;padding:0;min-width:0}\n#senspool-telefon .sp-frame .app .ak-pool-name img{width:37px;height:37px;object-fit:cover;border-radius:7px}\n#senspool-telefon .sp-frame .app .ak-poolhead em{font-style:normal;color:#01858b}\n#senspool-telefon .sp-frame .app .ak-mode-row{display:flex;gap:8px;align-items:center;margin-bottom:10px}\n#senspool-telefon .sp-frame .app .ak-mode{display:flex;flex-direction:column;align-items:stretch;flex:1;background:#e8f4f4;border:1px solid #83aeb5;border-radius:10px;padding:8px 11px;text-align:left}\n#senspool-telefon .sp-frame .app .ak-mode strong{display:flex;justify-content:space-between;align-items:center;font-size:20px;font-weight:780}\n#senspool-telefon .sp-frame .app .ak-mode small{font-size:11px;line-height:1.4;font-weight:650}\n#senspool-telefon .sp-frame .app .ak-mode-status{background:#d9f6e5;color:#14613b;border-radius:8px;padding:2px 6px;margin-left:4px}\n#senspool-telefon .sp-frame .app .ak-mode-status.bad{background:#ffdfdc;color:#a21c30}\n#senspool-telefon .sp-frame .app .ak-bell{padding:10px;border-radius:14px;background:#fff;color:#00656b;min-width:42px}\n#senspool-telefon .sp-frame .app .ak-advisor{background:#c9ebee;border-radius:15px;padding:7px;margin-bottom:11px}\n#senspool-telefon .sp-frame .app .ak-advisor.warn{background:#fff1cd}#senspool-telefon .sp-frame .app .ak-advisor.stop{background:#fce0e0}\n#senspool-telefon .sp-frame .app .ak-advisor-body{display:flex;align-items:center;gap:6px;margin-bottom:6px}\n#senspool-telefon .sp-frame .app .ak-message{background:#fff;border:1px solid #b2d3d9;border-radius:13px;padding:10px 11px;flex:1;display:grid;gap:7px}\n#senspool-telefon .sp-frame .app .ak-message>small{font-size:11px;font-weight:700;color:#1d6b7b}#senspool-telefon .sp-frame .app .ak-message>strong{font-size:15px;line-height:1.35}\n#senspool-telefon .sp-frame .app .ak-detail{color:#176b7c;font-weight:750;text-align:left;font-size:12px;padding:2px 0}\n#senspool-telefon .sp-frame .app .ak-advisor .mascot-link{display:grid;place-items:center;min-width:58px;align-self:stretch;border-radius:12px;padding:0;overflow:hidden}\n#senspool-telefon .sp-frame .app .ak-advisor .droid{width:61px;height:74px;border-radius:12px;margin:0;background-size:640% 640%;background-position:39.6% 18%}\n#senspool-telefon .sp-frame .app .ak-ask{background:#006b70;color:white!important;border-radius:10px;display:block;width:100%;padding:12px 6px;font-weight:750;font-size:13px}\n#senspool-telefon .sp-frame .app .ak-weather{display:grid;grid-template-columns:1fr .8fr 1.15fr;align-items:center;gap:6px;border-radius:12px;background:linear-gradient(155deg,#315b6f,#123e51);color:#fff;padding:12px 10px;margin-bottom:10px}\n#senspool-telefon .sp-frame .app .ak-weather b{display:block;font-size:13px}#senspool-telefon .sp-frame .app .ak-weather small{display:block;font-size:10px;line-height:1.4}#senspool-telefon .sp-frame .app .ak-weather-label{grid-column:1/-1;color:#e3f3f5}\n#senspool-telefon .sp-frame .app .ak-goal{padding:7px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f4fffe;color:#153e50!important;border-radius:8px;font-size:12px}#senspool-telefon .sp-frame .app .ak-weather .ak-goal small{font-weight:700}\n#senspool-telefon .sp-frame .app .ak-outside{color:#fff!important;padding:7px 4px;background:#1a4c65;border:1px solid #78a1b0;border-radius:8px;white-space:normal}\n#senspool-telefon .sp-frame .app .ak-heading{font-size:17px;margin:7px 0 6px;font-weight:800;letter-spacing:-.03em}\n#senspool-telefon .sp-frame .app .ak-devices{display:flex;gap:5px;margin-bottom:10px}\n#senspool-telefon .sp-frame .app .ak-device{flex:1;min-width:0;min-height:48px;color:white!important;text-align:center;padding:7px 3px;border-radius:10px;font-size:12px;font-weight:750;overflow-wrap:anywhere}\n#senspool-telefon .sp-frame .app .ak-device small{display:block;font-size:12px;font-weight:700}#senspool-telefon .sp-frame .app .ak-device.on{background:#0b7945}#senspool-telefon .sp-frame .app .ak-device.off{background:#bc2540}#senspool-telefon .sp-frame .app .ak-device:disabled{opacity:.55}\n#senspool-telefon .sp-frame .app .ak-cards{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:0 0 9px}\n#senspool-telefon .sp-frame .app .ak-measure{display:grid;gap:4px;min-width:0;--metric-bg:#ebf3f7;--metric-edge:#b2cad2;--metric-text:#1c4656}#senspool-telefon .sp-frame .app .ak-measure.green{--metric-bg:#c3f3d9;--metric-edge:#7ac8a4;--metric-text:#0c4e3b}#senspool-telefon .sp-frame .app .ak-measure.amber{--metric-bg:#ffe1a3;--metric-edge:#f3be70;--metric-text:#71410a}#senspool-telefon .sp-frame .app .ak-measure.red{--metric-bg:#ffcbcc;--metric-edge:#da828d;--metric-text:#802132}\n#senspool-telefon .sp-frame .app .ak-metric{display:block;width:100%;text-align:left;background:linear-gradient(150deg,#ffffff33,transparent),var(--metric-bg);color:var(--metric-text)!important;border:1px solid var(--metric-edge);border-radius:11px;padding:8px 9px;min-height:80px}\n#senspool-telefon .sp-frame .app .ak-metric-label{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:750}#senspool-telefon .sp-frame .app .ak-metric-label span{margin-left:auto;font-size:18px}#senspool-telefon .sp-frame .app .ak-metric strong{display:block;font-size:22px;font-weight:850;line-height:1.1;margin:4px 0}#senspool-telefon .sp-frame .app .ak-metric strong small{font-size:11px;font-weight:750}#senspool-telefon .sp-frame .app .ak-state{font-size:10.5px;font-weight:700}\n#senspool-telefon .sp-frame .app .ak-target{background:var(--metric-bg,#eef7f7);color:var(--metric-text,#17616c)!important;border:1px solid var(--metric-edge,#bbd3d9);border-radius:7px;padding:6px 3px;font-size:11px;font-weight:650;min-height:30px}\n#senspool-telefon .sp-frame .app .ak-energy{display:flex;align-items:center;justify-content:space-between;text-align:left;gap:8px;width:100%;padding:10px;border:1px solid #b9dbe5;background:#e2f1f8;border-radius:10px;font-size:12px;font-weight:700}#senspool-telefon .sp-frame .app .ak-energy small{display:block;color:#567380;font-size:11px;font-weight:400}\n#senspool-telefon .sp-frame .app .ak-cans{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-top:8px}#senspool-telefon .sp-frame .app .ak-can{padding:0;background:none;min-width:0}\n#senspool-telefon .sp-frame .app .ak-tank{position:relative;display:grid;align-items:center;min-height:82px;isolation:isolate;border:2px solid #688b9b;border-radius:11px;background:white;text-align:center}\n#senspool-telefon .sp-frame .app .ak-tank:before{content:'';position:absolute;left:13%;top:-9px;width:28px;height:7px;background:#688b9b;border-radius:4px 4px 0 0}#senspool-telefon .sp-frame .app .ak-tank:after{content:'';position:absolute;right:13%;top:-12px;width:38%;height:13px;border:3px solid #688b9b;border-bottom:0;border-radius:7px 7px 0 0;z-index:-1}\n#senspool-telefon .sp-frame .app .ak-tank i{position:absolute;bottom:0;left:0;right:0;height:var(--pct);background:var(--liquid);border-radius:0 0 8px 8px;z-index:-1}#senspool-telefon .sp-frame .app .ak-tank span{font-size:12px;font-weight:700;line-height:1.3}#senspool-telefon .sp-frame .app .ak-tank strong{display:block;font-size:19px}\n#senspool-telefon .sp-frame .app .ak-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:12px}#senspool-telefon .sp-frame .app .ak-action{border-radius:8px;background:#e0f1f1;border:1px solid #bdd6db;padding:10px 5px;font-size:12px;font-weight:750}\n#senspool-telefon[data-view=phone] .app .foot{grid-template-columns:repeat(3,1fr)}#senspool-telefon[data-view=phone][data-current=home] .app .top{display:none}\n#senspool-telefon[data-view=phone][data-current=home] .sp-frame .app{grid-template-rows:auto minmax(0,1fr) auto}\n#senspool-telefon[data-view=phone][data-current=home] .app .scroll{padding:8px 10px 15px}\n#senspool-telefon[data-view=phone] .app .foot .tab{font-size:11px}\n@media (min-width:660px){#senspool-telefon[data-view=desk] .ak-home{grid-template-columns:1fr 1fr;gap:18px}#senspool-telefon[data-view=desk] .ak-cards{grid-template-columns:repeat(2,1fr)}#senspool-telefon[data-view=desk] .ak-advisor .droid{width:80px;height:85px}}\n\n#senspool-telefon .sp-frame .app .ak-device{text-align:center;padding:7px 3px}\n#senspool-telefon .sp-frame .app .ak-ask{text-align:center}\n#senspool-telefon .sp-frame .app .ak-metric{box-shadow:inset 0 1px 5px #ffffff38}\n#senspool-telefon .sp-frame .app .ak-goal{text-align:center}\n#senspool-telefon .sp-frame .app .ak-bell{display:flex;justify-content:center;align-items:center;gap:3px}\n#senspool-telefon .sp-frame .app .ak-target{text-align:center}\n#senspool-telefon .sp-frame .app .ak-poolhead strong{white-space:nowrap}\n";akCSS.textContent += `
#senspool-telefon .sp-frame .app .ak-notice-actions{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px}
#senspool-telefon .sp-frame .app .ak-notice-actions .ak-detail{display:flex;align-items:center;gap:3px;min-height:28px}
#senspool-telefon .sp-frame .app .ak-cans{margin:8px 0 14px}
#senspool-telefon .sp-frame .app .ak-offer{background:#fff5d8;border:1px solid #e6bf60;border-radius:12px;padding:12px;margin:0 0 12px;color:#664719}
#senspool-telefon .sp-frame .app .ak-offer p{margin:6px 0 10px;font-size:13px}
#senspool-telefon .sp-frame .app .ak-demo-controls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;padding:10px 0;margin-top:12px;border-top:1px dashed #9ebcc2}
#senspool-telefon .sp-frame .app .ak-demo-controls small{grid-column:1/-1;color:#527584;font-size:11px}
#senspool-telefon .sp-frame .app .ak-demo-controls button{padding:10px 5px}
#senspool-telefon .sp-frame .app .ak-pool-name img{width:53px;height:40px}
#senspool-telefon .sp-frame .app .ak-mode strong{font-size:17px}
#senspool-telefon .sp-frame .app .ak-mode{padding:6px 10px}
`;
shadow.appendChild(akCSS);

const gestureCSS=document.createElement('style');gestureCSS.textContent=`
#senspool-telefon .rp-stage .rp-joint,#senspool-telefon .rp-stage .rp-wrist{display:none}
#senspool-telefon .rp-stage.rp-puzzled .rp-joint{position:absolute;display:block;top:-199px;left:-96px;height:44px;width:43px;box-shadow:inset 0 0 0 2px #989087;background:radial-gradient(circle at 30% 20%,#fff,#ccc 50%,#888);border-radius:50%}
#senspool-telefon .rp-stage.rp-puzzled .rp-wrist{position:absolute;display:block;left:-154px;top:-233px;width:32px;height:32px;background:radial-gradient(circle at 42% 31%,#a7a5a2,#716f6d 60%,#151616);border-radius:50%}
#senspool-telefon .rp-stage.rp-puzzled .rp-hand{transform-origin:376px 345px}
`;shadow.appendChild(gestureCSS);
 const screenPane=root.querySelector('.scroll');
 let haul=null;
 screenPane.addEventListener('pointerdown',e=>{
   if(e.pointerType!=='mouse'||e.button!==0||screenPane.scrollHeight<=screenPane.clientHeight||e.target.closest('input,textarea,select,label,button.tr-plot')||e.clientX>=screenPane.getBoundingClientRect().left+screenPane.clientWidth)return;
   haul={id:e.pointerId,y:e.clientY,top:screenPane.scrollTop,moved:false};
 });
 screenPane.addEventListener('pointermove',e=>{
   if(!haul||e.pointerId!==haul.id||!(e.buttons&1))return;
   const delta=haul.y-e.clientY;
   if(!haul.moved&&Math.abs(delta)<6)return;
   if(!haul.moved){
     haul.moved=true;
     screenPane.setPointerCapture(e.pointerId);
     screenPane.classList.add('mouse-drag');
     window.getSelection()?.removeAllRanges();
   }
   e.preventDefault();
   screenPane.scrollTop=haul.top+delta;
 });
 function endHaul(e){
   if(haul&&e.pointerId===haul.id){
     screenPane.classList.remove('mouse-drag');
     haul=null;
   }
 }
 screenPane.addEventListener('pointerup',endHaul);
 screenPane.addEventListener('pointercancel',endHaul);
 screenPane.addEventListener('lostpointercapture',endHaul);
 screenPane.addEventListener('pointerleave',e=>{if(haul&&!haul.moved)endHaul(e)});
/* sp-audited-v1 */
/* UCS Pool interactive preview. Virtual minutes only. No hardware/network interface. */
const fmt=(n,d=1)=>Number(n).toLocaleString('cs-CZ',{minimumFractionDigits:0,maximumFractionDigits:d});
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const start=32*1440+600;
function clock(m){return [Math.floor(m%1440/60),Math.floor(m%60)].map(n=>String(n).padStart(2,'0')).join(':')}
const stamp=m=>'Den '+(Math.floor(m/1440)+1)+' · '+clock(m);
const modes={
 auto:['Automatický','sliders','Chci si jen zaplavat.','Spouštím filtraci podle plánu a dvakrát denně kontroluji dezinfekci. Vy nemusíte nastavovat časy.',720,360],
 priority:['Priorita dezinfekce','ph','Důraz na dezinfekci.','Častější kontrola vody v modelovém režimu. Při závadě vždy platí ochrany.',360,480],
 weekend:['Víkend','sun','Přijde celá rodina.','Když se koupete častěji, zkontroluji dezinfekci až čtyřikrát za den. Změny vody pak zachytím dřív.',360,480],
 away:['Dovolená','pool','Odjíždím na pár dní.','Během cesty omezím provoz. Před návratem se vrátím k automatické péči.',1440,180],
 eco:['Energetický','leaf','Koupeme se méně.','Zkrátím plán filtrace a dál hlídám vodu. Když bude potřeba úprava vody, filtraci znovu zapnu.',1440,180],
 winter:['Zima','snow','Bazén zůstává v provozu.','Sleduji teplotu, pH a dezinfekci. V této ukázce v zimě nedávkuji. Zimní dohled nenahrazuje zazimování.',720,60]
};
const key='ucspool-sens-demo-cz-dec22-6';
function initial(){
 const a={ver:6,m:start,mode:'auto',powers:[420,190,1900,21,24,16,95,50],phGoal:7.3,orpGoal:700,manualMode:false,manualOut:Array(8).fill(false),wash:false,passport:{place:'',water:'vodovod',length:7,width:3,depth:1.5,frost:'seasonal'},presentation:0,weekEnabled:false,week:Array.from({length:7},()=>['08:00','14:00']),modeAt:start,next:start+720,returnAt:0,prepAt:0,goal:23,air:24,name:'Ukázkový bazén',poolType:'in',size:31.5,v:[7.27,704,22.4,4],salttarget:4,source:'chlor',pump:true,heat:true,fill:[75,50],aux:['air','uv','light'],timers:[0,0,0],manual:0,energy:0,history:[],diary:[],log:[],events:{},job:null,word:'Vodu jsem zkontroloval. Hodnoty jsou v pořádku. Teď nemusíte nic dělat.',title:'O bazén je postaráno',last:'start',since:start};
 for(let i=2880;i>=0;i--){const x=i/5;a.history.push([start-i*15,7.27+.055*Math.sin(x),679+13*Math.sin(.63*x),22.4+.55*Math.sin(x*.31),4+.02*Math.sin(x*.18),7.8+.06*Math.sin(x*.18),i%96<24?1:0,i%96<24?1:0,0])}
 a.history[a.history.length-1]=[a.m,...a.v,7.8,1,1,0];
 a.log=[{m:start,text:'Voda je v nastaveném rozmezí. Začíná ukázka.'},{m:start-40,text:'Filtrace běží podle plánu.'}];return a;
}
let s=initial(),persist=true,speaking=false;
try{let past=JSON.parse(localStorage.getItem(key));if(past&&past.ver===6&&Object.keys(modes).indexOf(past.mode)>=0&&Array.isArray(past.history)&&Array.isArray(past.aux)&&past.events&&past.v.length===4)s=past}catch(_){persist=false}
s.powers??=[420,190,1900,21,24,16,95,50];s.phGoal??=7.3;s.orpGoal??=700;s.manualMode??=false;s.manualOut??=Array(8).fill(false);s.wash??=false;s.passport??={place:'',water:'vodovod',length:7,width:3,depth:1.5,frost:'seasonal'};s.presentation??=0;s.weekEnabled??=false;s.week??=Array.from({length:7},()=>['08:00','14:00']);
function save(){try{localStorage.setItem(key,JSON.stringify(s));persist=true}catch(_){persist=false}}

function log(text){s.log.unshift({m:s.m,text});s.log.length=Math.min(180,s.log.length)}
function note(title,message,what='done'){s.title=title;s.word=message;s.last=what;s.since=s.m;log(title+' · '+message)}
function sample(){if(s.history.length&&s.history[s.history.length-1][0]===s.m)s.history.pop();s.history.push([s.m,...s.v,conductivity(),outputs().reduce((bits,on,i)=>bits+(on?1<<i:0),0),outputs()[0]&&!blocked()?1:0,s.events.flood?1:0]);while(s.history.length>1&&s.history[0][0]<s.m-43200)s.history.shift()}
const conductivity=()=>Math.max(.35,.6+1.8*s.v[3]); // synthetic indication, not calibrated conversion
const blocked=()=>!!s.events.flood||!!s.events.flow;
const mode=()=>modes[s.mode];
const checkInterval=()=>s.presentation||mode()[4];
const hm=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
const planned=()=>{if(s.weekEnabled&&s.mode!=='winter'){const d=Math.floor(s.m/1440)%7,now=s.m%1440,[a,b]=s.week[d].map(hm),[pa,pb]=s.week[(d+6)%7].map(hm);return a<b?now>=a&&now<b||pa>pb&&now<pb:a>b&&now>=a||pa>pb&&now<pb}return ((s.m-s.modeAt)%mode()[4])<mode()[5]*mode()[4]/1440};
const order=['flood','flow','frost','ph','orp','can','salt'];
const pending=()=>{const p=order.filter(k=>s.events[k]);const rank=k=>k==='flood'?0:k==='flow'?1:s.events[k].stage==='service'?2:3;return p.sort((a,b)=>rank(a)-rank(b))};
const jobOK=()=>!blocked()&&s.mode!=='winter'&&!s.manualMode&&!s.wash;
// In the preview a paused treatment can only finish with a separate simulated measurement.
function reviewKey(){
 if(!jobOK()||s.job)return null;
 const k=s.events.ph?'ph':'orp';
 return s.events[k]?.stage==='recheck'?k:null;
}
function outputs(){
 const flood=!!s.events.flood,flow=!!s.events.flow;
 if(s.wash||s.manualMode){
  if(flood||flow)return Array(8).fill(false);
  if(s.wash)return [!!s.manualOut[0],false,false,false,false,false,false,false];
  const a=s.manualOut.map((on,i)=>!!on&&labels()[i]!=='Nezapojeno');
  if(!a[0])for(let i=1;i<8;i++)if(i<5||s.aux[i-5]!=='light')a[i]=false;
  if(s.mode==='winter'){a[1]=a[3]=a[4]=false}
  if(!s.fill[0])a[3]=false;if(!s.fill[1])a[4]=false;
  if(a[3])a[1]=a[4]=false;if(a[1])a[4]=false;return a;
 }
 const timedWater=s.aux.some((k,i)=>k!=='none'&&k!=='light'&&s.timers[i]>s.m);
 const run=!flood&&!flow&&(planned()||s.manual>s.m||!!s.job||timedWater||!!reviewKey());
 const move=run;
 const warm=move&&s.heat&&s.mode!=='winter'&&s.mode!=='away'&&s.v[2]+.01<s.goal;
 const ph=jobOK()&&move&&s.pump&&s.fill[0]>0&&s.job?.type==='ph'&&s.m<s.job.off;
 const ox=jobOK()&&move&&!ph&&s.job?.type==='orp'&&s.m<s.job.off;
 return [run,ox&&s.source==='salt',warm,ph,ox&&s.source==='chlor'&&s.fill[1]>0,...s.aux.map((k,i)=>!flood&&k!=='none'&&s.timers[i]>s.m&&(k==='light'||move))];
}
const auxNames={none:'Nezapojeno',light:'Světlo',air:'Vzduchovač',uv:'UV lampa',jet:'Protiproud',water:'Vodní atrakce'};
function labels(){return ['Filtrace',s.source==='salt'?'Solinátor':'Nezapojeno',s.heat?'Ohřev':'Nezapojeno',s.pump?'Dávkovač pH':'Nezapojeno',s.source==='chlor'?'Kapalný chlor':'Nezapojeno',...s.aux.map(k=>auxNames[k])]}
function pauseJob(){
 if(!s.job)return;
 const j=s.job,e=s.events[j.type];s.job=null;
 if(e){
  e.stage='recheck';e.left=Math.max(1,j.end-s.m);e.partial=s.m<j.off;
  log('Úprava vody se přerušila. Dávku neopakuji. Po obnovení oběhu vodu znovu změřím.');
 }
}
function setMode(k){
 if(!Object.prototype.hasOwnProperty.call(modes,k))return;
 if(k==='winter')pauseJob();
 s.manualMode=false;s.wash=false;s.manualOut=Array(8).fill(false);s.mode=k;s.modeAt=s.m;s.next=s.m+checkInterval();s.manual=0;
 if(k!=='away'){s.returnAt=0;s.prepAt=0}
 if(k==='winter'||k==='away')s.timers=[0,0,0];
 note('Režim '+modes[k][0],modes[k][3],'mode');
 if(k==='away'&&s.returnAt)s.word+=' Návrat máte v plánu na '+stamp(s.returnAt)+'.';
 if(blocked())s.word='Režim jsem uložil. '+(s.events.flood?'Ochrana jímky zůstává aktivní. Do jímky nevstupujte. Kontrolu přenechte servisu.':'Průtok stále chybí. Filtrace, dávkování i ohřev zůstávají vypnuté. Nic nezapínejte.');
 else if(s.events.ph||s.events.orp)s.word+=' Hlášení o vodě zůstává v přehledu.';
 sample();
}
function beginIssue(k,opts={}){
 if(s.events[k])return false;
 const e=s.events[k]={stage:'new',at:s.m,...opts};
 if(k==='flood'){s.manualOut=Array(8).fill(false);pauseJob();s.manual=0;s.timers=[0,0,0];log('Voda v jímce. Všechny výstupy jsou zablokované.')}
 if(k==='flow'){s.manualOut=Array(8).fill(false);pauseJob();s.manual=0;s.timers=s.timers.map((v,i)=>s.aux[i]==='light'?v:0);log('Chybí průtok. Filtraci, dávkování i ohřev jsem zastavil.')}
 if(k==='ph'){if(s.job?.type==='orp')pauseJob();s.v[0]=7.62;log('pH překročilo cílové pásmo. Naměřeno 7,62.')}
 if(k==='orp'){s.v[1]=601;log('Pokles ORP na 601 mV. Kontrola dezinfekce.')}
 if(k==='can'){const n=opts.n||0;if(!n&&s.events.ph?.stage==='failed')s.events.ph.stage='bottle';if(s.job?.type===(n?'orp':'ph')&&s.m<s.job.off)pauseJob();s.fill[n]=0;e.n=n;log('Chybí přípravek v kanystru. Dávejte pozor na skutečnou hladinu.')}
 if(k==='frost'){e.before=s.air;s.air=-2;log('Modelová předpověď na noc hlásí mráz.')}
 if(k==='salt'){s.v[3]=3.6;s.salttarget=4;log('Kontrola soli. Modelové měření 3,6 g/l.')}
 sample();return true;
}
function finish(k,title,msg){s.doneKey=rememberDone(k,title);delete s.events[k];if(s.job?.type===k)s.job=null;note(title,msg,'ok');sample()}
const isAuto=k=>k==='ph'?s.pump:s.source!=='manual';
const empty=k=>k==='ph'?s.fill[0]===0:s.source==='chlor'&&s.fill[1]===0;
function canCorrect(k){return !storyKey()&&(k==='ph'||k==='orp')&&jobOK()&&isAuto(k)&&!empty(k)&&!s.job&&(!s.events.ph||k==='ph')&&s.events[k]&&['new','check'].includes(s.events[k].stage)}
function startJob(k){
 if(!canCorrect(k))return;
 s.events[k].stage='run';s.job={type:k,off:s.m+5,end:s.m+60};
 log(k==='ph'?'Začíná úprava pH. Dezinfekce čeká.':'Začíná úprava dezinfekce podle výbavy bazénu.');
}
function endJob(k=s.job?.type){
 const e=s.events[k];if(!e)return;
 if(e.stage==='recheck'){
  if(reviewKey()!==k||e.left>0)return;
  log('Simulované kontrolní měření po přerušení. Původní dávka se neopakovala.');
  if(e.partial){
   e.stage='service';sample();
   log('Po přerušení odchylka trvá. Další dávku nezkouším. Doporučuji kontrolu servisem.');return;
  }
 }else{
  if(!s.job||s.job.type!==k)return;
  s.job=null;
 }
 if(e.stuck){e.stage='failed';log('Opakované měření neukázalo zlepšení. Další dávku jsem zastavil.');return}
 const next=(e.stage==='recheck'?' Dávku jsem neopakoval.':'')+(pending().some(x=>x!==k)?'':' Další zásah není potřeba.');
 if(k==='ph'){s.v[0]=s.phGoal+.02;finish(k,'pH je zpátky v pásmu','Po promíchání jsem naměřil pH '+fmt(s.v[0],2)+'.'+next)}
 else{s.v[1]=s.orpGoal+2;finish(k,'Dezinfekce je v cíli','Nové měření ukazuje '+fmt(s.v[1],0)+' mV.'+next)}
}
function returnAlert(){
 if(s.events.flood)note('Návrat čeká na kontrolu jímky','Blokace trvá. Všechny výstupy jsou vypnuté až do kontroly servisem.','warn');
 else note('Návrat čeká na obnovení průtoku','Filtrace, ohřev i dávkování zůstávají vypnuté. Otevřete hlášení o průtoku.','warn');
}
function advance(dt){
 dt=clamp(Math.round(dt)||0,0,8*1440);
 const before=s.log[0];let modeChange=false;
 for(let l=0;l<dt;l++){
  const a=outputs(),review=reviewKey();
  s.energy+=a.reduce((z,v,i)=>z+(v?s.powers[i]/1000:0),0)/60;
  if(!blocked()){
   if(a[2])s.v[2]=Math.min(s.goal,s.v[2]+.010*31.5/s.size);
   else s.v[2]+=(s.air-2-s.v[2])*.00011;
   if(!s.events.ph)s.v[0]=s.phGoal+.035*Math.sin((s.m-start)/380);
   if(!s.events.orp)s.v[1]=s.orpGoal-8-13*Math.cos((s.m-start)/350);
  }
  s.m++;
  s.timers.forEach((v,i)=>{if(v===s.m){s.timers[i]=0;note('Časovač skončil','Vypnul jsem '+auxNames[s.aux[i]].toLowerCase()+' podle vašeho nastavení.')}});
  if(s.manual===s.m){s.manual=0;note('Filtrace navíc skončila','Vrátil jsem se k běžnému plánu filtrace.')}
  if(s.job&&s.job.off===s.m){
   const n=s.job.type==='ph'?0:s.source==='chlor'?1:-1;
   if(n>=0){
    s.fill[n]=Math.max(0,s.fill[n]-1);
    if(!s.fill[n]&&!s.events.can)beginIssue('can',{n});
   }
   log('Úprava skončila. Voda se promíchává, čekám na kontrolní měření.');
  }
  if(s.job&&s.job.end<=s.m)endJob();
  if(review&&a[0]&&--s.events[review].left<=0)endJob(review);
  if(s.m>=s.next){s.next=s.m+checkInterval();log(blocked()?'Kontrola vody čeká na odstranění závady.':'Plánovaná kontrola vody · '+mode()[0]+'.')}
  if(s.mode==='away'&&s.prepAt&&s.m>=s.prepAt){
   const ret=s.returnAt;setMode('auto');s.returnAt=ret;
   if(blocked())returnAlert();else note('Připravuji váš návrat',s.heat?'Obnovil jsem běžný režim. Cílem je '+fmt(s.goal)+' °C. Skutečná teplota závisí na výkonu ohřevu a počasí.':'Vrátil jsem se k automatickému provozu. Ohřev není připojený.','mode');modeChange=true;
  }
  if(s.returnAt&&s.m>=s.returnAt){s.returnAt=0;if(blocked())returnAlert();else note('Vítejte zpátky','Váš plán dovolené skončil. Pokračuji v automatickém režimu.','mode');modeChange=true}
  if(s.m%15===0)sample()
 }
 if(before===s.log[0]&&!modeChange)log('Čas v ukázce se posunul o '+dt+' minut.');
 sample();save();
}
function replenish(i,pct){
 s.fill[i]=pct;
 log((i?'Kapalný chlor':'pH minus')+' · potvrzená zásoba '+pct+' %.');
 if(!pct){if(!i&&s.events.ph?.stage==='failed')s.events.ph.stage='bottle';if(s.job?.type===(i?'orp':'ph')&&s.m<s.job.off)pauseJob();if(!s.events.can)beginIssue('can',{n:i});return}
 if(s.events.can&&s.events.can.n===i)finish('can','Zásoba potvrzena','Uložil jsem '+pct+' % pro '+(i?'kapalný chlor':'pH minus')+'. Zásobu budu dál sledovat.');
 const k=i?'orp':'ph';
 if(s.events[k]&&s.events[k].stage==='bottle'){s.events[k].stuck=false;s.events[k].stage='check'}
 if(!s.events.can&&s.fill[1-i]===0&&isAuto(i?'ph':'orp')&&(i||s.source==='chlor'))beginIssue('can',{n:1-i});
}



const cases=[
 ['can','can','Prázdný kanystr','Jak vás bazénář požádá o pomoc?'],
 ['ph','ph','Stoupá pH','Zvládnu to bez vaší pomoci?'],
 ['weak','can','Voda na úpravu nereaguje','Kdy vás požádám o kontrolu?'],
 ['flow','wave','Voda neproudí','Co se hned zastaví?'],
 ['flood','alert','Voda v jímce','Kdy musí přijet technik?'],
 ['orp','orp','Klesá dezinfekce','Přizpůsobím se vašemu vybavení.'],
 ['salt','salt','Chybí sůl','Kolik kilo vychází pro váš bazén?'],
 ['frost','snow','V noci má mrznout','Na co vás upozorním předem?']
];
const caseName=k=>k==='ph'&&s.events.ph?.stuck&&['failed','bottle','service'].includes(s.events.ph.stage)?'Voda na úpravu nereaguje':cases.find(x=>x[0]===k)?.[2]||'Hlášení';
function needs(k){
 const e=s.events[k],state=e?.stage;
 if(!e)return null;
 const n=k==='ph'?0:1,ph=k==='ph',canName=n?'kapalný chlor':'pH minus';
 const result=(step,title,answer,user,acts,mood='warn')=>({step,title,answer,user,acts,mood});
 if(k==='flood')return state==='new'?result('Blokace','Čidlo hlásí vodu v jímce','Zablokoval jsem automatiku a vypnul všechny výstupy. Časovače už neběží.','Do jímky nevstupujte. Kontrolu přenechte odbornému servisu.',[['dry','Ukázat stav po opadnutí vody']],'stop'):
 result('Kontrola servisem','Jímka je suchá, blokace trvá','Vodu už čidlo nehlásí. Všechny výstupy jsem ale nechal vypnuté.','Nic nezapínejte. Požádejte technika, aby ověřil bezpečný stav.',[['inspect','Technik potvrdil kontrolu']],'stop');
 if(s.events.flood)return result('Čekám','Přednost má ochrana jímky','Výstupy jsou zablokované. Hlášení jsem uložil.','Nejdřív otevřete zprávu o jímce.',[['issue:flood','Otevřít hlášení']],'stop');
 if(k==='flow')return state==='service'?result('Pomoc na místě','Průtok stále chybí','Filtrace, dávkování i ohřev zůstávají vypnuté. V historii je čas výpadku.','Nic nezapínejte. Zavolejte prosím bazénáře a ukažte mu historii hlášení.',[['flowok','Servis obnovil průtok'],['nav:log','Prohlédnout historii']],'stop'):
 result('Ochrana','Voda přestala proudit','Už o tom vím. Filtraci, dávkování i ohřev jsem pozastavil. Teď hlídám, zda se průtok obnoví.','Nic nezapínejte. Pokud se průtok neobnoví, zavolejte bazénáře.',[['flowok','Průtok se obnovil'],['flowbad','Voda stále neproudí']],'stop');
 if(k==='frost')return result('Předpověď','V noci má být −2 °C','Upozorňuji vás s předstihem. Mráz v předpovědi sám o sobě neznamená poruchu.','Ověřte zimní ochranu venkovních částí. Pokud si nejste jistí, požádejte o pomoc bazénáře.',[['weatherok','Ochrana ověřena'],['nav:modes','Prohlédnout režim Zima']]);
 if(k==='can')return result('Zásoba','Prázdný kanystr','Pro přípravek '+(e.n?'kapalný chlor':'pH minus')+' jsem zastavil dávkování. Zásoba v telefonu je odhad.','Zkontrolujte prosím skutečnou hladinu. Až bude přípravek doplněný, potvrďte množství.',[['fill:'+e.n,'Potvrdit množství']]);
 if(k==='salt'){
 const kg=Math.round(Math.max(0,s.salttarget-s.v[3])*s.size*100)/100;
 return result('Modelový výpočet','Rozdíl je '+fmt(kg,2)+' kg soli','Pro '+fmt(s.size,2)+' m³ vody vychází při rozdílu '+fmt(s.salttarget-s.v[3],2)+' g/l právě '+fmt(kg,2)+' kg. Sůl sám nepřidám.','Vlastní měření i cílovou hodnotu vždy ověřte podle výrobce solinátoru. Tady si vyzkoušejte změnu objemu.',[['nav:salt','Přepočítat množství'],['saltok','Ukázat měření po doplnění']],'soft')
 }
 if(s.events.flow)return result('Čekám','Chybí průtok','Dokud voda neproudí, nepokračuji v úpravě vody.','Otevřete upozornění na průtok.',[['issue:flow','Zkontrolovat průtok']],'stop');
 if(e.consult)return result('Kontrola na místě','Kontrola s bazénářem','Dávkování čeká na ověření měření.','Zavolejte bazénáře.',[['nav:log','Ukázat historii bazénáři'],['manualok','Servis potvrdil nápravu v demu']]);
 if(e.story)return result('Společná kontrola',titleOf(k),lines[e.story.step],'Dávkování čeká na ověření.',[['issue:'+k,'Pokračovat v rozhovoru']]);
 if(state==='service')return result('Pomoc na místě','Je čas zavolat bazénáře','Kontrolní měření stále ukazuje odchylku. Další dávku nezkouším. Průběh jsem uložil.','Zavolejte prosím bazénáře a ukažte mu historii hlášení. Ověří měření i zařízení.',[['manualok','Servis ověřil nápravu'],['nav:log','Co ukázat bazénáři?']],'stop');
 if(s.mode==='winter')return result('Zimní dohled','Pouze sleduji vodu','V zimním režimu ukázky nedávkuji. Odchylku vidíte v měření a v historii.','U provozovaného bazénu se poraďte s bazénářem. V ukázce můžete zvolit běžný provoz.',[['nav:modes','Vybrat provozní režim'],['manualok','Ukázat kontrolu po servisu']]);
 if(!ph&&s.events.ph)return result('Čekám','Nejdřív zkontroluji pH','Úpravu pH a dezinfekci neprovádím současně. Žádné další dávkování jsem nespustil.','Otevřete nejdřív hlášení o pH. Tam zjistíte, jestli potřebuji pomoc.',[['issue:ph','Co se děje s pH?']]);
 if(state==='recheck')return result('Kontrolní měření','Dávku neopakuji','Úprava se přerušila. Po promíchání ověřím '+(ph?'pH':'dezinfekci')+' novým měřením. V ukázce zbývá '+e.left+' min.','Nic nezapínejte. Můžete přeskočit čekání a podívat se na výsledek simulace.',[['endjob','Ukázat kontrolní měření']],'soft');
 if(!isAuto(k))return result('Váš bazénář',ph?'Chybí dávkovač pH':'Ruční péče o vodu','Podle vašeho vybavení nemám čím automaticky upravit '+(ph?'pH.':'dezinfekci.')+' Nic jsem nespustil.','Ověřte hodnotu nezávislým testem. Pro radu budu potřebovat výsledek a název přípravku.',[['manualok','Ukázat výsledek po ruční kontrole'],['nav:profile','Změnit výbavu v demu']]);
 if((empty(k)&&state!=='run')||state==='bottle')return result('Vaše pomoc','Kanystr potřebuje doplnit','Dávkování jsem pozastavil. Chybí '+canName+'. Dokud nepotvrdíte zásobu, nebudu pokračovat.','Po doplnění mi potvrďte skutečnou hladinu přípravku.',[['fill:'+n,'Zadat novou hladinu']]);
 if(state==='failed')return result('Vaše pomoc','pH se po hodině nezměnilo','Dávkování jsem zastavil. Než zkusím pokračovat, potřebuji vědět, zda v kanystru ještě něco je.','Podívejte se na hladinu přípravku. V ukázce si můžete vybrat obě možnosti.',[['emptyph','Kanystr je prázdný'],['fullph','Kanystr je plný']]);
 if(state==='run'&&s.job?.type===k){
 const active=s.job.off>s.m;
 return result('Řeším sám',active?'Úprava vody běží':'Čekám na promíchání',active?(ph?'Spustil jsem připojený dávkovač pH. Dezinfekce zatím počká.':s.source==='salt'?'Spustil jsem solinátor. Čerpadlo kapalného chloru zůstává vypnuté.':'Spustil jsem dávkovač kapalného chloru. Solinátor zůstává vypnutý.'):'Další dávku nepřidávám. V '+clock(s.job.end)+' si výsledek ověřím novým měřením.','Úpravu teď hlídám sám. Počkejte na kontrolní měření.',[['endjob','Ukázat kontrolní měření'],['problem:flow','Co když se zastaví průtok?']],'soft')
 }
 if(s.job)return result('Čekám','Probíhá jiná úprava','Vyčkám na výsledek předchozího měření.','Zatím není potřeba zasahovat.',[['issue:'+s.job.type,'Ukázat probíhající úpravu']]);
 return result(state==='check'?'Nová kontrola':'Včasné upozornění',ph?'pH stouplo na 7,62':'Dezinfekce pod cílem',ph?'Cíl je 7,2 až 7,4. Ověřil jsem průtok. Mám připojený dávkovač.'+(s.events.orp?.stage==='recheck'?' Úpravu dezinfekce jsem pozastavil.':''):'ORP kleslo na 601 mV. Máte '+(s.source==='salt'?'solinátor.':'dávkovač kapalného chloru.')+' Zkontroloval jsem průtok.','Nic ručně nezapínejte. Ukážu vám, jak úprava proběhne.',[['startjob',state==='check'?'Ukázat postup po novém měření':'Ukázat automatickou úpravu']])
}
function trigger(k){
 if(!cases.some(x=>x[0]===k))return;
 if(k==='salt'&&s.source!=='salt'){go('saltintro');return}
 if(k==='can'&&!s.pump&&s.source!=='chlor'){go('canintro');return}
 const what=k==='weak'?'ph':k;
 if(what==='ph'&&s.events.ph&&Boolean(s.events.ph.stuck)!==(k==='weak')){
  go('issue',labelFor('ph'));return;
 }
 beginIssue(what,k==='can'?{n:s.pump?0:1}:{stuck:k==='weak'});
 go('issue',labelFor(what));
}
function casesPage(){
 const list=cases.map(([k,ic,t,sub])=>{
 const isPH=k==='weak'||k==='ph',current=isPH?s.events.ph:s.events[k];
 if(isPH&&current&&!!current.stuck!==(k==='weak'))return option('issue:ph',ic,t,'Nejdřív dokončete kontrolu pH.');
 return option('problem:'+k,ic,t,current?'Pokračovat v řešení':sub)
 }).join('');
 return pageHeading('Co se stalo?','scenes')+noticeChoice()+'<p class="case-lead muted hint" data-message="cases">'+lines.cases+'</p><div class="case-list">'+list+'</div>'+btn('nav:reset','Začít znovu s čistým bazénem','textbtn');
}
function handleCase(a,b){
 const k=detail;
 if(a==='flowok'&&s.events.flow&&!s.events.flood){finish('flow','Průtok je obnovený',s.events.ph?.stage==='recheck'||s.events.orp?.stage==='recheck'?'Přerušenou dávku neopakuji. Po promíchání vodu znovu změřím.':'Filtrace se opět řídí zvoleným režimem.');go('result')}
 else if(a==='flowbad'){s.events.flow.stage='service';log('Průtok se neobnovil. Doporučuji kontrolu servisem.');render()}
 else if(a==='dry'){s.events.flood.stage='dry';log('Jímka vyschla. Blokace čeká na technika.');render()}
 else if(a==='inspect'&&s.events.flood?.stage==='dry'){finish('flood','Servis potvrdil kontrolu','Technik v ukázce ověřil bezpečný stav. Blokaci jsem zrušil. Původní časovače zůstaly vypnuté.'+(s.events.flow?' Průtok ale stále chybí. Filtrace, dávkování i ohřev zůstávají vypnuté.':''));go('result')}
 else if(a==='weatherok'){s.air=s.events.frost.before;finish('frost','Kontrola zaznamenána','Zimní ochrana je v ukázce potvrzená. Váš režim jsem nezměnil.');go('result')}
 else if(a==='startjob'){if(storyKey())return go('issue',labelFor(storyKey()));startJob(k);render()}
 else if(a==='endjob'&&(s.job?.type===k||reviewKey()===k)){
  advance(s.job?s.job.end-s.m:s.events[k].left);go(s.events[k]?'issue':'result',k)
 }
 else if(a==='emptyph'){s.events.ph.stage='bottle';replenish(0,0);go('fill','0')}
 else if(a==='fullph'){s.events.ph.full=true;s.events.ph.stage='service';log('Kanystr je plný. Zásah vyžaduje kontrolu servisem.');render()}
 else if(a==='manualok'){if(k==='ph')s.v[0]=7.31;else s.v[1]=700;finish(k,'Kontrola dokončena',(k==='ph'?'Po kontrole je pH 7,31.':'Po kontrole je ORP 700 mV.')+' Výsledek je v cílovém rozmezí. Uložil jsem ho do historie.');go('result')}
 else if(a==='saltok'){s.v[3]=s.salttarget;finish('salt','Nové měření odpovídá cíli','V ukázce je slanost po doplnění '+fmt(s.v[3],2)+' g/l. Další sůl není potřeba.');go('result')}
}



let page=pending().length?'issue':'home',detail=pending()[0]||'',previous=[],talk='',answerText='',lastSalt=0;
const icon=(k,w=18)=>I(k,w);
const btn=(a,t,c='main',attributes='')=>`<button type="button" class="cursor-interaction ${c}" data-a="${a}" ${attributes}>${t}</button>`;
const option=(a,i,t,s='',active=false)=>btn(a,`<i>${I(i,20)}</i><span><b>${t}</b>${s?'<small>'+s+'</small>':''}</span>${I(active?'check':'chev',18)}`,'option'+(active?' selected':''));
const pageHeading=(title,k)=>`<h2 class="heading">${I(k||'info',21)}${title}</h2>`;
const pair=(n,v)=>`<div class="pair"><span>${n}</span><b>${v}</b></div>`;
const wrap=t=>`<div class="listbox">${t}</div>`;
const field=(id,name,val,min,max,step=1)=>`<label class="fld">${name}<input type="number" id="${id}" inputmode="decimal" min="${min}" max="${max}" step="${step}" required value="${val}"></label>`;
const menu=(id,title,opts,val)=>`<label class="fld">${title}<select id="${id}">${Object.keys(opts).map(k=>`<option value="${k}" ${String(k)===String(val)?'selected':''}>${opts[k]}</option>`).join('')}</select></label>`;
const val=id=>root.querySelector('#'+id).value;
function num(id){const e=root.querySelector('#'+id);let v=Number(e.value);if(!e.checkValidity()||!Number.isFinite(v)){e.reportValidity();return null}return v}
function robot(title,msg,mood='soft'){
 talk=title+'. '+msg;
 return `<section class="guide ${mood}" role="status"><div class="guide-top">${picture()}<div><small>Váš bazénář</small><h3>${title}</h3></div></div><p>${msg}</p></section>`
}
const kinds=()=>s.aux.map((k,i)=>[k,i]).filter(([k,i])=>k!=='none');
function waterState(){
 const [ph,orp,t,salt]=s.v;
 const band=(v,lo,hi,critLo,critHi)=>!Number.isFinite(v)?['Bez měření','neutral']:v<critLo||v>critHi?['Kritické','red']:v<lo?['Snížené','amber']:v>hi?['Zvýšené','amber']:['Ustálené','green'];
 return [band(ph,s.phGoal-.1,s.phGoal+.1,6,8),!Number.isFinite(orp)?['Bez měření','neutral']:orp<=300||orp>=900?['Kritické','red']:band(orp,s.orpGoal-50,s.orpGoal+50,-Infinity,Infinity),band(t,s.goal-1,s.goal+1,-Infinity,Infinity),!Number.isFinite(salt)?['Bez měření','neutral']:s.source!=='salt'?['Odhad z vodivosti','neutral']:band(salt,s.salttarget-.3,s.salttarget+.3,-Infinity,Infinity)];
}
function homeStatus(){
 const k=pending()[0], states=waterState();
 if(blocked())return {text:needs(k).title,mood:'stop',link:'issue:'+k};
 if(states.slice(0,2).some(x=>x[1]==='red'))return {text:'Pozor, kvalita vody vyžaduje kontrolu.',mood:'stop',link:k?'issue:'+k:'nav:statusdetails'};
 if(k)return {text:needs(k).title,mood:'warn',link:'issue:'+k};
 if(s.wash||s.manualMode)return {text:s.wash?'Probíhá proplach. Automatika je pozastavena.':'Ruční režim. Automatika je pozastavena.',mood:'warn',link:'nav:statusdetails'};
 if(states.slice(0,2).some(x=>x[1]==='neutral'))return {text:'Některá měření chybí. Ověřte stav vody.',mood:'warn',link:'nav:statusdetails'};
 const ph=states[0][1]==='amber',orp=states[1][1]==='amber';
 if(ph||orp){
 const mild=(!ph||s.v[0]>=7&&s.v[0]<=7.6)&&(!orp||s.v[1]>s.orpGoal+50&&s.v[1]<=Math.min(850,s.orpGoal+150));
 return {text:mild?'Bazén je v pořádku. Jen '+(ph&&orp?'pH a ORP jsou lehce mimo cíl.':ph?'pH je lehce '+(s.v[0]<s.phGoal?'snížené.':'zvýšené.'):'ORP je lehce zvýšené.'):'Doporučuji zkontrolovat '+(ph&&orp?'pH a ORP.':ph?'pH.':'dezinfekci.'),mood:'warn',link:'nav:statusdetails'};
 }
 return {text:'Váš bazén je v pořádku.',mood:'ok',link:'nav:statusdetails'};
}
function statusDetails(){
 const st=homeStatus(),states=waterState();
 return pageHeading('Podrobnosti o bazénu','info')+robot(esc(st.text),'Hodnotím modelové měření ve vztahu k nastaveným cílům a aktivním hlášením. Samotné pH a ORP nejsou důkazem bezpečnosti koupání.',st.mood==='ok'?'soft':'warn')+wrap(['pH','ORP','Teplota vody','Salinita'].map((l,i)=>pair(l,states[i][0])).join('')+pair('Režim',mode()[0])+pair('Dávkování',s.pump||s.source!=='manual'?'Podle výbavy a podmínek':'Ruční péče · poradenský režim'))+btn('nav:water','Zobrazit měření')+btn('nav:advisor','Zeptat se svého bazénáře','secondary');
}
function forecastValues(){
 if(s.weatherKind==='hot')return [31,33,32,31];
 if(s.weatherKind==='cold')return [17,16,15,18];
 return [s.air,s.air-2,s.air+1,s.air];
}
function weatherOffer(){
 if(blocked()||pending().length||s.manualMode||s.wash||waterState().slice(0,2).some(x=>['red','neutral'].includes(x[1]))||s.weatherSnooze>s.m)return '';
 const ws=forecastValues();if(ws.some(x=>!Number.isFinite(x)))return '';
 if(s.mode==='eco'&&Math.max(...ws)>=30)return 'auto';
 if(s.mode==='auto'&&Number.isFinite(s.v[2])&&s.v[2]<20&&ws.every(x=>x<20))return 'eco';
 return '';
}
function weatherCard(){
 const to=weatherOffer(); if(!to)return '';
 return '<div class="ak-offer"><strong>'+ (to==='auto'?'Blíží se vedra.':'Ochladí se.')+'</strong><p>'+(to==='auto'?'Máte energetický režim. Chcete přejít na automatický?':'Voda i výhled na 48 hodin jsou pod 20 °C. Chcete přejít na energetický režim?')+'</p><div class="quick">'+btn('weatherConfirm','Ano, změnit režim','main')+btn('weatherLater','Teď ne','secondary')+'</div></div>';
}
function home(){
 const open=pending(),a=outputs(),st=homeStatus(),states=waterState();
 const type=s.poolType||'in',photo=type==='above'?'nadzemni-bazen.jpg':type==='covered'?'anita-zastreseni.jpg':'anita-bazen-terasa.jpg';
 const label=type==='above'?'Nadzemní bazén':type==='covered'?'Bazén se zastřešením':'Venkovní bazén';
 const vals=[['ph','pH',fmt(s.v[0],2),'','Cíl '+fmt(s.phGoal,2),'metric:0','goal:ph'],['orp','ORP',fmt(s.v[1],0),'mV','Cíl '+fmt(s.orpGoal,0)+' mV','metric:1','goal:orp'],['temp','Teplota vody',fmt(s.v[2]),'°C','Cíl '+fmt(s.goal)+' °C','nav:temp','nav:temp'],['salt','Salinita','≈ '+fmt(s.v[3],2),'kg/m³','Odhad z vodivosti','nav:salt','nav:salt']];
 const cards=vals.map(([ic,l,v,u,goal,link,sub],i)=>`<div class="ak-measure ${states[i][1]}">${btn(link,`<div class="ak-metric-label">${I(ic,15)} ${l}<span>›</span></div><strong>${Number.isFinite(s.v[i])?v:'—'} <small>${u}</small></strong><div class="ak-state">${states[i][0]}</div>`,'ak-metric')}${btn(sub,goal,'ak-target')}</div>`).join('');
 const cs=[['pH minus',s.pump],['Kapalný chlor',s.source==='chlor']];
 return `<div class="rp-home ak-home"><div class="rp-dash-left"><div class="ak-poolhead">${btn('nav:profile',`<img src="assets/${photo}" alt=""><span>${esc(s.name)}</span>`,'ak-pool-name')}${btn('nav:alerts',I('bell',21)+(open.length?` <b>${open.length}</b>`:''),'ak-bell','aria-label="Hlášení"')}</div>
 <div class="ak-mode-row">${btn('nav:modes',`<small>Zadaný režim</small><strong>${s.wash?'Proplach':s.manualMode?'Ruční ovládání':mode()[0]} ${I('down',15)}</strong>`,'ak-mode')}</div>
 <section class="ak-advisor ${st.mood}"><div class="ak-advisor-body"><div class="ak-message"><small>Váš bazénář</small><strong>${esc(st.text)}</strong><div class="ak-notice-actions">${btn('homeSpeak',I('volume',15)+' Poslechnout','ak-detail')}${btn(st.link,'Podrobnosti ›','ak-detail')}</div></div>${picture()}</div>${btn('nav:advisor','Zeptat se svého bazénáře','ak-ask')}</section>
 <div class="ak-cards">${cards}</div>
 <div class="ak-cans">${cs.map(([l,on],i)=>btn(on?'fill:'+i:'nav:profile',`<div class="ak-tank" style="--pct:${on&&Number.isFinite(s.fill[i])?s.fill[i]:0}%;--liquid:${i?'#ccb9ef':'#8bdad4'}"><i></i><span>${l}<strong>${on?Number.isFinite(s.fill[i])?s.fill[i]+' %':'—':'Nepřipojeno'}</strong></span></div>`,'ak-can')).join('')}</div>
 </div><div class="rp-dash-right">${weatherCard()}
 <section class="ak-weather"><div><b>${fmt(s.v[2])} °C</b><small>Teplota vody</small></div>${btn('nav:temp',`<small>Cíl vody</small><strong>${s.heat?fmt(s.goal)+' °C':'—'}</strong><small>Nastavit</small>`,'ak-goal')}${btn('nav:forecast',`${I('sun',20)} <b>${fmt(s.air)} °C</b><small>Předpověď · 48 h</small>`,'ak-outside')}<small class="ak-weather-label">${label}</small></section>
 <h3 class="ak-heading">Ovládání zařízení</h3><div class="ak-devices">${kinds().map(([k,i])=>btn('toggle:'+i,`${esc(auxNames[k])}<small>${a[i+5]?'ON':'OFF'}</small>`,'ak-device '+(a[i+5]?'on':'off'),s.manualMode||s.wash||s.events.flood||k!=='light'&&s.events.flow?'disabled':'')).join('')||btn('nav:profile','Nastavit výbavu','ak-target')}</div>
 ${btn('nav:energy',`<span>Spotřeba elektrické energie<small>Modelový odhad</small></span><b>${fmt(s.energy,2)} kWh ›</b>`,'ak-energy')}
 <div class="ak-demo-controls"><small>Ovládání ukázky · není součástí reálného bazénu</small>${btn('nav:cases','Vyzkoušet situaci','ak-action')}${btn('nav:forecast','Počasí v demu','ak-action')}${btn('nav:reset','Obnovit demo','ak-action')}</div>
 </div></div>`;
}
function forecast(){
 const ws=forecastValues();
 return pageHeading('Předpověď počasí','sun')+wrap(pair('Venkovní teplota',fmt(s.air)+' °C')+pair('Teplota vody',fmt(s.v[2])+' °C')+ws.map((t,i)=>pair(['Dnes','Za 12 hodin','Za 24 hodin','Za 48 hodin'][i],fmt(t)+' °C')).join('')+'<p class="hint muted">Modelová předpověď na 48 hodin. V reálném programu se zobrazují údaje pro místo bazénu. Změnu režimu vždy potvrzuje zákazník.</p>')+weatherCard()+wrap('<strong>Vyzkoušejte modelové počasí</strong><p class="hint muted">Vedra nabídnou změnu v energetickém režimu. Při ochlazení nastaví tato ukázka teplotu vody pod 20 °C a nabídne změnu z automatického režimu.</p>'+btn('weather:hot','Blíží se vedra','secondary')+btn('weather:cold','Ochladí se','secondary')+btn('weather:normal','Běžné počasí','secondary')+btn('nav:modes','Vybrat režim','secondary'))+btn('problem:frost','Vyzkoušet upozornění na mráz','secondary')+btn('nav:home','Zpět','textbtn');
}
function modesPage(){
 talk='Který režim si přejete vyzkoušet? Vyberte režim nebo nastavení časovačů.';
 return pageHeading('Jaký máte dnes plán?','sliders')+`<p class="hint muted">Stačí zvolit režim. Časy filtrace už nemusíte nastavovat ručně.</p>`+Object.keys(modes).map(k=>{const [name,ic,t]=modes[k];return option('mode:'+k,ic,name,t,k===s.mode)}).join('')+
 option('nav:weekly','clock','Časovače · týdenní plán filtrace',s.weekEnabled?'Vlastní plán aktivní':'Filtrace podle režimu')+
 option('nav:presentation','star','Prezentace',s.presentation?'Kontrola každých '+s.presentation+' min':'Zrychlená ukázka')+
 option('nav:manual','sliders','Ruční ovládání R1–R8',s.manualMode?'Ruční režim aktivní':'Pozastavit automatiku')+option('nav:wash','wave','Proplach filtru','Modelový servisní režim')+option('nav:devices','clock','Časovače a další ovládání','Světlo, filtrace a atrakce');
}
function modepage(){
 const m=mode();
 return pageHeading(m[0],m[1])+(s.mode==='priority'?robot(m[0],m[3]):speechBox([pending().length?lineFor(pending()[0]):endLine()],{full:false,caption:pending().length?needs(pending()[0]).title:s.title}))+(pending().length?btn('issue:'+pending()[0],'Pokračovat v řešení'):'')+wrap(pair('Režim',m[0])+pair('Další kontrola',stamp(s.next))+pair('Plán filtrace v ukázce',fmt(m[5]/60)+' h / den')+pair('Ohřev',!s.heat?'Není připojený':s.mode==='winter'||s.mode==='away'?'Pozastaven':fmt(s.goal)+' °C'))+
 `<p class="hint muted">Časy jsou modelové. Při potížích má ochrana zařízení přednost.</p>`+
 (s.returnAt?btn('nav:vacation','Vyzkoušet návrat z dovolené','secondary'):'')+btn('nav:cases','Co když nastane problém?')+btn('nav:home','Můj bazén','secondary')+btn('nav:modes','Vybrat jiný režim','textbtn');
}
function vacation(){
 const ret=s.returnAt;
 talk='Vyberte den návratu a požadovanou teplotu. V ukázce si pak můžete přeskočit na návrat.';
 return pageHeading('Dovolená','pool')+(ret?speechBox([pending().length?lineFor(pending()[0]):s.prepAt?'away':'prep'],{full:false,caption:'Plán je potvrzený',foot:'Návrat · '+stamp(ret)})+
 (s.prepAt?btn('ahead:prep','Přeskočit na přípravu návratu'):'')+btn('ahead:home','Ukázat den návratu','secondary')+btn('mode:auto','Ukončit plán hned','textbtn'):'')+
 `<div class="listbox"><div class="subt">${ret?'Nový plán':'Kdy se vrátíte?'}</div>`+menu('days','Den návratu',{1:'Zítra',2:'Pozítří',3:'Za tři dny',5:'Za pět dní',7:'Za týden'},'3')+`<label class="fld">Čas příjezdu<input type="time" id="arrival" value="17:00" required></label>`+
 (s.heat?field('goal','Cílová teplota vody (°C)',26,15,34,.5):'')+
 '<p class="hint muted">Přesný čas ohřevu závisí na počasí a výkonu zařízení.</p></div>'+btn('plan','Potvrdit plán v demu');
}
function cardsWater(){
 const vals=[['ph','pH vody',fmt(s.v[0],2),'Cíl '+fmt(s.phGoal-.1,2)+' až '+fmt(s.phGoal+.1,2)],['orp','Dezinfekce',fmt(s.v[1],0)+' mV','ORP · cíl '+fmt(s.orpGoal,0)+' mV'],['temp','Teplota',fmt(s.v[2])+' °C',s.heat?'Cíl '+fmt(s.goal)+' °C':'Bez ohřevu'],['salt','Slanost',s.source==='salt'?fmt(s.v[3],2)+' g/l':'Bez soli',s.source==='salt'?'Výpočet soli':'Zkusit výpočet']];
 return '<div class="metrics">'+vals.map(([ic,label,v,cap],i)=>btn(i===3?'nav:salt':i===2?'nav:temp':'metric:'+i,`<span>${I(ic,15)}${label}</span><b>${v}</b><small>${cap}</small>`,'metric')).join('')+'</div>';
}
function water(){
 return pageHeading('Měření vody','ph')+'<div style="padding:10px 12px;color:#124957;background:#e2f6f3;border-radius:14px;font-size:14px;line-height:1.4;margin-bottom:10px"><strong>Sonda 4 v 1</strong><br>Měří pH, teplotu, ORP a vodivost vody. Z vodivosti UCS Pool odhaduje obsah soli.</div>'+cardsWater()+option('nav:stock','can','Stav kanystrů','Potvrdit skutečnou hladinu')+option('nav:advisor','star','Zeptejte se svého bazénáře')+option('nav:chart','graph','Prohlédnout vývoj')+option('nav:cases','scenes','Vyzkoušet poruchu');
}
function metricPage(k){
 const ph=k==='0',ind=ph?'ph':'orp';
 return pageHeading(ph?'pH vody':'Dezinfekce',ind)+robot(ph?'pH je '+fmt(s.v[0],2):'ORP je '+fmt(s.v[1],0)+' mV',s.events[ind]?needs(ind).answer:ph?'V modelu je cílem udržet pH mezi '+fmt(s.phGoal-.1,2)+' a '+fmt(s.phGoal+.1,2)+'. Sleduji i to, jak se mění v čase.':'ORP ukazuje, jak účinná je dezinfekce. Hodnota nad cílem sama o sobě neznamená poruchu.')+btn('problem:'+ind,s.events[ind]?'Otevřít hlášení':ph?'Zkusit vzestup pH':'Zkusit pokles ORP')+btn('nav:chart','Otevřít grafy','secondary')
}
function stock(){
 const rows=[['pH minus',s.pump],['Kapalný chlor',s.source==='chlor']];
 return pageHeading('Kanystry','can')+'<p class="hint muted">Aktuální množství odhaduji z chodu dávkovače. Po doplnění mi potvrďte skutečnou hladinu.</p>'+rows.map(([t,on],i)=>on?`<div class="listbox"><div class="pair"><b>${t}</b><b>${s.fill[i]} %</b></div><div class="gauge"><i style="width:${s.fill[i]}%"></i></div>${btn('fill:'+i,'Potvrdit hladinu','secondary')}</div>`:wrap(pair(t,'Nepřipojeno'))).join('')+btn('nav:profile','Změnit sestavu','textbtn')
}
function fillPage(n){
 return pageHeading(n==='0'?'pH minus':'Kapalný chlor','can')+speechBox(['fill'],{full:false,caption:'Stav přípravku'})+`<div class="five">${[0,25,50,75,100].map(v=>btn('confirm:'+v,`<i style="--pct:${v}%"></i>${v}%`,'canbtn')).join('')}</div>`+btn('nav:stock','Zpět ke kanystrům','secondary')
}
function saltView(){
 const ins=[['vol','Objem bazénu (m³)',s.size,1,500,.01],['curr','Naměřeno (g/l)',s.source==='salt'?s.v[3]:3.6,0,15,.01],['target','Cíl výrobce (g/l)',s.salttarget,0.1,15,.01]];
 return pageHeading('Kolik chybí soli?','salt')+speechBox(['salt-calc'],{full:false,caption:'Výpočet soli'})+wrap(field(...ins[0])+'<div class="quick">'+field(...ins[1])+field(...ins[2])+'</div><div id="saltCalc" aria-live="polite"></div><p class="muted hint">Příklad pro slanou vodu. Pro vlastní bazén ověřte měření a cíl v návodu výrobce.</p>')+
 btn('saltapply','Použít pro bazén se solinátorem')+
 (s.events.salt?btn('issue:salt','Pokračovat v příkladu','secondary'):'')+btn('nav:water','Pouze zpět','textbtn')
}
function computeSalt(){
 const numbers=['vol','curr','target'].map(x=>root.querySelector('#'+x)),[v,x,y]=numbers.map(e=>Number(e.value));
 const valid=numbers.every(el=>el.checkValidity()&&el.value);const box=root.querySelector('#saltCalc');if(!box)return;
 const low=Math.max(0,y-x),q=fmt(low*v,2);
 box.innerHTML=valid?`<strong>${low?q+' kg soli':'Sůl nechybí'}</strong><p>${low?fmt(v,2)+' m³ × '+fmt(low,2)+' g/l':x-y>=1?'Výraznější odchylka. Ověřte měření.':x-y>=.5?'Doporučuji ověřit měření.':'Další sůl nepřidávejte.'}</p>`:'Zkontrolujte zadané hodnoty.';
 if(valid)talk='Pro tento příklad '+(low?'chybí '+q+' kilogramů soli.':'není potřeba doplňovat sůl.');
}
function device(i){
 const k=s.aux[i],name=auxNames[k],on=outputs()[i+5],left=s.timers[i]-s.m;
 return `<div class="dev"><div class="devrow"><strong><small>R${i+6}</small> ${name}</strong><span class="${on?'yes':''}">${on?'Zapnuto':'Vypnuto'}</span></div>`+
 (i>=0&&k!=='none'?`<div class="toggles">${btn('toggle:'+i,on?'Vypnout':'Zapnout','softbtn',s.events.flood||k!=='light'&&s.events.flow?'disabled':'')}${btn('timer:'+i,I('clock',15)+(left>0?' '+left+' min':' Časovač'),'softbtn')}</div>`:'')+'</div>';
}
function filterPanel(){
 const left=s.manual-s.m;
 if(blocked()||s.mode==='winter'||s.manualMode||s.wash)return '';
 return wrap('<div class="subt">Filtrace navíc</div>'+(left>0?
 '<p class="hint">Zbývá '+left+' min. Pak se vrátím k běžnému plánu.</p>'+btn('filter:0','Vrátit se k plánu','secondary'):
 '<p class="hint muted">Běžné časy hlídám sám. Po koupání můžete přidat další oběh vody.</p><div class="quick">'+btn('filter:30','30 minut','softbtn')+btn('filter:60','1 hodina','softbtn')+'</div>'));
}
function devices(){
 const a=outputs(),names=labels();return pageHeading('Technologie bazénu','sliders')+(blocked()?option('nav:alerts','alert','Ochrana je aktivní',needs(pending()[0]).title):'')+
 '<div class="subt">Připojené výstupy</div>'+
 [0,1,2].filter(i=>s.aux[i]!=='none').map(device).join('')+filterPanel()+wrap(names.map((n,i)=>pair('R'+(i+1)+' · '+n,n==='Nezapojeno'?'—':a[i]?'Zapnuto':'Vypnuto')).join(''))+
 btn('nav:manual','Ruční ovládání R1–R8','secondary')+btn('nav:wash','Proplach filtru','secondary')+btn('nav:probe','Ověření sondy','secondary')+btn('nav:weekly','Týdenní plán filtrace','secondary')+btn('nav:service','Servisní informace','secondary')+btn('nav:temp','Nastavit ohřev','secondary')+btn('nav:profile','Upravit vybavení v pasu','secondary')+btn('nav:energy','Spotřeba v ukázce','secondary')+btn('nav:diary','Můj deník','secondary')+btn('nav:water','Měření vody','secondary')+btn('nav:photo','Fotografie vody','secondary')+btn('nav:analysis','Rozbor vody','secondary')+btn('nav:supplies','Co mít doma za prostředky','secondary');
}
function timer(i){
 const k=s.aux[i],left=s.timers[i]-s.m,off=!!s.events.flood||(k!=='light'&&s.events.flow);
 return pageHeading(auxNames[k]+' · časovač','clock')+(off?robot('Časovač je nedostupný','Nejdřív vyřešte upozornění. Zařízení zůstane vypnuté.','warn')+btn('nav:alerts','Otevřít hlášení'):
 (left>0?robot('Vypnu v '+clock(s.timers[i]),'Zbývá '+left+' min. Zkuste posunout čas a sledujte stav.')+btn('skip:'+left,'Přeskočit na vypnutí')+btn('toggle:'+i,'Vypnout hned','secondary'):'')+
 wrap('<div class="subt">Na jak dlouho?</div><div class="durations">'+[5,15,30,60].map(v=>btn('minutes:'+v,v+' min','softbtn')).join('')+'</div>'+field('mins','Vlastní čas v minutách',15,1,180)+btn('minutes:custom','Spustit časovač')));
}
function profile(){
 return pageHeading('Pas bazénu','book')+wrap('<label class="fld">Jméno bazénu<input id="poolName" maxlength="60" value="'+esc(s.name)+'"></label>'+menu('poolType','Typ bazénu',{in:'Zapuštěný',above:'Nadzemní',covered:'Se zastřešením'},s.poolType)+
 '<label class="fld">Lokalita (modelová)<input id="poolPlace" maxlength="70" value="'+esc(s.passport.place)+'" placeholder="Např. Ostrava"></label>'+menu('waterOrigin','Zdroj vody',{vodovod:'Vodovod',studna:'Studna',other:'Jiný zdroj'},s.passport.water)+
 field('length','Délka / průměr (m)',s.passport.length,1,50,.1)+field('width','Šířka (m)',s.passport.width,1,30,.1)+field('depth','Průměrná hloubka (m)',s.passport.depth,.2,5,.1)+btn('volumeCalc','Odhadnout objem z rozměrů','secondary')+menu('frostCare','Zimní ochrana',{seasonal:'Sezónní zazimování',protected:'Chráněná technologie',year:'Celoroční provoz'},s.passport.frost)+menu('src','Jak vodu dezinfikujete?',{chlor:'Kapalný chlor',salt:'Solinátor',manual:'Ručně, bez dávkovače'},s.source)+menu('pump','Dávkovač pH',{yes:'Připojený',no:'Bez dávkovače'},s.pump?'yes':'no')+field('volume','Objem vody (m³)',s.size,1,500,.01)+menu('heating','Ohřev',{yes:'Připojený',no:'Bez ohřevu'},s.heat?'yes':'no')+
 '<div class="subt">Přiřazení zásuvek</div>'+s.aux.map((k,i)=>menu('out'+i,'R'+(6+i)+' · volitelná',auxNames,k)).join('')+'<p class="muted hint">Změna sestavy upraví ovládání i reakce na poruchy.</p>')+btn('profileSave','Uložit do dema')+btn('nav:analysis','Rozbor vody','secondary')+btn('nav:photo','Fotografie vody','secondary')+btn('nav:equipment','Vybavení a příkony','secondary');
}
const lines={"hello":"Plavky máte? Tak máte hotovo! Vodu jsem zkontroloval, filtraci si pohlídám. A vy? Vy si to hlavně užijte!","clear":"Vodu jsem zkontroloval. Všechno je v pořádku! A víte, kdo mi tu ještě chybí? Vy!","flow":"Už o tom vím. Voda přestala proudit. Pro jistotu jsem zastavil filtraci, ohřev i dávkování. Teď prosím nic nezapínejte.","flow-service":"Voda pořád neproudí. Filtrace, ohřev i dávkování zůstávají vypnuté. Zavolejte prosím bazénáře a ukažte mu historii hlášení.","flow-ok":"A je to! Voda už zase proudí. Filtrace se vrátila k běžnému plánu. Zapínání nechte na mně.","flow-recheck":"Výborně, voda už zase proudí. Přerušenou dávku opakovat nebudu. Po promíchání vodu znovu změřím.","flood":"V jímce je voda. Všechna připojená zařízení jsem vypnul. Do jímky nevstupujte a zavolejte prosím servis.","flood-dry":"Čidlo už vodu nehlásí. Zařízení jsem ale nechal vypnutá. Nic nezapínejte, počkáme na kontrolu technika.","flood-ok":"Mám dobrou zprávu. Technik potvrdil, že je jímka v pořádku. Blokaci jsem zrušil. Původní časovače zůstaly vypnuté.","flood-flow":"Kontrola jímky je hotová. Voda ale stále neproudí. Filtraci, ohřev i dávkování jsem nechal vypnuté. Nic nezapínejte.","ph":"Hodnota pH trochu stoupla. Průtok jsem ověřil. Tohle zvládnu sám, vy nic přidávat nemusíte.","ph-run":"Dávkovač na úpravu pH už běží. Až se voda promíchá, znovu ji změřím. Pak vám dám vědět.","ph-ok":"Tak, a je to! Hodnota pH je zase tam, kde má být. Další kontrolu klidně nechte na mně.","ph-nochange":"Po hodině se pH nezměnilo. Dávkování jsem zastavil. Můžu vás o něco poprosit? Podívejte se, jestli je v kanystru ještě přípravek.","ph-check":"Díky, doplnění mám zapsané! Teď znovu zkontroluji vodu. Vy už nic zapínat nemusíte.","ph-full":"Kanystr je plný, ale voda na úpravu nereaguje. Další dávku nepřidám. Zavolejte prosím bazénáře, ať prověří měření i dávkovač.","service":"Po kontrole je hodnota stále mimo cílové rozmezí. Další dávku nepřidám. Zavolejte prosím bazénáře a ukažte mu záznam v historii.","mix":"Teď dáme vodě chvilku, ať se promíchá. Další dávku nepřidávám. Po kontrolním měření se vám ozvu.","interrupted":"Přerušenou dávku nebudu opakovat. Počkám na promíchání vody a pak ji znovu změřím. Teď nic nezapínejte.","manual-ok":"Mám dobrou zprávu! Voda je zase v pořádku. Výsledek měření najdete v historii.","orp":"Účinnost dezinfekce klesla. Průtok jsem ověřil. Odteď to nechte na mně.","orp-chlor":"Spustil jsem dávkovač kapalného chloru. Až se voda promíchá, ověřím výsledek. Vy nic přidávat nemusíte.","orp-salt":"Zapnul jsem solinátor. Po promíchání vodu znovu změřím. Vy teď nic přidávat nemusíte.","orp-ok":"Výborně! Dezinfekce je zase v cílovém rozmezí. Výsledek mám zapsaný a vodu dál hlídám.","wait-ph":"Nejdřív se podíváme na pH. Dezinfekci zatím nespustím. Otevřete prosím hlášení o pH.","manual-ph":"Dávkovač na úpravu pH nemáte připojený. Nic jsem nespustil. Ověřte prosím hodnotu nezávislým testem.","manual-orp":"Dezinfekci u vás neřídím automaticky. Nic jsem nespustil. Zkontrolujte prosím vodu nezávislým testem.","can-ph":"Podle mého odhadu došel přípravek na snížení pH. Dávkování jsem zastavil. Zkontrolujte prosím kanystr a potvrďte mi skutečnou hladinu.","can-chlor":"Podle mého odhadu došel kapalný chlor. Dávkování jsem zastavil. Zkontrolujte prosím kanystr a potvrďte mi skutečnou hladinu.","fill":"Kolik přípravku teď v kanystru vidíte? Stačí vybrat hladinu. Dávkování se tím samo nespustí.","can-ok":"Díky, hladinu mám zapsanou. Nám to spolu jde! Zásobu budu dál hlídat.","can-intro":"U vás zatím žádný dávkovač připojený není. Chcete si ho na chvilku vyzkoušet?","salt-intro":"Solinátor zatím nemáte. Co kdybychom si ho na zkoušku přidali? Hned vám spočítám, kolik soli chybí.","salt-default":"Už to mám! Pro váš bazén vychází dvanáct kilo a šest set gramů soli. Než ji doplníte, ověřte měření a doporučení výrobce.","salt":"Mám spočítáno! Kolik soli chybí, vidíte na displeji. Než ji doplníte, ověřte měření a doporučení výrobce.","salt-ok":"Tak akorát! Po doplnění jsem vodu znovu změřil. Slanost už odpovídá cíli. Další sůl nepřidávejte.","salt-enough":"Mám pro vás dobrou zprávu! Podle zadaných hodnot sůl nechybí. Další už nepřidávejte.","salt-high":"Slanost vychází nad cílovou hodnotou. Další sůl nepřidávejte. Nejdřív prosím ověřte měření.","frost":"V noci má mrznout. Ještě je čas zkontrolovat ochranu venkovního potrubí a zařízení. Pokud si nejste jistí, zavolejte bazénáře.","frost-ok":"Děkuji, kontrolu ochrany před mrazem mám zapsanou. Váš režim jsem nezměnil.","winter-alert":"Zaznamenal jsem odchylku. V zimním režimu vodu jen sleduji a nic nedávkuji. Pokud se chcete koupat, poraďte se prosím s bazénářem.","more":"Tohle už máme vyřešené! Ještě tu mám další hlášení. Podíváme se na něj spolu?","auto":"Domluveno! Filtrace poběží podle plánu. Dvakrát denně zkontroluji dezinfekci. A vy si klidně dejte nohy nahoru!","weekend":"Tak co, přijde návštěva? Vy se věnujte hostům, já se postarám o vodu. Dezinfekci zkontroluji až čtyřikrát denně.","eco":"Šetříme! Zkrátil jsem dobu filtrace. Vodu dál hlídám, a když bude potřeba, filtraci zase zapnu.","winter":"Ani v zimě nespím! Hlídám teplotu, pH a dezinfekci. V tomhle režimu nic nedávkuji. Na zazimování ale prosím nezapomeňte.","away":"Kufry sbalené? Tak si to užijte! Provoz jsem omezil a před vaším návratem se vrátím k běžné péči.","prep":"Už se na vás chystám! Obnovil jsem běžný provoz a dál sleduji teplotu vody.","return":"Vítejte zpátky! Už jsem vás vyhlížel. Bazén je zase v automatickém režimu.","water":"Rád vám poradím. Přípravek vyberu podle stavu vody a vybavení bazénu. U vody ze studny potřebuji znát také její rozbor.","how-auto":"Váš bazén už znám docela dobře! Vím, kolik je v něm vody a co máte připojené. Díky dávkovači si s úpravou pH poradím sám.","how-manual":"Znám objem bazénu i vaše vybavení. Dávkovač na úpravu pH nemáte. Tak se do toho pustíme spolu!","diary":"Poslední zápis už mám v deníku. Podíváme se spolu do grafu, jak se potom změnily hodnoty vody?","diary-empty":"V deníku máme zatím čisto. Po příští údržbě mi sem napište, co jste udělali. Pak se spolu podíváme, jak se voda změnila.","cases":"Tak schválně, vyzkoušejte mě! Vyberte, co se stalo. Ukážu vám, co zvládnu sám a kdy vás poprosím o pomoc.","salt-calc":"Počítání nechte na mně! Zadejte objem bazénu, naměřenou slanost a hodnotu doporučenou výrobcem. Hned vám spočítám, kolik soli chybí.","waiting":"Nejdřív dokončím předchozí úpravu a ověřím výsledek. Zatím nic nezapínejte.","flow-wait":"Průtok se obnovil. Přerušenou dávku opakovat nebudu. Počkám na vhodné podmínky pro další měření.","ph-fixed":"Dobrá zpráva! Hodnota pH už je v cílovém rozmezí. Výsledek jsem uložil.","orp-fixed":"Dezinfekce už je zase v cílovém rozmezí. Měření mám zapsané.","flow-fixed":"Voda už zase proudí! Filtrace se vrátila k nastavenému režimu.","interrupt-fixed":"Vodu jsem po přerušení znovu změřil. Výsledek je v pořádku! Dávku jsem neopakoval.","ping-ph":"Á, mám pro vás zprávu. Hodnota pH stoupla na sedm celých šedesát dva. Otevřete si prosím aplikaci. Mrkneme na to spolu.","ping-orp":"Mám pro vás zprávu. Za čtvrt hodiny klesla hodnota pro kontrolu dezinfekce na šest set jedna milivoltů. Otevřete prosím aplikaci.","ask-ph":"A jejda, co se nám to stalo? Hodnota pH je vyšší než obvykle. Pomůžete mi s malou záhadou? Co se dnes u bazénu dělo?","ask-orp":"A jejda! Tak rychlý pokles je nezvyklý. Zatím nic nepřidávám. Zkusíme spolu přijít na příčinu. Co se dnes u bazénu dělo?","hint-fill":"Aha, čerstvá voda! To by s tím mohlo souviset. Už se v bazénu promíchala?","hint-chem":"Díky, to je důležitá stopa. Další dávku nepřidám. Už se přípravek promíchal podle návodu?","hint-people":"Takže bylo u bazénu živo! To může mít na vodu vliv. Ověříme si to dalším měřením.","hint-none":"Dobře, tak se na to podíváme jinak. Všimli jste si něčeho při poslední kontrole čidla?","hint-probe":"Děkuji. Nejdřív si ověříme, jestli čidlo měří správně. Do té doby nechám dávkování vypnuté.","hint-wait":"Dobře, dáme tomu čas. Zatím nic dalšího nepřidávejte. Až bude voda promíchaná, ozvěte se mi.","test-ph":"Teď vás poprosím o kontrolu. Změřte pH ještě nezávislým testem. Jak to dopadlo?","test-orp":"Samotný pokles ještě neříká, kolik chloru je ve vodě. Zkontrolujte prosím nezávislým testem volný chlor a pH. Jak to dopadlo?","test-help":"Nemáte test po ruce? To nevadí. Dávkování nechám vypnuté a s ověřením vody vám pomůže bazénář.","test-diff":"Měření se rozcházejí. Dávkování zůstává vypnuté. Poproste prosím bazénáře, aby zkontroloval vodu i čidlo.","test-again":"Odchylka se potvrdila. Příčinu zatím neznáme. Dávkování nechám vypnuté. Ukažte prosím bazénáři naši historii.","test-new":"Dobrá zpráva! Kontrolní test dopadl dobře. Ještě ověřím, co teď ukazuje čidlo.","test-done":"A je to! Čidlo i kontrolní test už hlásí, že je všechno v pořádku. Nám dvěma to ale jde, viďte?","test-service":"Uložil jsem pro vás průběh kontroly. Zavolejte prosím bazénáře a ukažte mu historii. Dávkování zatím nechám vypnuté."};
const tracks={"hello":"hlas/hello.mp3","clear":"hlas/clear.mp3","flow":"hlas/flow.mp3","flow-service":"hlas/flow-service.mp3","flow-ok":"hlas/flow-ok.mp3","flow-recheck":"hlas/flow-recheck.mp3","flood":"hlas/flood.mp3","flood-dry":"hlas/flood-dry.mp3","flood-ok":"hlas/flood-ok.mp3","flood-flow":"hlas/flood-flow.mp3","ph":"hlas/ph.mp3","ph-run":"hlas/ph-run.mp3","ph-ok":"hlas/ph-ok.mp3","ph-nochange":"hlas/ph-nochange.mp3","ph-check":"hlas/ph-check.mp3","ph-full":"hlas/ph-full.mp3","service":"hlas/service.mp3","mix":"hlas/mix.mp3","interrupted":"hlas/interrupted.mp3","manual-ok":"hlas/manual-ok.mp3","orp":"hlas/orp.mp3","orp-chlor":"hlas/orp-chlor.mp3","orp-salt":"hlas/orp-salt.mp3","orp-ok":"hlas/orp-ok.mp3","wait-ph":"hlas/wait-ph.mp3","manual-ph":"hlas/manual-ph.mp3","manual-orp":"hlas/manual-orp.mp3","can-ph":"hlas/can-ph.mp3","can-chlor":"hlas/can-chlor.mp3","fill":"hlas/fill.mp3","can-ok":"hlas/can-ok.mp3","can-intro":"hlas/can-intro.mp3","salt-intro":"hlas/salt-intro.mp3","salt-default":"hlas/salt-default.mp3","salt":"hlas/salt.mp3","salt-ok":"hlas/salt-ok.mp3","salt-enough":"hlas/salt-enough.mp3","salt-high":"hlas/salt-high.mp3","frost":"hlas/frost.mp3","frost-ok":"hlas/frost-ok.mp3","winter-alert":"hlas/winter-alert.mp3","more":"hlas/more.mp3","auto":"hlas/auto.mp3","weekend":"hlas/weekend.mp3","eco":"hlas/eco.mp3","winter":"hlas/winter.mp3","away":"hlas/away.mp3","prep":"hlas/prep.mp3","return":"hlas/return.mp3","water":"hlas/water.mp3","how-auto":"hlas/how-auto.mp3","how-manual":"hlas/how-manual.mp3","diary":"hlas/diary.mp3","diary-empty":"hlas/diary-empty.mp3","cases":"hlas/cases.mp3","salt-calc":"hlas/salt-calc.mp3","waiting":"hlas/waiting.mp3","flow-wait":"hlas/flow-wait.mp3","ph-fixed":"hlas/ph-fixed.mp3","orp-fixed":"hlas/orp-fixed.mp3","flow-fixed":"hlas/flow-fixed.mp3","interrupt-fixed":"hlas/interrupt-fixed.mp3","ping-ph":"hlas/ping-ph.mp3","ping-orp":"hlas/ping-orp.mp3","ask-ph":"hlas/ask-ph.mp3","ask-orp":"hlas/ask-orp.mp3","hint-fill":"hlas/hint-fill.mp3","hint-chem":"hlas/hint-chem.mp3","hint-people":"hlas/hint-people.mp3","hint-none":"hlas/hint-none.mp3","hint-probe":"hlas/hint-probe.mp3","hint-wait":"hlas/hint-wait.mp3","test-ph":"hlas/test-ph.mp3","test-orp":"hlas/test-orp.mp3","test-help":"hlas/test-help.mp3","test-diff":"hlas/test-diff.mp3","test-again":"hlas/test-again.mp3","test-new":"hlas/test-new.mp3","test-done":"hlas/test-done.mp3","test-service":"hlas/test-service.mp3"};
const peaks={"hello":[0,3,60,81,100,57,15,6,31,100,100,100,100,90,100,61,2,82,100,100,88,23,5,3,2,2,2,2,2,2,2,1,1,1,1,1,1,44,57,27,7,57,79,100,100,69,14,100,100,100,100,100,39,11,100,100,60,34,58,49,34,15,6,3,2,2,14,59,73,55,86,64,63,38,67,62,49,55,12,18,69,67,67,29,24,89,88,90,80,46,82,100,93,79,31,10,10,79,98,79,22,20,64,81,66,9,42,46,47,44,26,64,15,7,41,57,59,59,68,57,58,46,70,66,58,60,58,61,71,43,5,3,3,2,2,2,1,1,1,1,12,74,69,48,100,100,100,99,23,3,1,2,1,1,1,1,1,1,2,49,79,49,47,45,48,17,87,79,70,68,68,56,43,73,69,53,25,25,57,50,42,49,49,49,27,2,27,40,29,23,14,4,3,1,0],"clear":[0,10,87,100,73,94,85,68,63,100,100,88,59,17,21,91,100,93,47,26,50,60,53,47,42,38,29,20,32,32,29,27,27,11,4,3,2,2,1,1,1,1,22,53,65,100,92,25,19,64,100,92,100,100,56,8,1,8,69,100,81,44,85,72,68,54,24,18,9,7,15,25,24,23,9,3,2,1,0,1,1,5,57,51,53,100,100,63,3,93,100,56,39,44,96,100,94,96,83,15,23,77,90,100,95,59,54,6,61,76,29,18,13,83,69,42,62,81,69,63,67,54,5,1,1,1,1,1,1,1,1,1,1,2,32,44,100,100,100,42,16,3,2,1,1,1,0,1,1,1,1,1,1,1,1,1,0],"flow":[0,3,75,78,68,54,55,83,18,26,100,100,100,100,78,56,97,94,88,66,44,39,39,27,4,4,2,2,2,2,30,40,74,97,74,100,100,15,37,69,71,100,69,62,11,32,100,100,100,100,47,2,53,65,88,71,54,50,39,18,39,43,34,8,3,25,11,4,5,2,2,2,1,1,1,1,15,58,100,100,100,100,79,48,11,52,94,51,2,44,92,72,49,57,89,95,96,84,52,91,90,60,72,36,3,75,100,85,47,80,100,97,82,65,15,9,9,9,92,100,100,100,28,5,87,70,100,100,70,5,30,52,37,73,85,70,54,31,12,1,36,88,91,71,68,63,57,100,100,53,10,12,3,78,56,70,87,75,74,57,22,9,4,21,49,47,37,48,44,40,43,41,39,34,33,31,16,4,3,2,1,1,1,14,74,44,9,3,41,68,80,62,69,43,77,70,78,78,73,19,38,18,77,74,64,49,72,66,22,1,22,54,58,66,59,41,36,32,21,6,3,19,27,19,12,8,3,3,3,2,2,1,1,0],"flow-service":[0,10,44,71,61,83,78,37,3,16,100,100,79,83,100,100,100,65,6,31,96,88,37,2,41,84,85,75,66,63,46,24,12,41,41,32,29,30,26,11,3,2,2,1,1,1,1,2,1,1,1,1,1,1,3,7,71,100,100,100,23,16,100,100,100,54,3,41,42,71,77,56,5,10,66,82,87,87,64,62,100,100,86,31,9,17,18,66,44,50,100,87,87,81,35,10,2,25,89,68,47,78,75,75,74,78,75,71,71,70,45,39,44,51,40,52,36,6,62,76,73,69,41,52,65,62,59,53,29,37,54,33,1,10,36,67,53,50,17,2,26,37,31,28,24,20,14,6,4,2,2,1,1,1,1,17,54,85,61,48,100,100,100,100,30,92,96,19,11,88,95,60,63,55,91,88,74,68,100,93,52,75,100,100,100,100,100,99,100,100,57,55,99,100,91,56,13,1,40,50,11,25,42,12,37,75,79,46,60,27,23,91,73,70,70,63,50,65,59,48,33,4,26,65,57,51,58,62,63,64,52,42,47,50,51,48,44,47,51,22,27,34,28,30,27,28,27,25,7,4,3,3,1,1,1,0],"flow-ok":[0,15,83,100,100,100,100,100,22,2,24,46,32,20,10,7,4,3,3,2,1,1,1,2,4,21,46,91,100,78,100,100,68,55,94,89,59,58,93,99,60,58,47,80,55,8,4,46,57,63,51,40,38,33,33,18,15,30,27,23,19,13,4,2,1,1,4,10,47,100,100,71,7,90,74,100,82,12,46,70,60,47,44,100,67,32,67,98,100,100,100,45,11,33,100,95,81,78,41,34,28,76,84,75,52,23,69,64,55,57,58,46,34,7,9,34,42,46,44,44,43,43,35,29,24,24,22,5,3,3,3,2,2,2,13,18,30,71,60,20,1,66,88,94,100,96,89,89,100,100,97,90,81,86,85,40,17,12,17,65,57,63,60,47,40,37,35,33,31,27,26,19,7,3,2,2,1,1,1,0],"flow-recheck":[0,4,28,64,75,77,53,62,100,100,100,74,48,60,52,34,26,17,7,4,6,19,21,56,83,63,100,100,66,52,87,70,56,74,100,63,53,41,100,38,2,21,73,75,75,77,69,57,57,35,16,36,26,25,23,9,1,30,65,54,100,100,87,100,100,67,68,57,96,100,100,100,96,89,53,94,94,94,97,79,40,11,4,4,23,51,30,34,17,3,51,49,14,19,40,40,34,40,33,4,11,55,48,40,27,19,36,32,16,29,25,19,10,5,4,3,2,3,2,2,2,1,1,2,2,3,48,43,8,14,75,100,100,100,100,100,100,100,27,19,48,92,93,94,92,100,98,94,94,88,74,38,26,70,91,49,68,72,68,50,39,65,71,67,55,42,64,72,50,33,62,67,57,51,51,43,45,22,29,26,26,25,27,27,21,4,3,2,2,1,1,1,1,1,1,1,1,0],"flood":[0,3,26,28,53,62,74,88,94,25,49,78,100,100,100,100,78,40,35,77,100,100,43,80,53,35,26,13,6,5,3,2,1,1,1,2,2,18,64,57,99,49,20,92,100,83,27,20,52,53,100,35,2,64,100,100,100,100,100,100,87,81,77,56,35,68,83,70,47,65,69,55,41,48,70,55,66,64,65,69,36,36,25,46,53,56,38,31,58,37,3,2,14,46,47,34,26,22,23,21,12,2,1,2,3,3,3,3,3,3,3,1,1,1,42,83,94,100,100,100,100,65,24,100,99,100,100,73,22,45,47,3,51,57,18,3,38,53,53,48,16,2,40,46,44,34,16,1,1,29,47,39,34,82,100,78,39,59,82,89,98,100,90,55,2,23,94,49,2,1,40,33,49,50,46,43,41,23,54,51,54,46,38,38,32,36,43,37,31,27,18,23,24,17,19,27,25,26,25,24,22,8,3,2,2,0],"flood-dry":[0,10,75,87,95,100,61,65,100,100,100,77,32,72,91,56,56,21,32,50,100,100,50,82,74,77,79,79,71,71,47,44,54,54,57,59,51,50,40,37,35,40,19,26,22,21,16,4,2,2,1,1,8,26,100,100,100,100,100,92,100,100,100,100,74,56,99,94,75,67,69,71,81,87,94,88,38,19,53,73,63,47,50,67,30,3,39,76,67,54,25,13,43,39,33,25,24,32,41,69,90,76,22,49,8,96,94,81,65,100,77,8,60,91,95,100,100,91,15,20,100,90,79,55,27,2,1,4,57,62,22,76,23,37,93,90,92,100,100,100,90,86,58,6,24,40,67,78,76,29,26,37,57,58,56,51,52,52,25,1,21,65,43,16,13,10,35,39,26,3,24,24,27,19,12,6,4,4,3,3,3,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1],"flood-ok":[0,4,64,82,100,100,100,100,100,100,67,87,100,100,100,100,61,67,18,3,77,93,100,97,94,90,56,28,23,29,24,19,7,5,4,3,2,2,2,1,1,1,1,1,13,100,98,50,19,16,100,100,40,7,3,9,78,81,12,24,7,58,71,61,46,49,100,100,100,100,100,64,53,59,86,92,86,76,70,65,71,75,76,73,22,39,57,41,11,3,1,11,54,61,44,62,83,82,91,76,29,28,17,1,19,29,30,27,26,14,4,2,1,1,1,5,16,60,61,22,30,100,100,56,7,43,57,100,73,72,85,68,75,75,76,56,54,59,47,71,76,57,53,57,52,17,45,38,29,28,21,15,3,2,1,1,1,1,0,1,1,1,1,7,38,81,90,61,54,100,100,96,52,95,100,98,58,67,57,79,82,59,60,41,93,41,71,94,60,11,58,47,88,79,46,42,50,50,36,42,20,10,58,59,56,57,56,35,34,52,40,4,10,35,57,38,29,5,17,29,30,26,26,24,15,5,3,3,2,2,1,1,0],"flood-flow":[0,16,62,100,100,100,26,83,100,100,100,100,100,100,95,92,98,96,69,24,18,100,100,100,86,70,64,63,41,3,40,60,39,31,39,38,32,26,22,15,9,5,3,2,2,2,2,22,32,63,78,100,100,100,66,64,92,96,95,85,47,48,17,32,100,89,85,72,71,67,70,65,55,23,5,41,46,46,43,41,41,36,29,18,25,27,26,28,19,8,3,2,3,2,1,1,2,2,1,2,4,8,78,100,93,40,2,70,82,100,100,70,6,27,53,81,100,61,7,14,68,85,79,64,62,54,84,100,100,21,7,12,39,53,58,80,80,76,45,9,2,25,61,35,66,69,66,74,72,67,51,37,42,57,59,57,53,26,12,42,44,30,25,40,29,5,6,43,51,40,14,11,26,26,25,21,15,6,3,2,1,1,1,41,82,100,100,24,35,34,51,79,72,58,42,61,53,20,1,26,41,41,49,45,34,33,31,15,1,13,21,22,14,6,4,2,1,1,1,1,1,2,1,0],"ph":[0,4,10,64,95,51,84,100,100,24,19,100,96,13,1,9,100,100,100,100,85,62,66,100,100,38,3,70,75,90,25,10,9,57,46,52,48,20,20,72,65,56,46,11,8,48,64,60,57,51,28,4,2,3,2,1,1,1,1,30,51,86,73,38,6,71,54,19,35,46,38,100,100,54,14,23,61,50,38,85,99,96,79,62,42,56,50,43,36,31,26,5,3,1,1,1,1,1,1,1,1,74,100,72,81,100,100,100,57,40,62,100,100,100,100,44,58,85,76,57,53,46,35,71,55,48,50,49,45,48,34,26,8,2,2,21,39,72,73,88,92,86,15,40,30,5,27,64,55,55,74,93,88,79,39,63,61,11,2,59,54,50,54,52,49,45,42,34,18,26,20,2,10,22,23,16,7,5,3,2,2,1,1,1,1,1,1,1,0],"ph-run":[0,6,39,71,100,100,100,58,17,5,22,100,99,67,100,100,23,81,73,90,100,94,39,64,68,10,39,100,100,80,49,76,58,13,6,100,100,100,100,85,65,53,71,90,79,39,17,62,61,35,14,26,18,47,77,81,82,76,57,55,77,88,91,87,91,77,34,4,3,2,2,2,2,2,3,3,1,1,1,4,31,60,67,74,55,46,100,81,45,87,100,66,100,100,44,2,34,72,90,86,96,100,100,100,87,18,17,52,91,87,83,78,71,52,16,2,1,1,15,41,42,53,77,81,70,53,39,57,69,73,75,85,84,54,44,49,72,72,73,65,63,53,32,37,34,34,30,30,27,23,5,3,3,2,2,2,1,1,1,1,1,10,54,47,22,22,44,51,51,57,67,50,57,51,47,52,46,44,48,52,33,11,34,24,7,1,1,12,9,3,0,0,0,0,0,1,0],"ph-ok":[0,2,90,100,100,28,20,74,100,100,100,61,4,79,100,100,48,22,7,4,3,3,3,2,2,2,3,2,2,4,9,51,73,44,87,100,56,12,100,100,31,1,65,100,100,100,89,73,60,73,95,100,100,97,87,79,72,55,41,78,74,58,56,96,91,11,14,100,99,84,87,81,64,54,100,98,88,83,67,53,54,53,35,19,33,32,26,24,13,1,3,27,14,5,2,1,1,1,1,1,1,1,19,64,93,100,100,87,91,77,72,72,16,24,96,86,81,67,18,45,52,70,70,67,68,43,7,11,48,69,73,53,33,62,78,74,68,71,57,53,27,13,14,5,42,51,55,46,39,38,50,43,41,33,29,25,20,6,2,1,1,1,1,1,1,1,1,1,1,1,0],"ph-nochange":[0,2,43,78,83,70,100,100,82,56,100,100,100,100,100,50,45,66,100,35,2,1,40,100,100,100,100,82,46,42,75,77,72,68,68,73,67,70,46,40,66,75,74,68,63,57,59,47,42,38,34,29,27,24,16,4,4,2,2,1,1,1,1,1,1,1,1,2,2,2,17,94,96,93,90,34,14,4,30,100,90,69,100,100,92,91,95,92,90,69,41,38,70,82,85,73,52,82,69,50,47,54,12,16,59,43,26,21,32,31,26,23,22,7,4,4,3,3,28,53,64,75,57,77,86,45,100,100,100,55,52,36,50,82,93,99,65,16,57,82,40,2,19,70,35,3,12,49,67,68,48,48,53,24,39,30,12,1,4,9,7,4,1,8,85,95,64,57,99,100,57,100,100,100,100,9,15,100,88,47,55,53,84,100,100,96,100,96,53,55,24,6,68,85,100,99,56,13,9,6,42,93,84,94,94,74,54,31,3,35,34,58,61,58,59,54,49,30,18,49,56,12,13,51,88,26,51,54,21,2,41,43,45,39,22,23,29,16,7,0,1,20,6,5,4,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0],"ph-check":[0,3,31,38,79,100,100,40,1,27,91,84,60,32,23,100,100,18,1,84,100,100,100,100,100,100,100,100,88,100,100,100,100,95,91,81,73,60,88,59,3,42,46,45,50,66,59,59,44,31,26,22,14,9,6,3,2,1,1,10,41,46,34,33,39,50,74,83,86,54,50,81,77,66,35,13,64,93,100,95,31,43,39,83,80,73,66,70,75,77,72,50,25,32,49,45,26,30,27,24,16,10,4,3,2,2,1,1,1,1,1,1,18,86,91,32,42,78,49,56,41,63,84,89,58,32,37,52,86,57,9,1,46,60,62,59,53,45,11,6,49,40,50,51,48,40,36,33,18,35,36,15,4,23,28,24,20,12,4,1,0],"ph-full":[0,27,94,100,100,100,100,100,74,56,22,8,94,71,100,100,100,81,22,2,1,57,70,71,77,84,92,97,98,100,100,90,64,23,1,10,47,51,53,60,44,34,63,94,51,100,100,100,100,100,69,15,27,66,38,4,18,85,88,85,47,43,64,74,70,75,74,78,70,81,78,57,51,40,28,20,20,31,30,31,27,21,13,6,5,3,2,2,1,2,1,1,2,1,2,12,65,88,100,100,59,67,54,76,76,52,100,100,100,93,40,12,5,2,25,66,67,68,60,48,8,16,28,72,26,54,35,27,38,31,26,23,23,21,23,21,19,3,3,2,1,1,1,1,1,1,30,48,89,100,53,67,100,100,100,100,100,19,73,100,34,2,66,98,75,59,57,64,83,82,76,40,82,76,56,54,70,59,64,69,66,61,57,58,60,52,35,53,56,51,7,10,34,42,15,18,11,2,23,45,64,60,36,49,68,72,58,57,30,49,51,57,61,67,71,72,81,78,62,80,77,68,70,69,64,64,56,31,2,36,58,35,46,42,38,38,27,9,4,3,28,35,20,16,23,18,10,4,1,7,22,29,31,20,5,2,3,2,0],"service":[0,11,63,51,8,14,66,100,100,100,62,16,67,86,100,100,100,100,100,100,100,100,100,78,46,67,83,45,55,78,77,61,8,42,81,62,48,40,44,13,5,80,89,94,99,87,81,75,69,56,56,73,68,76,95,98,94,92,78,70,48,2,25,39,36,17,60,58,52,52,51,44,34,51,56,55,54,38,39,41,55,46,16,54,53,48,44,37,26,22,23,22,20,18,10,5,3,2,2,2,2,1,1,1,1,1,1,4,21,89,100,100,100,73,87,82,52,94,85,46,100,100,100,90,44,9,5,7,18,75,72,82,80,65,16,18,37,73,47,71,56,37,54,40,30,26,22,24,24,23,17,6,4,3,2,2,1,1,1,1,1,12,38,92,100,69,57,100,100,100,100,100,100,24,9,100,70,7,28,73,100,69,53,58,55,75,71,74,53,79,86,77,48,83,87,85,81,82,78,67,69,68,52,54,73,68,32,28,20,34,22,15,49,73,53,55,33,5,52,55,60,61,56,53,43,40,54,50,54,53,51,43,24,53,50,43,45,46,31,10,12,10,36,47,52,25,3,23,26,18,21,22,22,20,16,7,6,4,3,1,0],"mix":[0,11,70,68,37,34,71,100,96,89,83,99,100,100,53,28,100,100,58,70,87,51,14,18,12,41,100,100,100,84,16,2,20,71,47,66,49,5,42,31,69,34,4,12,61,70,78,77,88,84,78,75,50,17,14,19,29,34,31,28,26,22,12,6,3,3,2,2,2,2,2,1,1,21,53,55,67,65,63,70,34,82,51,100,100,100,95,71,21,13,5,2,26,46,61,68,62,45,2,37,64,49,81,55,71,78,71,63,56,54,38,30,39,39,31,27,25,23,23,21,13,5,4,3,2,1,2,1,1,1,1,1,1,1,1,2,2,14,62,40,5,48,100,100,82,23,77,83,100,100,100,100,100,100,95,84,76,75,95,100,92,71,91,100,97,93,92,90,86,50,44,47,49,56,23,47,48,45,40,42,28,4,4,41,53,52,45,48,34,22,15,27,26,19,8,5,2,0,0,0,0,1,0],"interrupted":[0,13,43,63,100,100,86,100,95,54,81,96,100,100,100,100,79,100,100,100,100,56,10,3,17,66,84,88,86,69,42,69,66,77,70,47,44,18,4,63,52,24,4,40,72,48,42,72,73,47,6,1,11,11,7,2,1,2,1,1,1,1,1,1,1,1,10,100,83,23,65,51,4,75,100,100,100,100,100,100,87,53,8,16,44,80,77,90,100,100,83,23,18,20,70,68,76,80,82,82,80,73,53,30,31,59,55,44,57,67,65,68,34,2,1,1,1,34,42,11,8,72,67,32,2,21,67,71,54,44,65,74,69,53,34,41,52,48,34,40,62,58,49,51,53,49,30,33,29,28,28,28,21,4,3,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,16,71,49,10,10,4,19,100,100,68,13,43,20,96,97,100,76,52,92,74,30,2,9,42,48,54,44,35,29,28,22,3,21,22,20,11,7,5,3,3,3,2,1,0],"manual-ok":[0,10,61,68,81,98,100,100,100,82,100,100,62,91,100,100,97,73,61,43,7,43,100,100,100,100,88,69,55,28,14,28,29,27,25,7,4,2,2,1,1,1,2,32,29,53,79,49,100,100,100,100,100,56,47,74,52,56,48,66,60,7,1,6,44,64,48,52,77,75,74,67,15,29,7,13,19,23,20,13,8,3,2,2,2,2,1,1,1,1,1,1,4,4,47,61,51,42,42,20,93,91,55,100,72,6,9,61,67,79,77,48,42,65,64,66,62,60,58,58,52,42,36,38,27,29,37,20,6,33,35,20,10,26,35,28,24,4,14,30,27,16,17,21,21,18,15,11,5,3,2,2,2,1,1,1,0],"orp":[0,8,82,100,50,64,94,100,100,100,100,100,94,61,32,40,100,97,68,67,100,100,100,62,10,84,100,61,23,11,36,35,71,29,3,22,50,63,76,70,40,48,47,30,25,34,34,29,25,15,6,3,3,2,2,1,1,1,1,1,1,1,1,1,1,27,56,73,73,51,2,73,92,42,18,50,51,53,54,53,40,17,40,68,48,57,100,100,100,100,54,44,90,98,94,92,84,66,59,44,6,3,2,1,1,1,1,1,2,1,1,1,31,67,24,1,60,100,78,5,13,81,81,83,83,66,21,22,7,57,67,67,65,54,52,67,63,54,46,34,27,26,14,5,3,3,2,1,0],"orp-chlor":[0,8,27,41,7,6,67,100,71,47,10,51,100,100,100,75,80,57,100,100,100,100,54,100,100,91,100,89,18,12,4,29,86,45,100,100,77,28,61,8,32,89,53,4,34,90,72,76,76,77,72,72,76,66,60,49,19,14,12,16,43,44,46,43,35,30,28,28,29,24,6,3,2,2,1,1,1,1,28,63,53,70,80,52,88,60,49,74,53,62,53,28,4,14,59,58,70,65,77,100,100,100,78,16,17,53,92,98,100,97,48,3,38,68,41,61,83,87,72,52,38,66,70,66,61,42,47,45,36,39,41,16,33,36,30,20,33,29,22,3,1,17,7,5,3,2,2,2,1,1,1,1,1,1,1,20,55,76,76,100,100,78,6,36,15,2,32,71,74,99,57,100,100,100,100,46,72,93,54,2,30,65,64,65,64,63,60,46,40,38,31,19,30,29,14,1,12,22,25,21,12,6,4,3,3,2,0],"orp-salt":[0,6,41,90,100,64,4,12,100,100,100,100,64,64,57,76,74,67,83,70,75,88,100,100,100,100,100,100,100,100,100,83,8,26,100,100,100,100,98,80,49,3,1,21,66,34,4,42,59,76,75,84,86,94,76,27,18,27,68,62,66,70,74,74,73,67,51,30,29,67,75,55,59,66,62,57,42,34,67,75,55,46,39,55,56,43,35,80,75,68,68,73,63,38,37,42,36,35,33,33,32,10,1,2,4,4,4,4,4,3,3,2,1,1,1,1,2,35,74,35,15,70,56,20,2,41,71,68,36,35,19,3,27,69,53,78,42,66,68,62,54,24,43,31,5,37,40,42,47,53,40,46,37,21,28,22,3,16,27,19,14,9,4,2,1,2,1,1,1,1,1,1,1,1,0],"orp-ok":[0,5,70,100,100,68,69,100,100,98,62,62,72,56,35,31,26,12,5,2,2,2,2,1,1,1,1,1,13,100,100,93,79,100,100,100,87,11,92,100,25,8,23,49,100,100,100,100,88,44,73,81,56,35,35,93,65,12,17,4,45,48,61,79,83,89,83,54,63,74,66,70,63,46,52,57,57,49,38,61,64,44,47,41,28,23,25,22,22,22,13,4,2,2,2,2,1,1,1,2,58,68,45,38,20,100,100,100,100,42,2,63,68,65,60,67,62,42,63,80,34,1,35,47,45,65,90,89,96,95,94,93,74,29,5,9,41,37,27,52,69,40,61,69,46,62,55,49,48,49,50,33,40,46,48,47,26,43,33,26,21,20,20,21,20,13,4,3,3,2,1],"wait-ph":[0,4,3,54,76,88,100,93,43,57,72,100,100,34,46,52,69,100,37,7,85,100,63,58,92,82,54,100,100,100,83,92,84,78,83,76,41,2,5,96,100,100,100,85,58,39,46,78,78,75,71,61,50,39,16,4,3,3,3,2,2,2,3,1,1,1,1,2,25,59,100,100,63,93,100,100,83,10,49,100,56,18,10,25,31,84,50,68,100,66,17,10,57,71,67,65,72,82,86,64,51,11,2,8,46,58,40,48,28,2,10,14,44,38,38,33,34,41,33,7,7,9,1,1,34,47,11,24,100,62,46,49,85,82,14,53,100,29,5,51,65,59,55,48,51,69,69,59,57,58,58,62,57,49,75,53,47,65,69,63,44,17,35,35,5,6,47,51,47,46,41,26,16,33,31,29,24,17,14,6,2,1,0],"manual-ph":[0,6,31,87,95,100,100,23,13,4,50,100,54,100,100,33,69,63,71,100,77,26,44,93,56,3,82,100,100,96,48,86,92,38,2,23,100,100,100,100,100,69,58,51,79,91,79,66,49,44,26,15,14,45,66,74,85,90,87,77,85,70,7,64,100,25,12,53,82,43,96,28,1,13,64,59,48,44,37,34,32,33,33,31,33,23,7,4,2,2,2,2,37,73,99,97,11,58,56,42,100,100,100,100,94,79,63,43,6,4,34,56,47,50,50,25,4,19,40,36,30,25,27,25,7,3,3,2,1,1,1,1,1,56,91,54,100,100,100,84,74,15,30,100,90,4,41,67,85,66,60,65,67,82,82,82,64,29,68,71,42,63,75,64,16,24,60,61,76,73,75,68,48,80,88,83,90,70,43,62,62,41,36,19,53,67,71,70,69,29,24,46,54,50,45,48,30,2,19,30,23,21,25,23,21,13,4,3,3,1,0],"manual-orp":[0,6,85,100,100,81,100,100,100,88,13,100,100,34,11,18,54,100,87,28,73,68,78,100,95,86,54,41,26,74,86,96,75,74,83,65,44,40,76,78,76,23,6,45,56,55,30,22,57,55,56,44,35,16,13,36,23,10,34,7,20,25,30,28,19,12,4,3,2,1,1,32,70,67,22,31,44,48,65,64,60,51,40,47,57,15,2,8,56,62,57,63,37,23,53,99,100,92,77,65,54,35,8,2,1,2,2,3,2,3,2,1,1,14,27,52,51,8,31,93,95,95,38,58,81,100,100,100,100,100,63,19,100,100,11,18,63,85,68,64,59,60,78,82,79,58,51,91,90,51,100,89,81,86,94,94,95,61,100,100,94,92,85,42,57,82,52,50,32,11,62,71,68,67,58,13,21,52,44,45,34,35,4,18,31,28,23,27,28,21,5,4,3,2,1,0],"can-ph":[0,3,61,88,50,52,100,100,100,100,100,100,100,100,99,100,91,35,41,88,74,73,84,72,100,95,48,73,94,85,68,35,68,92,82,61,79,55,100,88,72,14,21,55,61,46,74,44,2,59,100,100,100,63,83,92,49,5,38,68,54,48,39,48,32,16,76,76,80,65,60,82,77,72,69,72,68,21,2,13,65,64,61,58,53,38,26,19,36,33,32,30,21,11,4,1,1,1,2,2,17,96,99,100,74,15,7,8,69,95,66,100,100,100,100,100,99,100,64,51,33,69,74,82,61,33,68,71,60,56,49,48,13,23,100,100,60,41,100,99,80,74,53,37,37,17,4,4,2,2,2,2,2,1,1,1,3,33,49,45,6,25,89,82,81,72,25,54,72,100,90,84,84,81,71,16,22,100,39,3,40,41,66,55,58,65,41,49,60,60,48,12,22,46,56,64,92,97,100,61,55,36,22,1,21,72,80,73,54,37,9,3,1,1,1,1,1,1,24,45,9,7,63,100,21,18,17,31,93,85,10,7,11,15,100,84,86,87,83,66,54,56,32,4,28,52,18,29,73,35,41,54,26,58,66,63,59,48,34,45,46,46,31,23,41,40,32,30,28,28,24,8,4,2,2,1,0],"can-chlor":[0,9,95,100,92,64,100,100,100,100,100,100,100,100,100,100,97,34,37,93,94,69,85,73,100,100,57,77,97,82,45,44,100,75,53,60,40,76,59,38,6,29,90,73,5,10,87,78,68,65,70,69,67,69,49,14,12,10,31,36,39,34,22,21,20,15,5,2,1,3,4,4,5,5,3,4,1,1,27,84,100,100,86,17,8,3,49,94,49,87,89,85,81,77,73,79,63,51,38,54,61,67,64,36,57,54,52,41,38,15,2,29,37,26,15,28,30,29,23,20,11,5,4,2,2,2,18,32,45,39,3,29,93,100,100,100,45,73,75,100,100,92,100,100,91,19,36,100,62,3,17,58,80,69,61,55,41,73,69,64,21,30,60,72,76,85,94,90,57,72,32,2,11,87,61,41,40,9,1,1,1,31,49,16,1,12,90,93,19,23,9,41,100,51,5,1,1,36,98,73,78,75,73,51,60,47,5,11,49,59,11,25,87,49,24,62,52,18,58,55,52,51,44,32,37,41,40,36,21,23,44,37,34,30,27,27,20,5,4,3,2,0],"fill":[0,21,88,100,100,100,100,47,26,16,4,39,80,77,95,92,26,15,100,100,100,37,10,1,16,53,73,37,2,3,100,100,100,27,36,41,12,10,4,47,100,98,100,100,99,72,62,50,4,20,39,69,64,52,34,44,61,51,35,28,38,45,39,13,1,19,29,28,20,14,9,5,3,3,2,2,2,2,20,18,5,69,70,33,40,77,34,82,64,45,76,92,52,39,100,100,100,100,83,42,52,31,15,72,94,100,71,49,70,82,74,66,43,37,33,31,13,4,2,2,5,60,80,81,81,63,15,7,2,61,100,64,100,100,95,91,94,93,89,92,72,48,44,75,71,23,14,15,74,75,76,58,56,53,66,63,74,70,69,73,78,59,62,70,51,11,2,13,39,45,38,45,39,4,8,9,21,29,27,23,24,8,2,2,2,0],"can-ok":[0,5,42,48,100,100,100,27,11,100,98,81,47,6,4,3,2,3,7,10,78,100,100,86,66,100,100,100,99,100,96,88,83,92,82,65,100,100,26,38,75,52,49,63,47,47,37,33,30,30,28,18,5,4,3,57,75,88,94,94,33,46,100,74,73,13,3,51,94,81,83,85,89,61,75,100,100,83,47,26,7,3,2,1,1,19,56,95,86,97,98,65,72,48,88,49,60,67,42,41,75,42,70,74,53,68,76,69,67,64,59,49,53,59,51,41,26,45,34,21,13,1,9,10,9,4,3,2,2,1,0],"can-intro":[0,2,43,69,47,67,100,100,100,100,100,80,50,50,100,100,38,6,10,65,79,75,78,69,69,98,100,95,97,93,37,79,100,100,68,96,100,96,92,47,11,4,29,59,52,76,59,39,27,3,15,43,47,69,20,1,19,56,57,55,61,61,61,55,50,48,51,51,51,53,55,54,37,30,26,28,26,17,4,2,2,2,2,1,1,1,1,0,1,1,1,1,1,1,1,1,9,9,15,45,78,59,13,85,100,58,53,40,100,100,78,100,100,90,85,81,57,20,10,5,66,100,98,65,10,16,52,44,27,54,54,43,39,6,20,69,68,73,42,65,47,83,96,83,72,7,1,3,23,7,3,1,1,2,2,1,1,1,1,0],"salt-intro":[0,9,28,52,51,100,100,100,100,100,100,100,100,99,21,57,100,100,75,65,72,100,100,18,13,50,87,92,89,90,98,90,85,77,64,52,43,36,32,12,1,12,30,27,20,19,5,2,2,1,1,1,1,1,1,1,1,1,1,1,10,36,64,80,40,57,49,100,90,52,100,90,19,14,100,100,100,46,49,57,100,96,100,100,91,80,71,61,56,8,21,70,75,80,39,36,8,12,33,36,6,33,75,58,98,56,70,88,62,43,34,29,29,20,8,4,3,3,2,1,1,1,1,1,1,1,1,1,2,6,8,43,49,54,48,26,52,73,70,64,68,48,44,6,2,29,61,29,18,54,27,59,38,3,45,93,71,67,64,63,66,40,4,19,47,54,50,56,39,16,32,47,43,36,45,43,44,49,31,12,12,11,39,26,16,18,22,18,15,9,6,4,2,1,1,1,1,0],"salt-default":[0,4,69,47,72,14,28,100,100,100,100,100,100,85,54,44,30,27,25,22,11,4,3,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,32,72,100,100,69,100,100,100,89,55,38,29,100,100,100,92,62,100,100,100,100,100,100,95,50,79,99,42,18,24,92,100,100,100,57,52,68,72,54,34,38,30,82,87,84,93,99,93,99,96,46,33,53,16,7,19,3,35,78,100,100,100,100,93,83,34,2,35,45,37,61,66,33,100,72,59,50,49,70,77,31,27,23,62,54,62,57,64,66,59,55,45,62,50,50,39,55,45,42,37,34,29,22,8,3,3,2,2,1,1,1,1,1,1,1,1,1,1,2,54,71,72,73,59,62,69,47,71,93,41,3,12,96,82,83,83,80,75,64,13,7,90,94,96,80,42,3,1,1,18,62,36,37,73,86,71,63,33,5,48,61,65,66,73,71,76,78,61,69,97,79,78,83,84,80,75,57,14,1,38,51,40,54,57,25,2,39,56,51,57,56,27,28,49,21,61,59,58,55,47,30,47,50,46,37,50,41,12,6,2,32,38,24,30,22,10,6,3,2,2,1,0],"salt":[0,12,61,66,69,77,74,57,37,7,9,100,86,12,79,68,100,100,42,8,76,96,68,56,48,40,39,34,27,20,13,6,4,2,2,1,1,1,1,2,2,42,100,100,100,86,13,36,58,66,69,100,100,100,100,72,18,19,19,82,85,43,34,65,65,53,48,64,58,29,40,90,52,33,48,59,26,10,78,76,73,67,63,53,31,45,50,46,41,11,2,10,38,35,30,28,26,23,22,23,14,3,2,1,1,1,1,1,1,1,1,1,1,2,71,100,100,91,97,66,100,63,82,100,38,2,9,97,94,98,100,100,100,100,40,1,29,87,80,69,49,26,1,1,5,70,57,36,86,100,100,67,63,14,15,70,50,60,64,71,82,100,100,59,91,100,94,94,91,93,96,84,38,8,12,54,46,31,65,38,8,11,53,54,48,53,28,34,46,18,57,58,61,59,57,36,23,32,38,37,30,33,27,7,5,7,18,28,10,24,21,15,7,3,2,1,1,0],"salt-ok":[0,13,100,100,50,25,76,100,68,4,28,80,96,64,59,49,41,21,19,11,3,2,16,9,9,5,3,2,2,2,2,1,1,20,100,100,100,100,46,3,33,100,100,100,100,95,100,90,88,88,88,59,51,46,64,73,82,75,47,74,69,50,61,61,54,50,93,100,100,65,77,100,96,51,62,86,91,92,79,72,58,52,49,42,33,32,31,23,7,4,4,3,2,1,1,10,32,68,53,62,76,94,100,100,100,100,90,70,23,15,9,69,64,51,43,32,64,21,2,6,70,77,51,70,84,49,89,71,67,60,22,19,50,45,30,53,53,52,50,42,39,37,35,23,6,4,2,1,1,2,2,1,1,1,1,2,65,100,100,100,80,97,70,100,86,75,61,35,71,82,94,95,89,46,20,54,66,55,57,42,64,60,44,47,31,28,34,35,34,18,1,16,36,35,29,17,5,4,3,2,2,1,0],"salt-enough":[0,3,43,52,66,85,98,100,81,13,83,100,100,62,82,100,100,100,82,45,31,63,100,57,46,87,100,100,87,57,54,47,8,7,75,89,100,100,100,100,84,37,29,36,30,26,25,13,4,3,2,2,1,1,8,29,39,26,39,52,53,52,37,63,93,96,52,100,100,100,100,100,98,69,21,12,15,59,65,37,39,63,73,69,68,20,6,31,43,40,43,25,58,56,58,60,58,57,53,26,14,13,46,51,29,17,34,28,20,8,8,4,2,2,2,1,1,1,1,1,1,1,1,1,1,14,55,46,67,80,62,74,72,42,71,47,28,62,46,45,25,63,67,52,10,32,51,28,59,36,55,51,49,46,34,25,40,38,40,27,2,16,23,22,16,8,5,2,1,0],"salt-high":[0,5,24,41,52,21,71,82,100,100,100,100,97,50,5,25,31,100,100,35,20,26,100,100,100,100,93,51,59,77,74,80,87,91,95,61,2,3,40,40,33,72,73,67,67,47,37,56,55,49,46,47,52,40,27,54,54,45,28,2,22,34,29,26,26,26,22,18,5,4,3,2,2,1,1,1,1,1,1,1,1,32,100,100,100,100,69,83,65,98,100,67,74,65,48,84,84,91,88,91,71,17,24,62,80,82,82,73,89,74,73,70,33,48,57,50,49,14,7,32,38,25,18,9,3,1,1,1,34,64,85,100,100,100,61,68,81,100,100,64,11,2,11,90,96,76,59,54,54,88,67,41,5,31,60,41,41,70,68,69,55,56,26,3,44,58,52,60,61,57,55,57,55,52,35,39,35,34,32,30,26,25,28,23,14,4,3,2,1],"frost":[0,4,7,66,78,84,56,13,52,91,100,100,100,93,92,95,97,98,98,100,91,67,63,55,32,61,45,32,27,23,18,6,1,14,10,5,2,2,1,1,1,1,6,41,81,62,72,30,31,86,100,100,100,28,53,53,89,82,53,55,51,53,5,23,64,56,66,40,35,52,79,83,93,97,64,47,95,70,8,10,2,26,40,18,17,16,26,48,68,54,62,71,71,59,36,42,61,60,65,54,21,47,75,42,33,61,69,71,62,57,48,32,9,2,30,41,29,3,17,54,62,77,60,36,42,60,55,53,49,16,3,35,51,37,33,62,63,58,61,48,58,57,45,38,54,56,56,54,43,43,32,31,27,13,4,3,2,2,2,1,2,1,1,1,1,1,2,62,75,11,17,81,63,21,62,72,100,100,100,100,100,96,50,62,26,12,100,100,100,100,100,61,53,39,5,10,18,79,76,74,80,69,57,18,1,1,0,16,33,48,99,100,61,55,96,100,100,100,100,69,3,57,100,88,40,30,100,96,73,56,100,100,100,93,87,75,59,47,48,52,50,47,16,31,28,15,9,4,2,1,1,1,1,1,0],"frost-ok":[0,4,32,28,75,100,44,2,17,60,96,100,100,100,89,76,29,6,2,1,1,1,1,1,1,23,68,84,100,100,54,78,55,100,100,97,91,73,15,57,80,33,23,20,71,94,100,100,100,100,91,42,2,38,62,70,94,36,30,69,77,74,83,100,94,57,45,83,78,71,65,63,56,48,47,48,53,53,44,96,93,10,18,51,46,35,87,74,78,86,71,71,66,62,54,40,14,4,2,2,2,1,1,2,46,83,100,100,71,65,54,62,89,100,95,63,87,88,83,68,57,38,69,81,80,74,73,70,72,54,33,37,65,57,53,46,39,34,27,24,23,19,16,6,3,2,1,1,0,0,0,0],"winter-alert":[0,3,26,64,81,78,57,68,100,100,97,100,100,100,100,100,100,100,82,48,45,40,65,66,36,8,1,35,75,23,44,32,18,18,100,78,58,47,20,1,15,18,25,30,26,17,4,3,2,1,22,36,53,48,99,99,100,100,100,100,100,100,100,100,92,100,97,59,62,80,85,82,79,72,59,33,34,62,64,39,69,64,57,58,52,50,53,40,41,45,30,38,73,88,95,50,58,74,77,83,94,100,96,56,8,1,9,39,45,47,49,43,43,20,26,33,11,51,59,52,43,47,58,52,45,42,24,8,7,1,17,15,31,31,28,27,27,15,5,3,3,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,14,83,45,3,20,99,48,37,53,100,71,20,14,37,63,99,32,11,71,54,17,2,24,81,100,100,78,21,10,100,100,99,51,3,17,15,4,1,1,16,48,66,44,100,100,58,3,1,29,88,56,42,30,72,22,14,30,58,51,57,49,48,63,67,67,49,32,19,15,50,57,63,51,56,67,66,62,63,59,42,35,31,32,36,33,33,16,25,24,30,26,28,9,5,4,3,2,1,0],"more":[0,4,100,100,90,94,100,100,56,80,100,57,47,57,100,100,100,100,100,100,100,100,60,82,100,100,93,91,100,100,85,84,44,56,56,51,45,35,31,27,21,14,4,3,3,2,2,2,2,4,38,56,56,41,7,37,88,28,13,57,61,80,79,73,66,65,65,35,79,86,89,93,68,54,63,38,62,74,65,50,55,52,49,54,55,38,47,40,16,42,41,36,30,27,24,27,27,13,1,1,15,52,47,33,40,54,61,30,63,67,59,56,54,64,58,51,48,40,17,53,50,54,51,52,59,57,58,57,59,55,38,39,31,5,7,26,35,29,26,25,26,17,5,3,2,2,2,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,0],"auto":[0,6,33,78,100,100,100,100,100,100,75,33,62,62,56,53,37,28,18,9,4,1,1,2,5,14,86,100,89,23,26,80,100,95,42,28,44,99,35,2,63,93,46,41,92,100,84,54,58,69,20,2,51,69,29,56,67,55,23,1,11,57,58,66,71,71,70,61,59,62,58,56,46,26,2,1,3,4,5,6,5,5,3,3,2,13,26,28,100,100,24,29,56,100,100,100,97,56,35,43,100,100,97,97,92,80,56,61,19,14,49,60,65,68,27,42,51,59,62,58,59,63,60,61,48,25,76,80,66,41,71,83,80,69,29,7,31,43,24,16,11,2,22,32,24,32,29,22,6,2,2,3,4,5,5,4,5,2,1,3,38,48,38,44,100,100,54,50,45,95,27,2,16,87,100,100,54,74,92,100,67,100,100,100,64,6,77,96,76,83,77,73,81,91,76,78,74,64,51,39,46,52,47,38,28,31,24,20,11,4,3,2,2,2,3,2,1,0],"weekend":[0,3,55,48,15,14,3,50,55,100,100,92,39,8,1,3,29,49,40,87,64,75,100,87,76,64,57,64,52,18,49,35,18,60,96,54,42,68,73,61,43,11,2,1,1,1,1,1,1,1,0,1,1,22,36,100,100,67,65,99,100,64,66,100,100,100,100,100,96,28,24,100,82,51,47,60,56,51,50,15,14,37,53,49,45,47,47,40,18,2,3,6,5,5,4,2,1,35,65,87,94,62,49,46,95,27,2,49,62,60,25,3,80,100,71,86,82,78,71,39,10,44,50,31,36,52,47,24,34,35,26,19,6,5,4,3,2,2,2,2,1,1,2,1,1,1,10,24,100,100,94,64,100,100,100,60,11,91,98,20,9,23,37,79,66,62,59,5,20,71,82,89,95,38,40,63,94,100,93,87,89,97,100,100,100,56,7,1,36,47,42,56,18,10,60,68,4,42,100,100,77,93,97,16,26,69,76,90,83,82,57,40,26,62,69,59,57,40,34,32,26,26,17,6,2,2,1,1,1,1,1,0],"eco":[0,3,21,53,81,83,100,100,10,23,62,92,69,100,100,100,100,100,94,70,44,23,11,5,2,1,5,31,39,37,6,20,84,100,100,100,100,100,85,8,31,100,100,100,70,61,52,91,85,81,68,82,100,43,34,62,60,26,11,11,75,100,97,93,36,3,68,71,100,95,55,4,38,38,37,45,37,26,12,6,2,2,39,53,46,47,53,44,44,58,47,45,46,40,26,16,55,71,72,88,67,100,100,96,89,92,81,74,69,57,25,1,3,42,42,37,52,57,50,31,5,9,62,46,67,60,20,2,40,63,23,20,66,72,63,68,36,53,67,68,53,32,4,3,5,10,49,57,51,18,12,41,56,55,40,7,32,39,51,37,36,42,40,39,30,45,49,41,33,53,49,20,1,2,18,47,32,26,23,10,4,3,3,3,2,1,1,0],"winter":[0,2,48,68,78,87,89,53,45,52,58,100,100,100,100,100,100,92,92,86,70,60,54,9,2,12,43,36,34,25,24,27,24,23,9,3,3,3,3,5,7,59,69,73,51,100,81,75,70,32,25,92,85,18,2,56,96,100,52,3,23,67,83,75,61,50,44,6,1,1,1,12,100,100,100,95,72,40,39,59,80,83,83,79,58,20,1,28,41,33,21,66,62,43,39,57,58,57,22,8,20,38,23,12,5,14,28,15,22,16,12,6,3,1,1,1,1,3,12,6,82,100,100,100,100,100,100,97,100,100,84,59,64,80,73,69,58,57,66,73,72,43,24,36,8,56,55,42,38,55,46,38,38,14,7,3,9,20,25,27,26,23,14,6,3,3,2,1,2,3,49,58,72,55,63,100,100,72,58,99,100,100,100,100,49,61,86,82,76,77,78,74,71,67,47,24,42,47,45,38,8,12,32,46,48,42,37,31,47,51,51,45,33,26,41,26,5,10,24,24,25,21,22,26,20,3,14,13,8,8,5,2,2,1,1,1,1,1,1,1,1,0],"away":[0,20,24,98,46,18,22,95,100,100,67,47,45,83,100,97,89,93,99,96,100,100,100,92,86,75,64,29,5,3,3,3,2,2,2,1,2,1,1,1,1,1,1,1,13,99,47,4,37,53,46,100,44,26,100,59,32,81,100,79,77,81,74,55,8,23,35,37,26,13,10,3,2,1,1,2,1,1,1,1,1,1,1,1,1,2,3,65,100,100,87,52,96,100,62,70,77,61,90,89,74,35,12,51,69,91,100,100,100,66,53,89,100,100,100,95,63,17,4,52,22,20,52,40,100,55,28,67,100,71,81,54,52,61,70,73,71,72,75,80,46,63,73,95,68,5,11,89,80,81,81,59,47,40,80,47,47,66,91,88,91,79,14,10,50,67,69,70,51,30,73,68,64,47,39,71,64,56,54,19,1,32,42,41,36,31,10,9,39,37,12,21,12,9,7,4,3,1],"prep":[0,14,90,78,68,81,76,59,100,100,100,100,81,100,100,100,100,65,60,30,17,43,100,68,51,57,25,2,42,47,36,27,23,21,15,20,23,20,12,4,3,2,1,1,1,1,41,60,38,60,100,100,100,57,57,100,100,85,47,46,38,78,61,68,70,56,39,69,74,69,60,48,46,72,58,48,16,2,47,63,85,73,34,56,100,100,91,64,36,44,42,37,32,23,4,1,1,32,47,33,43,76,86,100,98,88,87,64,40,46,39,12,57,58,48,34,51,54,58,60,59,15,1,43,41,17,1,9,33,40,15,14,33,38,29,20,31,35,34,21,26,26,16,6,4,3,2,2,2,1,1,1,0],"return":[0,4,30,83,100,83,4,100,100,100,94,7,95,100,65,51,9,8,95,87,76,58,23,10,7,24,29,29,23,10,5,3,3,2,2,1,1,1,1,48,72,61,71,50,92,100,100,99,100,100,64,44,29,46,100,100,86,63,63,60,64,61,51,44,37,36,34,30,29,22,14,9,4,2,3,2,1,2,1,2,31,24,87,100,94,58,93,100,100,100,100,99,93,62,60,89,63,52,46,62,68,25,18,7,39,73,75,59,4,48,58,70,56,48,36,5,19,47,20,25,36,7,45,50,51,58,47,38,47,49,48,37,34,44,39,31,26,24,25,22,11,4,2,2,1,1,1,1,1,0],"water":[0,5,7,47,83,100,100,100,59,31,90,100,100,100,77,10,71,91,74,93,76,65,37,23,27,34,31,29,27,27,25,8,4,3,2,2,2,1,1,6,49,63,36,81,54,3,89,96,100,52,94,100,68,40,51,100,87,45,100,100,100,100,89,35,2,19,97,47,45,68,77,71,49,53,21,20,74,64,37,40,46,40,30,26,54,74,62,67,100,100,100,80,42,6,1,1,6,65,52,36,68,100,57,36,100,100,82,47,84,95,94,86,81,77,67,36,56,64,69,50,34,45,39,33,28,28,31,27,25,16,5,3,5,3,2,2,1,1,1,1,1,37,61,44,41,100,100,92,93,100,100,55,83,100,67,72,51,16,32,74,76,43,52,88,97,98,90,31,2,9,48,58,12,48,61,47,100,46,39,64,82,94,83,48,46,78,73,67,65,57,11,1,13,69,42,4,28,64,65,59,64,61,57,58,56,30,49,52,50,35,12,3,12,30,28,24,13,9,7,4,3,3,2,1,1,1,1,1,1,1,1,1,1,1,1,1,0],"how-auto":[0,18,80,100,100,100,100,71,59,40,100,100,100,77,71,100,100,100,98,90,74,28,1,38,59,55,51,48,39,80,80,68,67,62,66,71,76,64,47,66,30,16,47,20,57,50,45,47,35,23,42,36,26,18,44,35,18,28,25,16,8,4,1,1,2,2,1,2,1,2,1,1,1,1,16,34,33,73,89,98,100,100,100,98,76,12,3,54,100,100,100,100,73,5,23,84,100,77,33,70,83,83,75,83,78,57,35,75,91,62,66,100,100,100,80,54,29,2,1,1,2,32,32,3,50,47,65,68,71,65,62,58,49,9,43,48,18,16,41,64,51,41,8,1,33,46,41,40,32,30,28,25,24,23,24,20,7,3,2,1,1,1,1,1,1,1,10,26,44,68,73,37,35,97,100,57,100,100,100,76,18,10,2,28,100,65,65,100,73,8,69,78,53,81,80,45,42,39,31,57,49,44,42,6,1,53,52,16,13,75,92,100,60,53,95,84,43,6,19,92,95,92,78,65,65,89,87,59,7,1,12,59,53,42,56,64,45,27,40,57,61,59,47,46,42,24,34,34,28,24,22,22,27,16,5,4,4,1],"how-manual":[0,3,23,26,64,98,100,100,100,87,69,24,1,15,85,91,69,100,100,100,100,100,100,71,100,100,90,57,87,100,100,100,98,100,85,59,23,4,37,63,39,41,83,79,61,89,63,71,76,39,66,79,44,39,66,55,38,34,41,41,41,37,31,29,33,32,31,16,3,3,3,2,2,1,1,1,1,2,77,100,100,100,42,9,3,53,89,57,100,97,20,65,62,58,100,79,50,4,22,68,55,16,17,86,100,100,87,51,69,66,33,2,14,99,89,90,80,66,48,30,46,54,57,71,58,59,53,38,31,28,27,19,1,15,21,22,14,8,3,2,1,1,1,1,1,1,1,3,33,37,14,40,43,72,69,45,100,77,5,71,91,71,86,58,8,7,51,53,55,35,12,24,55,62,59,48,52,47,34,6,2,27,37,37,32,28,28,22,19,6,4,4,3,2,1,0],"diary":[0,8,88,99,66,57,36,100,100,71,100,100,100,60,100,100,100,100,57,2,7,100,100,61,54,58,6,31,57,37,33,14,79,71,60,66,68,65,43,32,23,69,77,78,82,83,80,79,61,29,3,14,9,27,31,31,26,13,3,1,1,2,4,4,4,4,3,2,1,1,36,95,85,64,95,100,74,100,100,100,100,100,100,100,89,47,48,87,83,61,61,35,4,7,63,73,68,75,65,66,82,53,35,47,72,94,99,80,26,14,11,40,71,78,91,78,35,17,34,37,33,90,31,2,10,78,65,6,21,94,72,76,72,51,50,54,72,76,80,72,70,70,65,58,54,54,57,48,24,44,50,31,47,55,45,36,5,19,42,30,19,32,37,31,23,33,29,17,7,4,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,0],"diary-empty":[0,3,44,77,100,100,100,100,100,100,13,23,100,100,100,100,100,100,100,100,100,71,100,100,88,10,14,55,87,83,74,21,82,75,67,76,61,58,58,20,4,72,83,95,78,60,12,3,2,2,1,1,1,13,55,41,9,28,55,56,81,81,53,75,26,10,22,56,38,20,49,67,66,50,98,78,72,55,27,54,100,100,100,94,76,56,14,1,4,66,75,51,50,66,74,84,85,77,55,6,31,87,65,64,11,73,78,19,52,57,63,58,12,12,67,41,27,50,56,36,74,62,58,52,47,42,35,35,34,37,32,7,4,4,3,3,3,3,3,3,3,2,2,2,1,2,64,58,23,39,41,78,79,70,12,3,65,94,99,94,29,3,70,100,70,54,81,93,88,44,100,100,100,100,94,94,96,92,89,82,52,16,31,55,32,78,48,42,75,78,43,79,73,65,49,45,77,73,69,66,67,66,48,41,34,28,29,24,17,7,3,2,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,0,1,1,1,0],"cases":[0,3,78,69,8,44,62,58,24,43,100,100,100,100,100,91,91,83,64,52,49,37,71,68,58,24,21,100,100,100,71,56,100,93,77,23,32,74,47,53,46,41,36,33,29,11,6,3,4,3,2,1,2,2,2,2,1,1,1,2,2,13,91,100,60,84,100,100,92,36,10,100,100,16,53,46,91,61,67,91,92,53,61,60,37,1,70,95,72,59,46,39,34,28,12,8,5,4,3,2,1,1,1,43,64,19,46,92,100,100,100,100,76,68,100,65,84,100,95,94,77,77,41,25,69,67,100,81,56,44,80,100,95,93,68,27,62,62,57,58,60,58,39,81,77,79,80,79,79,78,80,38,3,1,1,39,44,31,47,72,98,51,72,76,67,55,36,4,12,48,19,13,46,56,53,54,57,34,57,64,52,32,27,3,9,39,33,34,31,29,25,9,5,1,7,31,26,26,15,6,4,2,1,0],"salt-calc":[0,12,66,100,45,23,80,62,100,100,27,34,100,100,100,100,100,100,100,100,100,100,99,96,70,17,24,11,21,100,94,89,82,67,73,73,69,68,48,34,21,11,10,4,3,3,2,2,2,1,1,1,1,1,1,1,1,1,1,25,31,51,74,79,47,100,92,77,45,5,53,45,20,1,43,67,47,57,100,100,100,100,100,100,59,100,100,89,44,56,100,93,82,79,76,78,75,72,73,69,41,4,2,2,2,35,58,59,57,72,80,87,81,52,77,73,72,64,59,57,54,59,52,37,63,64,72,74,74,69,68,60,50,42,40,12,15,18,3,1,9,51,42,25,22,69,69,38,72,78,69,22,15,65,71,45,73,72,24,2,45,75,50,70,60,19,60,33,56,67,62,54,50,31,42,52,46,41,39,25,3,6,17,44,11,29,25,24,23,15,7,4,3,2,1,1,1,1,4,9,9,81,100,100,90,47,47,100,100,99,96,71,68,42,5,11,87,61,16,64,34,70,51,8,41,83,67,67,63,69,42,5,18,52,47,51,43,15,36,53,49,30,47,41,49,57,39,14,13,13,54,34,21,27,29,28,23,8,4,3,3,2,2,2,1,1,0],"waiting":[0,16,83,100,100,100,100,100,64,87,100,100,100,55,48,88,100,49,15,78,100,100,100,71,78,69,59,92,85,75,24,57,69,100,72,22,38,13,15,97,70,46,52,59,43,21,22,46,43,14,1,46,74,92,100,91,41,37,59,72,72,53,19,1,1,20,54,33,9,32,59,40,35,67,79,76,66,61,56,71,70,70,64,34,45,50,43,42,40,32,20,35,34,29,22,30,22,7,3,1,17,7,7,3,2,2,2,1,1,1,1,1,10,27,88,100,77,4,15,68,97,100,94,98,99,100,43,45,47,52,77,79,72,51,84,69,20,1,14,63,69,87,86,84,54,41,38,36,26,2,10,31,36,32,28,22,9,3,1,0],"flow-wait":[0,3,62,75,100,100,71,3,67,100,100,31,24,62,74,79,100,51,7,50,87,50,52,80,93,86,68,45,29,52,46,32,24,25,16,9,4,4,3,2,2,2,1,1,1,14,43,50,97,100,76,100,95,57,78,89,93,100,100,100,94,57,100,100,97,98,74,14,10,4,13,31,59,29,2,7,54,19,1,53,75,44,3,23,45,55,34,44,43,40,15,4,35,54,47,51,34,23,41,44,28,31,32,24,17,6,5,3,2,2,2,2,1,1,1,1,1,1,1,1,1,3,48,77,60,22,78,29,20,100,100,100,100,100,99,80,65,56,37,21,21,17,79,95,46,38,100,100,100,100,76,16,11,54,65,41,45,68,77,74,70,56,20,59,54,12,11,15,46,45,41,25,49,45,45,46,50,52,50,33,28,41,45,41,40,40,36,40,37,11,31,32,32,29,28,27,24,30,24,6,3,3,1,0],"ph-fixed":[0,10,20,95,100,61,96,100,100,100,100,65,53,47,10,5,85,100,100,100,100,93,45,28,40,30,18,13,5,3,2,2,1,1,2,7,38,66,43,88,96,64,7,89,100,32,1,1,100,100,100,100,94,72,64,87,100,100,90,35,27,57,36,48,35,73,49,13,5,28,38,56,69,71,70,66,46,42,53,53,55,59,44,48,57,48,39,40,52,40,37,32,26,20,16,21,22,24,17,5,3,2,1,1,1,0,1,1,1,1,2,11,26,47,40,33,24,11,41,37,29,38,38,17,13,30,35,28,38,36,26,10,23,32,32,31,31,30,25,17,21,26,22,17,11,4,2,0],"orp-fixed":[0,8,41,95,100,74,100,100,100,100,19,13,100,100,22,25,8,39,48,100,99,21,49,64,64,70,89,100,58,80,93,54,62,51,77,21,17,2,41,48,26,79,100,96,100,100,76,63,100,100,99,90,85,50,79,74,65,53,51,73,67,58,52,41,29,22,28,27,23,20,7,5,4,3,3,3,2,2,2,2,2,2,1,2,46,61,61,60,55,62,69,56,63,72,74,72,70,66,55,56,60,60,37,50,60,26,1,33,51,45,31,77,68,74,78,73,77,76,55,17,4,1,1,1,1,0],"flow-fixed":[0,9,46,95,100,100,100,100,64,100,100,92,68,90,100,74,61,49,91,59,11,9,59,66,73,78,72,65,61,37,21,29,29,24,28,25,8,5,4,4,2,2,2,2,1,1,1,1,2,9,71,100,100,57,9,100,89,100,100,17,40,45,100,84,60,52,67,100,49,30,64,99,82,94,94,70,7,29,73,78,75,72,57,15,14,57,50,57,42,43,26,17,73,65,46,57,75,68,76,78,74,73,79,74,68,56,46,41,59,63,65,53,47,61,60,48,38,34,27,26,14,5,3,0],"interrupt-fixed":[0,4,34,61,100,100,80,100,100,73,95,83,100,100,100,73,21,100,64,19,16,67,73,98,100,100,100,100,71,55,68,78,97,93,89,84,85,86,61,48,57,82,73,65,46,51,71,59,42,46,77,73,72,66,66,58,39,44,38,33,28,24,21,22,16,4,3,3,2,1,1,35,66,76,44,50,37,77,100,99,64,100,88,13,24,87,76,21,3,1,14,63,68,55,61,74,69,61,60,40,8,22,3,13,16,31,29,20,20,5,2,2,2,2,2,2,16,21,88,97,100,100,66,12,10,4,16,55,70,51,59,52,89,80,89,89,89,100,100,80,28,31,57,14,2,63,65,32,2,25,28,44,30,23,33,33,28,27,22,18,8,4,2,2,2,1,0,0],"ping-ph":[0,4,79,91,75,63,49,23,3,2,2,61,76,94,100,82,65,99,100,99,100,100,67,56,63,13,4,95,100,100,100,100,42,40,50,46,34,100,84,85,100,100,38,91,100,78,3,13,100,100,100,100,67,64,100,100,79,49,57,33,23,100,100,69,16,13,66,66,67,71,56,53,48,44,38,95,80,65,82,85,57,39,34,74,75,82,82,63,30,48,68,37,55,49,58,77,61,52,34,61,58,54,48,32,34,40,30,50,56,48,31,16,8,2,1,1,1,1,2,2,2,2,2,2,1,1,1,1,1,1,2,75,69,13,100,100,84,82,100,100,20,45,100,82,62,39,91,27,3,52,51,74,65,62,61,70,66,47,22,1,38,59,19,1,65,96,74,9,46,84,63,13,43,40,33,44,32,16,6,3,2,2,2,49,59,46,11,23,58,74,78,74,69,70,65,55,9,46,58,64,29,4,10,40,38,34,33,25,14,6,4,4,3,3,2,2,2,1,1,1,0,0,1,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0],"ping-orp":[0,14,86,86,93,93,83,30,97,100,100,94,100,100,85,56,80,76,61,11,2,100,89,100,100,100,98,95,41,33,81,93,92,92,40,5,3,2,2,2,1,2,1,13,33,31,65,57,24,46,89,64,3,32,31,88,100,63,29,47,32,73,100,100,66,68,100,100,100,100,100,49,1,23,66,99,92,64,53,52,27,73,79,70,56,37,80,86,42,78,97,93,91,20,4,78,100,96,80,13,2,51,66,63,17,3,42,79,85,87,61,22,41,93,91,75,77,71,42,64,77,61,49,79,89,91,63,9,29,90,61,10,14,4,49,40,86,83,79,78,71,59,61,48,75,99,100,100,100,100,100,62,69,43,16,6,42,61,86,100,91,78,18,3,15,10,43,68,75,51,33,83,78,65,71,73,67,63,59,59,65,50,24,39,50,45,42,36,19,2,31,21,31,30,30,25,11,4,3,2,2,1,2,1,1,1,2,1,13,68,43,15,100,100,70,55,89,100,44,13,100,34,12,85,75,70,51,69,69,28,30,41,12,10,58,67,43,22,38,57,54,15,11,35,34,30,26,10,7,5,4,2,1,1,1,1,0,0],"ask-ph":[0,6,53,79,100,100,100,100,100,69,100,67,23,5,41,50,76,60,64,76,100,100,100,99,90,84,26,29,71,48,51,39,3,11,63,53,40,35,36,31,24,9,5,3,2,2,1,1,1,1,2,6,9,49,82,41,68,100,87,23,54,100,82,19,1,29,100,100,100,89,54,41,47,91,94,93,92,82,71,62,59,37,28,68,81,54,64,67,68,42,40,57,65,64,63,63,63,52,43,13,10,41,38,30,27,29,46,29,2,13,17,27,29,26,16,5,3,3,2,1,1,1,1,7,64,69,84,95,98,80,69,100,67,8,100,80,93,96,79,51,15,74,67,64,67,67,62,64,53,56,61,52,61,58,44,42,66,66,71,100,94,84,79,65,18,3,1,1,1,1,1,1,19,69,78,90,76,76,100,100,70,100,100,100,100,56,50,25,5,60,51,34,93,100,87,53,84,100,91,79,79,73,54,55,33,42,60,52,41,32,32,30,21,9,5,4,3,2,2,1,1,1,1,1,1,0,0,0,0,0,2,3,1,1,1,0,1,0,1,0],"ask-orp":[0,3,49,74,96,100,100,100,100,79,59,93,67,36,21,14,5,3,2,2,1,1,1,27,64,28,28,90,100,100,34,19,41,100,100,93,12,16,97,73,12,16,68,100,100,73,45,44,29,98,89,92,92,96,98,82,62,55,42,79,70,19,2,13,23,38,32,24,26,12,5,3,2,1,1,1,16,64,82,59,9,37,71,72,74,71,65,22,36,17,66,57,41,11,42,69,70,75,44,100,99,99,100,95,43,95,100,97,93,85,84,65,50,50,6,12,74,61,69,55,100,100,100,100,63,47,8,3,52,68,64,75,45,6,27,43,54,76,76,61,25,6,48,51,38,13,24,48,51,31,53,43,13,42,49,23,37,34,32,28,20,23,17,3,2,2,1,1,1,1,1,18,55,97,100,71,69,68,100,100,62,100,100,100,80,72,57,45,58,43,100,100,84,51,91,95,82,84,82,74,66,34,46,62,51,36,33,31,26,22,14,7,4,4,3,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"hint-fill":[0,10,96,100,61,62,57,100,100,100,79,30,8,1,16,96,77,100,100,100,76,58,53,8,19,83,100,100,93,41,41,54,39,36,37,30,23,12,6,4,3,2,2,14,54,39,33,84,67,57,30,31,43,98,95,91,84,81,77,81,71,75,74,58,53,63,53,49,43,32,39,48,41,37,13,30,28,6,2,17,7,5,0,0,1,1,1,1,1,1,3,58,56,70,69,57,99,50,38,57,100,100,71,79,100,100,100,100,85,40,3,49,61,73,74,80,82,79,33,17,19,71,77,75,77,79,64,51,15,3,3,2,1,2,1,1,1,1,0],"hint-chem":[0,6,34,56,91,87,36,19,58,100,100,76,13,3,3,78,95,91,79,52,71,78,85,91,100,100,82,59,100,71,4,85,100,100,96,74,81,76,58,5,74,76,33,3,18,48,48,31,20,7,4,4,3,3,2,1,2,2,2,2,2,2,2,2,2,2,2,2,3,22,92,100,100,87,82,83,55,100,71,100,100,100,75,15,6,14,59,94,98,91,73,18,37,71,83,73,80,35,67,58,44,35,30,26,29,26,16,7,5,3,4,3,2,3,2,1,1,1,1,1,1,1,1,11,72,56,74,93,100,75,11,65,88,92,85,17,76,98,100,74,86,100,46,11,3,16,76,98,91,98,100,100,90,28,22,28,98,100,84,22,11,64,68,42,72,78,75,84,80,65,63,69,49,41,86,100,57,78,100,97,80,42,3,1,0],"hint-people":[0,3,66,83,70,53,52,65,74,80,55,40,40,100,100,100,100,100,48,2,58,71,49,23,96,88,96,62,49,100,100,100,95,99,93,74,74,67,50,52,60,87,74,38,9,36,34,26,21,12,6,3,2,2,1,1,1,1,1,15,43,45,52,64,70,82,84,51,70,91,95,92,79,75,43,8,18,45,66,61,58,41,31,53,54,31,50,48,42,28,19,34,40,36,33,30,22,8,6,6,6,5,7,4,2,1,1,1,1,1,1,1,1,1,1,1,15,82,79,47,100,100,100,100,54,78,100,100,100,100,88,53,41,65,34,34,100,100,36,83,81,72,76,64,59,56,52,66,68,66,67,71,66,59,53,49,46,39,33,31,28,23,28,27,28,29,18,4,4,3,2,2,3,2,1,0],"hint-none":[0,5,34,34,100,100,97,54,50,57,73,67,48,38,19,7,3,2,2,2,1,1,2,2,2,1,1,1,1,24,45,16,22,34,38,80,94,100,100,100,16,19,100,71,9,32,100,100,61,55,76,72,45,100,100,93,96,100,100,100,100,100,86,86,97,100,99,79,59,31,18,3,1,11,14,6,6,2,2,2,1,1,1,17,46,66,63,78,85,83,81,87,43,40,10,68,89,53,76,48,96,91,100,100,93,74,13,82,50,100,96,78,70,78,23,3,45,68,74,72,14,6,64,82,55,55,31,54,77,79,48,76,86,82,35,19,57,84,71,59,20,39,70,83,66,81,94,71,7,56,59,46,75,43,29,47,45,40,29,27,17,4,2,2,2,1,1,1,1,1,1,1,1,1,1,1,0,0],"hint-probe":[0,2,34,32,71,73,26,1,17,28,50,43,41,36,31,20,9,4,3,2,2,1,1,1,1,1,1,1,1,3,56,73,96,100,100,100,68,95,100,100,100,23,66,71,65,100,66,34,86,87,45,78,100,100,100,99,77,57,100,98,100,100,100,100,99,86,77,83,50,46,10,10,79,82,23,34,82,40,96,43,48,87,100,93,86,78,80,84,94,86,71,42,59,52,45,54,50,8,1,59,47,67,73,82,78,86,48,28,63,80,88,88,83,80,63,10,4,3,2,1,2,1,2,13,60,67,17,25,100,100,97,78,100,77,38,100,100,90,85,89,78,24,16,29,64,65,64,65,73,48,66,62,62,59,26,9,2,22,60,42,53,61,59,61,67,66,61,50,25,36,46,15,1,13,59,64,55,36,2,18,42,35,29,26,18,10,4,2,2,2,2,1,1,1,1,1,1,0],"hint-wait":[0,6,31,96,96,62,53,45,69,46,53,31,24,12,6,3,3,23,55,67,61,63,77,74,59,8,58,68,70,68,54,31,46,94,36,100,100,100,41,47,48,39,33,30,22,8,4,2,2,2,1,1,1,1,2,26,45,73,100,95,17,14,52,89,82,96,94,100,88,48,46,37,100,100,99,97,76,81,71,60,100,100,100,100,92,86,73,26,28,58,73,94,62,93,99,90,94,71,35,53,66,65,58,22,2,15,51,40,32,26,8,1,1,5,97,100,89,62,44,47,100,100,100,100,41,94,100,100,96,39,4,55,52,75,72,90,88,89,55,19,18,62,89,100,100,100,100,89,70,20,1,2,47,58,46,37,41,67,65,24,11,54,58,48,39,33,47,43,31,31,24,7,4,2,2,1,1,1,1,1,1,1,1,1,0],"test-ph":[0,10,80,98,59,50,100,100,100,52,22,3,69,97,29,14,79,99,87,65,63,44,87,88,71,40,5,8,73,19,1,44,96,83,85,67,23,49,45,46,40,34,33,29,23,17,14,10,39,43,64,91,100,100,99,81,63,12,100,100,16,2,100,100,100,100,77,51,58,99,100,100,100,100,67,34,50,72,94,91,91,98,96,63,100,100,100,100,88,56,98,70,57,39,22,78,82,87,83,66,10,21,71,71,57,48,44,39,5,20,47,33,24,20,26,28,15,5,2,2,2,2,2,2,2,2,1,1,1,1,5,79,98,64,14,17,16,99,90,82,69,17,4,63,60,41,22,36,34,31,15,9,4,3,2,1,1,1,1,1,1,1,1,1,1,1,1,2,1,0],"test-orp":[0,6,27,38,39,100,100,100,100,100,84,3,6,100,100,100,38,2,24,100,99,11,2,19,100,100,100,100,41,33,34,68,70,62,44,7,45,84,65,92,100,100,100,79,66,87,72,38,3,27,59,57,59,51,44,31,4,8,16,60,66,73,73,29,21,12,14,14,12,43,62,64,58,62,59,57,58,59,43,25,41,47,27,23,49,64,68,35,26,45,29,22,12,6,3,3,2,1,1,1,1,10,43,52,33,3,61,100,100,100,82,50,61,100,100,95,100,100,78,7,61,100,54,3,44,46,63,57,62,65,44,51,63,57,63,64,70,83,59,55,100,84,85,66,35,70,74,43,53,31,7,56,57,55,59,57,16,11,67,74,55,40,34,20,4,51,56,54,64,63,46,25,43,51,52,53,58,62,56,43,10,11,9,34,40,37,35,20,21,28,10,1,36,40,37,35,31,25,20,28,22,15,16,11,5,3,2,2,2,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,2,44,72,84,36,11,21,5,75,100,51,100,55,9,6,51,53,39,19,20,28,29,26,18,7,3,2,2,2,2,1,0],"test-help":[0,5,70,80,100,100,100,100,52,56,100,48,15,100,100,73,54,2,2,7,80,82,49,67,56,18,38,50,74,95,100,82,64,31,3,3,1,1,1,1,2,1,1,1,5,69,100,100,100,100,100,43,67,71,55,33,15,27,27,20,20,8,4,3,3,2,2,3,2,2,1,2,6,69,90,99,100,49,12,6,27,92,52,100,100,99,100,100,96,81,82,73,75,53,16,16,52,52,50,55,48,26,57,53,12,7,41,80,82,67,10,13,100,95,100,100,90,59,6,1,25,47,45,51,19,10,29,57,39,78,98,100,82,55,87,80,74,70,66,61,58,52,29,31,56,59,46,97,84,28,47,50,46,48,48,12,24,50,45,60,55,56,49,37,50,49,28,23,49,46,39,34,44,41,35,33,23,21,14,11,11,12,25,31,27,18,8,2,1,1,1,1,1,1,1,1,1,1,0],"test-diff":[0,8,77,91,99,89,75,100,100,100,100,100,100,66,55,36,87,68,45,60,66,81,41,21,33,91,100,100,100,74,39,93,100,100,90,78,65,56,44,45,25,5,4,3,2,1,2,2,67,76,94,72,21,10,3,69,100,59,100,100,100,100,93,100,98,96,91,62,45,56,58,45,52,5,70,98,82,84,35,79,88,79,37,42,62,29,2,12,50,55,45,29,3,29,41,38,34,32,25,27,8,3,3,2,2,1,1,1,19,61,31,6,84,100,100,72,49,14,74,100,41,5,82,92,100,64,70,72,75,92,82,82,50,79,80,67,51,100,100,97,96,92,89,86,83,78,67,49,60,83,82,47,2,40,51,33,47,55,49,55,32,12,37,64,70,74,48,26,52,80,76,78,81,84,64,42,88,99,90,85,63,33,26,63,74,66,44,71,70,56,44,13,1,1,1,31,65,24,10,55,71,23,50,47,19,27,32,30,24,18,11,5,5,3,3,3,2,1,0],"test-again":[0,13,89,49,45,40,22,23,100,100,100,62,6,68,100,62,47,46,93,46,7,32,72,32,18,8,41,84,40,39,57,100,93,82,84,93,87,66,51,25,4,3,2,3,3,1,1,1,1,1,1,1,1,15,25,67,50,68,75,50,14,77,55,86,76,73,66,58,45,63,58,34,8,10,59,65,65,62,60,53,51,30,36,71,59,48,45,39,36,36,25,31,32,36,19,4,3,2,2,1,1,1,1,2,1,65,100,100,100,60,14,6,13,76,100,50,93,88,83,79,80,84,79,78,78,75,72,59,26,13,27,51,48,54,52,32,55,29,3,10,45,58,49,27,1,17,41,35,32,26,24,23,5,4,2,1,1,1,1,1,1,2,52,25,42,100,85,76,20,86,95,17,51,81,92,83,67,100,100,100,65,100,100,63,100,100,100,100,100,100,100,100,98,50,70,100,76,81,82,62,63,60,63,65,50,63,57,46,33,6,15,53,47,31,33,28,29,24,24,22,14,5,3,3,1],"test-new":[0,3,35,87,71,51,100,100,100,100,100,57,58,13,2,79,100,100,100,100,81,35,67,57,41,28,17,5,3,3,2,1,1,1,1,1,2,2,1,22,69,81,100,85,24,74,88,100,100,100,100,99,98,87,48,2,70,100,100,88,54,37,19,3,30,25,24,56,71,31,2,57,61,37,38,54,52,39,29,56,58,44,35,26,47,48,31,36,30,21,13,7,4,3,2,2,2,2,41,57,47,49,9,51,78,26,24,62,45,51,81,96,100,95,64,48,77,77,77,73,69,27,54,41,58,17,47,61,35,19,20,24,14,19,46,52,45,37,41,45,43,41,43,21,10,58,47,18,55,34,20,34,31,28,22,13,10,5,3,2,1,0],"test-done":[0,12,72,99,100,100,100,100,38,3,26,70,47,33,23,8,6,3,3,2,2,1,1,1,1,1,1,1,9,63,73,100,100,54,80,100,100,77,44,86,45,2,30,100,100,100,73,22,79,100,100,96,94,99,99,93,58,8,10,77,75,73,62,59,25,12,14,31,58,49,35,17,17,49,72,90,98,100,73,45,47,35,56,62,64,49,48,75,72,67,62,24,40,63,42,67,44,15,14,61,64,56,17,4,1,31,61,59,42,54,51,47,47,28,21,8,1,16,20,27,22,14,7,4,3,3,2,1,2,1,1,2,2,2,37,62,64,73,73,86,80,48,52,83,100,100,100,100,100,90,15,17,100,85,35,84,87,85,87,98,69,40,58,54,37,24,14,5,2,2,25,59,54,10,18,33,4,8,75,64,63,50,19,6,2,1,1,1,2,1,2,0,0],"test-service":[0,2,64,71,92,100,100,76,82,100,100,100,69,68,64,100,100,100,65,13,95,100,100,56,100,100,100,94,62,47,13,3,12,45,62,74,58,38,97,100,81,34,8,2,22,55,61,78,65,19,41,32,46,38,31,31,30,21,9,5,5,2,2,2,2,2,2,1,2,3,2,20,51,86,82,49,79,100,100,100,100,19,63,100,41,2,55,82,91,54,63,58,59,73,73,51,42,64,69,58,58,100,99,100,100,97,92,95,96,100,72,58,100,100,59,51,57,46,45,15,27,72,67,57,44,4,62,62,71,66,67,44,17,65,71,49,48,28,5,51,55,54,41,49,42,39,33,30,16,6,5,3,3,2,2,2,2,2,1,1,1,1,1,40,60,59,80,62,20,9,4,29,98,41,73,89,84,76,75,73,71,72,70,69,64,58,35,10,4,6,21,41,63,56,9,10,14,60,55,60,65,60,50,14,14,43,49,50,52,57,41,45,50,19,2,13,54,48,43,17,2,27,36,31,26,24,14,4,2,1,1,1,1,1,0,0,1,0,1,0]};
const Q=x=>root.querySelector(x);
let silence=false, userStarted=false, clip=null, task=0, frameId=0, speakingNow=false, currentVoice=[], isPlaying='', repeatTimer=0, viewRestore=false;
const still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
try{silence=localStorage.getItem('sp-quiet-7')==='yes'}catch(_){}
lines['info-ph']='Hodnota pH trochu stoupla.';tracks['info-ph']='hlas/info-ph.mp3';peaks['info-ph']=peaks['ph'].slice(0,55);
lines['info-orp']='Účinnost dezinfekce klesla.';tracks['info-orp']='hlas/info-orp.mp3';peaks['info-orp']=peaks['orp'].slice(0,56);
lines['info-can-ph']='Podle mého odhadu došel přípravek na snížení pH.';tracks['info-can-ph']='hlas/info-can-ph.mp3';peaks['info-can-ph']=peaks['can-ph'].slice(0,97);
lines['info-can-chlor']='Podle mého odhadu došel kapalný chlor.';tracks['info-can-chlor']='hlas/info-can-chlor.mp3';peaks['info-can-chlor']=peaks['can-chlor'].slice(0,72);
lines['info-frost']='V noci má mrznout.';tracks['info-frost']='hlas/info-frost.mp3';peaks['info-frost']=peaks['frost'].slice(0,39);
const player=new Audio();
player.preload='auto';
player.setAttribute('playsinline','');
function setVoiceMute(v){
 silence=v;try{localStorage.setItem('sp-quiet-7',v?'yes':'no')}catch(_){}
}
function chooseView(v){
 root.dataset.view=v==='desk'?'desk':'phone';
 root.querySelectorAll('[data-viewto]').forEach(el=>el.setAttribute('aria-pressed',String(root.dataset.view===el.dataset.viewto)));
 host.dataset.layout=root.dataset.view;
 if(host.closest('.playarea'))host.closest('.playarea').classList.toggle('show-desk',v==='desk');
 screenPane.scrollTop=0;
 if(userStarted&&host.closest('.playarea'))requestAnimationFrame(()=>host.closest('.playarea').scrollIntoView({block:'start'}));
}
root.querySelectorAll('[data-viewto]').forEach(el=>el.addEventListener('click',()=>chooseView(el.dataset.viewto)));
function switchVoice(){
 const btns=root.querySelectorAll('[data-a="rpmute"],[data-a="voice"]');
 const label=silence?'Zapnout hlas':'Vypnout hlas';
 for(const item of btns){
  item.setAttribute('aria-pressed',String(!silence));
  item.setAttribute('aria-label',label);
  item.title=label;
  if(item.dataset.a==='rpmute')item.textContent=label;
  else item.classList.toggle('off',silence)
 }
 root.querySelectorAll('[data-a="rpreplay"]').forEach(el=>el.textContent=speakingNow?'Zastavit':currentVoice[0]==='hello'?'Přehrát pozdrav':'Poslechnout');
 const c=Q('.rp-cover');
 if(c&&page==='issue'&&canDiscuss(detail)&&!hasStory(detail)){
  c.setAttribute('aria-label','Probrat změnu s bazénářem');Q('.rp-speech strong').textContent='Zeptat se';root.classList.toggle('speaking',speakingNow);return
 }
 if(c){c.setAttribute('aria-label',speakingNow?'Zastavit hlas':'Poslechnout si bazénáře');Q('.rp-speech strong').textContent=speakingNow?'Mluvím':'Poslechnout'}
 root.classList.toggle('speaking',speakingNow);
}

const helpOffsets=Object.freeze({
 'ph-nochange':3.28,'can-ph':0,'can-chlor':0,'test-help':0,
 'ask-ph':0,'ask-orp':0,'manual-ph':0,'manual-orp':0
});
function canPonder(id){return !blocked() && Object.prototype.hasOwnProperty.call(helpOffsets,id)}
function helpPose(stage,progress){
 const part=name=>stage.querySelector('.rp-'+name),unit=n=>Math.min(1,Math.max(0,n));
 const t=unit(progress),ease=u=>u*u*(3-2*u),rise=(a,b)=>ease(unit((t-a)/(b-a)));
 const lift=rise(.05,.31)-rise(.66,.93),flex=rise(.11,.34)-rise(.63,.87),lean=rise(.14,.37)-rise(.70,.96);
 const tick=Math.sin((t-.36)*31)*(rise(.34,.40)-rise(.57,.63));
 part('figure').style.transform='rotate('+(-1.3*lean+.55*Math.sin(2*Math.PI*t))+'deg)';
 part('head').style.transform='rotate('+(-12*lean+1.15*tick)+'deg)';
 part('rear').style.transform='translateY('+(-17*lift)+'px) rotate('+(44*lift)+'deg)';
 part('hand').style.transform='rotate('+(40*flex+3.4*tick)+'deg)';
}

function stopTalking(){
 if('speechSynthesis' in window)window.speechSynthesis.cancel();
 root.querySelectorAll(".rp-puzzled").forEach(stage=>stage.classList.remove("rp-puzzled"));
 task++;clearTimeout(repeatTimer);cancelAnimationFrame(frameId);
 player.onended=player.onerror=player.onplaying=null;
 player.pause();clip=null;isPlaying='';speakingNow=false;
 for(const part of root.querySelectorAll('.rp-mouth,.rp-figure,.rp-rear,.rp-head,.rp-hand,.rp-eq i')){part.style.transform='';part.style.opacity=''}
 root.querySelectorAll('[data-line]').forEach(el=>el.classList.remove('pronouncing'));
 switchVoice();
}
function perform(duration=2350,session=task,kind='hello'){
 cancelAnimationFrame(frameId);
 const body=Q('.rp-figure'),head=Q('.rp-head'),arm=Q('.rp-rear'),hand=Q('.rp-hand'),mouth=Q('.rp-mouth');
 if(!body)return;
 const stage=body.closest('.rp-stage');
 const ask=canPonder(clip?isPlaying:currentVoice[0]);
 const offset=ask&&clip?helpOffsets[isPlaying]:0;
 stage.classList.toggle('rp-puzzled',ask);
 if(still){if(ask)helpPose(stage,.48);return}
 const dots=mouth.querySelectorAll('i'),bars=root.querySelectorAll('.rp-eq i');
 const calm=!!pending().length||kind==='calm';
 const startMotion=performance.now();
 function tick(t){
  if(session!==task||!body.isConnected)return;
  const ms=t-startMotion,m=ms/1000;
  if(ms>duration){body.style.transform=head.style.transform=arm.style.transform=hand.style.transform='';mouth.style.opacity=0;bars.forEach(el=>el.style.transform='');return}
  const edge=Math.min(1,ms/160,(duration-ms)/220),sin=Math.sin;
  const parabola=(time,period)=>time>0&&time<period?4*time*(period-time)/(period*period):0;
  if(ask){
   // Anchor the hand to the spoken request. Never wave, bounce or loop during a question.
   helpPose(stage,clip?(clip.currentTime-offset)/3.6:ms/duration);
  }else{
  const hop=calm?0:kind==='hello'?44*parabola(m-.08,.53)+19*parabola(m-.66,.39):15*parabola(m-.05,.37);
  const wave=calm?0:sin(12*m)*Math.min(1,Math.max(0,2-m))*edge;
  body.style.transform='translate3d(0,'+(-hop+edge*2*sin(4*m))+'px,0) rotateZ('+(calm?0:1.75*sin(m*3.4)*edge)+'deg)';
  head.style.transform='rotateZ('+(edge*(calm?2:5)*sin(m*4))+ 'deg) translateX('+(edge*3*sin(m*2.35))+'px)';
  arm.style.transform='rotateZ('+(edge*(calm?-3:10+9*sin(m*4))+wave*12)+'deg)';
  hand.style.transform='rotateZ('+(wave*28+edge*3*sin(m*4))+'deg)';
  }
  const amp=clip?(peaks[isPlaying]||[])[Math.floor(clip.currentTime*30)]/100||0:Math.min(1,Math.abs(sin(m*14.5)*.8+sin(m*22)*.28));
  if(kind!=='wave'&&kind!=='silent-request'){
    mouth.style.opacity=String(Math.max(0,edge));
    dots.forEach((v,i)=>{const a=i/13*Math.PI*2;v.style.transform='translate('+(Math.cos(a)*(18-amp*4))+'px,'+(Math.sin(a)*(1+amp*7)-Math.pow(Math.cos(a),2)*5+3)+'px)'});
    bars.forEach((b,i)=>b.style.transform='scaleY('+(.22+amp*(1+.35*sin(i+m*14)))+')');
  }
  frameId=requestAnimationFrame(tick);
 }
 frameId=requestAnimationFrame(tick);
}

function narrate(ids=currentVoice){
 stopTalking();
 if(!ids.length||silence)return;
 const token=task;
 const feedback=Q('.rp-feedback');if(feedback)feedback.textContent='';
 function fail(){
  if(token!==task)return;
  stopTalking();
  const t='Zvuk se nespustil. Zkuste přehrát zprávu znovu.';
  if(feedback)feedback.textContent=t;else message(t);
 }
 function playAt(i){
  if(token!==task)return;
  const id=ids[i];
  if(!id){stopTalking();return}
  clip=player;isPlaying=id;speakingNow=true;switchVoice();
  player.onended=()=>{if(token===task)playAt(i+1)};
  player.onerror=fail;
  player.onplaying=()=>{
   if(token!==task||isPlaying!==id)return;
   root.querySelectorAll('[data-line]').forEach(el=>el.classList.toggle('pronouncing',el.dataset.line===id));
   perform(Math.max(player.duration||0, (peaks[id]?.length||0)/30,2)*1000+120,token,id==='hello'?'hello':blocked()?'calm':'explain');
  };
  player.src=tracks[id];
  try{const p=player.play();if(p)p.catch(()=>{if(id===isPlaying)fail()})}catch(_){fail()}
 }
 playAt(0)
}
function handleVoice(a){
 if(a==='voice'||a==='rpmute'){
  setVoiceMute(!silence);
  stopTalking();
  if(!silence){if(currentVoice.length)narrate();else go('advisor')}
 }else if(speakingNow)stopTalking();
 else {setVoiceMute(false);if(Q(".rp-cover"))screenPane.scrollTop=0;narrate()}
}
function voiceAfterRender(){
 const el=Q('[data-message]');
 currentVoice=(el?el.dataset.message.split(' '):[]).filter(id=>id&&lines[id]&&tracks[id]);
 switchVoice();
 if(!el)return;
 if(userStarted&&root.dataset.view==='desk'&&['result','issue','brief','advisor'].includes(page)&&host.getBoundingClientRect().top<-48)host.scrollIntoView({block:'start'});
 if(userStarted&&!silence&&!viewRestore&&!el.hasAttribute('data-manual'))narrate();
 else if(canPonder(currentVoice[0]))perform(3600,task,'silent-request');
 else if(!still&&!blocked())perform(2150,task,'wave');
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTalking()});
window.addEventListener('pagehide',stopTalking);
root.addEventListener('click',()=>{userStarted=true},true);
function labelFor(k){
 if(s.events.flood)return 'flood';
 if(s.events.flow)return 'flow';
 return k
}
function lineFor(k){
 const e=s.events[k],state=e?.stage;
 if(!e)return 'clear';
 if(k==='flood')return state==='new'?'flood':'flood-dry';
 if(k==='flow')return state==='service'?'flow-service':'flow';
 if(k==='can')return e.n?'can-chlor':'can-ph';
 if(k==='frost')return 'frost';
 if(k==='salt')return Math.abs((s.salttarget-s.v[3])*s.size-12.6)<.00001?'salt-default':'salt';
 if(e.story)return e.story.step;
 if(e.consult)return 'test-service';
 if(state==='service')return e.full?'ph-full':'service';
 if(s.mode==='winter')return 'winter-alert';
 if(k==='orp'&&s.events.ph)return 'wait-ph';
 if(state==='recheck')return 'interrupted';
 if(!isAuto(k))return k==='ph'?'manual-ph':'manual-orp';
 if((empty(k)&&state!=='run')||state==='bottle')return k==='ph'?'can-ph':'can-chlor';
 if(state==='failed')return 'ph-nochange';
 if(state==='run'&&s.job?.type===k)return s.job.off<=s.m?'mix':k==='ph'?'ph-run':s.source==='salt'?'orp-salt':'orp-chlor';
 if(s.job)return 'waiting';
 return state==='check'&&k==='ph'?'ph-check':k
}
function endLine(){
 if(s.title==='Sůl nechybí')return s.v[3]>s.salttarget?'salt-high':'salt-enough';
 if(s.title==='Vítejte zpátky')return 'return';
 if(s.title==='Připravuji váš návrat')return 'prep';
 if(s.last==='mode')return s.mode==='priority'?'clear':s.mode;
 if(s.last==='ok')return s.doneKey||'manual-ok';
 return 'clear'
}
function rememberDone(k,title){
 if(k==='flow')return s.events.ph?.stage==='recheck'||s.events.orp?.stage==='recheck'?(s.mode==='winter'?'flow-wait':'flow-recheck'):pending().length>1?'flow-fixed':'flow-ok';
 if(k==='flood')return s.events.flow?'flood-flow':'flood-ok';
 if(k==='salt')return title==='Sůl nechybí'?(s.v[3]>s.salttarget?'salt-high':'salt-enough'):'salt-ok';
 if(k==='can')return 'can-ok';
 if(k==='frost')return 'frost-ok';
 if(title==='Kontrola dokončena')return 'manual-ok';
 return s.events[k]?.stage==='recheck'?'interrupt-fixed':k==='ph'?(pending().length>1?'ph-fixed':'ph-ok'):(pending().length>1?'orp-fixed':'orp-ok')
}
function classify(id){
 if(id.startsWith('info-'))return ['Další hlášení','attention'];
 if(canPonder(id))return ['Potřebuji vaši pomoc','attention'];
 if(id==='test-service')return ['Potřebuji servis','urgent'];
 if(id==='test-done')return ['Vyřešeno','done'];
 if(['test-diff','test-again'].includes(id))return ['Kontrola bazénářem','attention'];
 if(/^(ping|ask|hint|test)-/.test(id))return ['Váš bazénář','auto'];
 if(['flow-service','service','ph-full','flood','flood-dry','flood-flow'].includes(id))return ['Potřebuji servis','urgent'];
 if(['flow','interrupted','wait-ph','winter-alert'].includes(id))return ['Ochrana zařízení','attention'];
 if(['can-chlor','can-ph','ph-nochange','manual-ph','manual-orp','salt','salt-default','salt-high','frost','fill'].includes(id))return ['Potřebuji vaši pomoc','attention'];
 if(['ph','ph-run','ph-check','mix','orp','orp-salt','orp-chlor','waiting','flow-recheck'].includes(id))return ['Řeším sám','auto'];
 if(id.endsWith('-ok')||id==='salt-enough')return ['Vyřešeno','done'];
 return ['Váš bazénář','auto']
}
function stageMarkup(){
 return `<button class="rp-cover cursor-interaction" type="button" aria-label="Přehrát pozdrav" data-a="rpplay">
   <span class="rp-sun"></span>
   <span aria-hidden="true" class="rp-stage"><span class="rp-figure">
     <span class="rp-joint"></span><span class="rp-rear"><span class="rp-wrist"></span><span class="rp-photo rp-arm"></span><span class="rp-photo rp-hand"></span></span>
     <span class="rp-collar"></span>
     <span class="rp-photo rp-torso"></span>
     <span class="rp-photo rp-head"><span class="rp-mouth">${'<i></i>'.repeat(13)}</span></span>
   </span></span>
   <span class="rp-dot">UCS POOL</span>
   <span class="rp-speech"><span class="rp-eq" aria-hidden="true">${'<i></i>'.repeat(5)}</span><strong>Poslechnout</strong></span>
 </button>`
}
function speechBox(ids,{full=true,manual=false,foot='',caption=''}={}){
 const last=ids[ids.length-1],kind=classify(last),tag=caption||kind[0];
 return `<div class="rp-reader ${kind[1]} ${full?'':'rp-small'}" data-message="${ids.join(' ')}" ${manual?'data-manual':''}>
 ${full?stageMarkup():''}
 <div class="rp-copy"><div class="rplabel">${!full?picture():''}<small>${tag}</small></div>
 ${ids.map(t=>'<p data-line="'+t+'">'+esc(lines[t])+'</p>').join('')}
 ${foot?'<div class="rp-fact">'+foot+'</div>':''}</div>
 <div class="rp-voice">${btn('rpreplay','Poslechnout')}${btn('rpmute','Vypnout hlas','secondary')}</div>
 <div class="rp-feedback" role="status"></div>
 </div>`;
}
function lineFact(k){
 const e=s.events[k];
 if(!e)return '';
 if(e.consult)return 'V demu se žádný požadavek servisu neodesílá.';
 if(k==='salt')return fmt(s.size,2)+' m³ · '+fmt(s.v[3],2)+' g/l · cíl '+fmt(s.salttarget,2)+' g/l';
 if(k==='frost')return 'Noční předpověď · −2 °C';
 if(['ph','orp'].includes(k)){
 const value=k==='ph'?'pH '+fmt(s.v[0],2)+' · cíl '+fmt(s.phGoal-.1,2)+' až '+fmt(s.phGoal+.1,2):'ORP '+fmt(s.v[1],0)+' mV · cíl '+fmt(s.orpGoal,0)+' mV';
 if(e.stage==='run'&&s.job?.type===k)return value+' · další měření v '+clock(s.job.end);
 if(e.stage==='recheck'&&reviewKey()===k)return value+' · do měření '+e.left+' min';
 return value
 }
 return ''
}
// Reading another message must never acknowledge an alarm or bypass labelFor().
function briefingNav(k){
 const list=pending(),i=list.indexOf(k),next=list[i+1];
 if(i<0||list.length<2)return '';
 return '<div class="brief-nav"><strong>Hlášení '+(i+1)+' z '+list.length+'</strong>'+
 (next?btn('brief:'+next,'Dále · '+caseName(next)):btn('nav:alerts','Dokončit přehled'))+
 (i?btn('brief:'+list[i-1],'Předchozí hlášení','secondary'):'')+'</div>';
}
function briefing(k){
 const e=s.events[k],hold=labelFor(k)!==k;
 let id=lineFor(k),fact=lineFact(k);
 if(k==='ph'||k==='orp'){
  if(hold||['wait-ph','waiting','can-ph','can-chlor','winter-alert'].includes(id))id='info-'+k;
 }
 if(hold&&k==='can')id='info-'+(e.n?'can-chlor':'can-ph');
 if(hold&&k==='frost')id='info-frost';
 if(k==='salt'){
  const kg=Math.max(0,(s.salttarget-s.v[3])*s.size);
  fact+=' · rozdíl '+fmt(kg,2)+' kg';
  if(hold)id='salt';
 }
 const note=hold?(s.events.flood?'Ochrana jímky zůstává aktivní. Do jímky nevstupujte. Kontrolu přenechte servisu.':'Chybí průtok. Nic nezapínejte. Úprava vody zůstává pozastavená.'):'';
 const controls=briefingNav(k)+(note?'<p role="status">'+note+'</p>':btn('issue:'+k,'Řešit toto hlášení','secondary'))+
 (hold?btn('issue:'+labelFor(k),'Řešit přednostní hlášení','secondary'):'');
 return dialog(caseName(k),[id],controls,fact)
}
function nextEvents(skip){
 return pending().filter(k=>k!==skip).map(k=>option((k===labelFor(k)?'issue:':'brief:')+k,'bell',caseName(k),k===labelFor(k)?needs(k).title:'Vyslechnout hlášení · ochrana zůstává aktivní')).join('');
}
function dialog(title,ids,side,foot='',extra=''){
 const kind=classify(ids[ids.length-1])[1];
 return `<h2 class="rp-title">${title}</h2><div class="rp-panel rp-dialog ${kind}"><div class="rp-dash-left">${speechBox(ids,{foot})}</div><div class="rp-dash-right rp-choice">${side}${extra}</div></div>`
}
function issueHTML(k){
 k=labelFor(k);
 const v=needs(k);if(!v)return resultPage();
 if(hasStory(k))return storyHTML(k);
 const id=lineFor(k),others=nextEvents(k);
 const acts=v.acts.map(([a,t],j)=>btn(a,t,j?'secondary':'main')).join('');
 const right=(canDiscuss(k)?btn('talk:'+k,I('bell',17)+' '+openedLabel(k),'notice-cta'):'')+'<h3>Co bude dál?</h3>'+acts+
  (others?'<div class="subt">Další hlášení</div>'+others:'')+
  btn('nav:advisor','Zeptejte se svého bazénáře','secondary ask-me')+btn('nav:cases','Zkusit další situaci','textbtn');
 return dialog(v.title,[id],briefingNav(k)+right,lineFact(k))
}
function resultPage(){
 const rest=pending(),next=rest[0],finished=endLine();
 const ids=[finished];
 if(next&&!(finished==='flow-recheck'&&lineFor(next)==='interrupted')&&!(finished==='flood-flow'&&next==='flow'))ids.push(lineFor(next));
 let right='<h3>'+(next?'Ještě zbývá vyřešit':'Co dál?')+'</h3>';
 if(next)right+=briefingNav(next)+nextEvents('');
 else right+='<div class="rp-finish"><strong>Nemusíte nic dělat.</strong><p>Bazén zůstává v režimu '+mode()[0]+'.</p></div>';
 right+=btn('nav:cases','Vyzkoušet jinou situaci')+btn('nav:home','Podívat se na bazén','secondary')+btn('nav:log','Prohlédnout historii','textbtn');
 const fact=/\d/.test(s.word)?esc(s.word.replace(' Další zásah není potřeba.','')):'';
 return dialog(s.title,ids,right,fact)
}
function makeAvatar(){
 const k=pending()[0];
 return `<h2 class="rp-title">Zeptat se svého bazénáře</h2><div class="rp-panel"><div class="rp-dash-left">${chatAnswer?robot('Odpověď bazénáře',chatAnswer)+btn('speakanswer','Přečíst odpověď nahlas','secondary'):robot('Jak vám mohu pomoci?','Zeptejte se na svůj bazén. Můžete napsat nebo nadiktovat dotaz.')}</div>
 <div class="rp-dash-right rp-questions">
 ${k?btn('issue:'+k,'Pokračovat v řešení') : ''}
 <h3>Nejčastější dotazy</h3>
 ${btn('modelask:status','Je všechno v pořádku?','secondary')}
 ${btn('modelask:swim','Můžu se koupat?','secondary')}
 ${btn('modelask:hour','Co se změnilo za poslední hodinu?','secondary')}
 ${btn('modelask:stock','Kolik chemie zbývá v kanystrech?','secondary')}
 ${wrap('<label class="fld">Váš dotaz<input id="modelQuery" type="text" maxlength="160" placeholder="Např. Jaká je teplota vody?"></label><div class="quick">'+btn('dictate',I('mic',18)+' Mluvit','secondary')+btn('modelquestion','Odeslat dotaz','main')+'</div><p id="voiceInfo" class="hint muted" role="status">Diktování vyžaduje podporovaný prohlížeč a povolení mikrofonu.</p>'+btn('nav:photo','Vyfotit nebo nahrát vodu','secondary')+btn('nav:analysis','Nahrát rozbor vody','secondary')+'<p class="hint muted">Demo odpovídá na modelové otázky, nikoli libovolné odborné dotazy. Plný online bazénář zde zatím není připojen. Fotografie se vyhodnocuje lokálně podle barev.</p>')}
 ${voiceCommand?wrap('<strong>Potvrdit modelový povel?</strong><p>'+esc(voiceCommand.label)+'</p><div class="quick">'+btn('confirmVoice','Potvrdit v demu')+btn('cancelVoice','Zrušit','secondary')+'</div>'):''}
 ${btn('nav:home','Zpět na přehled','textbtn')}</div></div>`
}
let chatAnswer='',voiceCommand=null,recognition=null,photoFile=null,photoResult=null,photoFocus={x:.5,y:.68},photoSize=.24,photoToken=0,reportImage=null,reportResult=null;
icons.mic='M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6';
function chat(topic){
 const k=pending()[0];
 if(topic==='swim')return blocked()?'Je aktivní ochrana zařízení. Podívejte se na hlášení a nechte závadu vyřešit.':pending().length?'V modelu je aktivní upozornění. Nejdřív si přečtěte jeho podrobnosti.':'Modelové pH je '+fmt(s.v[0],2)+' a ORP '+fmt(s.v[1],0)+' mV. Ke skutečnému rozhodnutí o koupání ověřte také dezinfekci a čistotu vody.';
 if(topic==='hour'){const h=s.log.filter(e=>e.m>=s.m-60);return h.length?h.slice(0,4).map(e=>esc(clock(e.m)+' · '+e.text)).join('<br>'):'Za poslední modelovou hodinu nemám žádnou zaznamenanou událost.'}
 if(topic==='stock')return 'pH minus: '+(s.pump?s.fill[0]+' %':'nepřipojeno')+'. Kapalný chlor: '+(s.source==='chlor'?s.fill[1]+' %':'nepřipojeno')+'.';
 if(topic==='water')return 'Teplota vody '+fmt(s.v[2])+' °C, pH '+fmt(s.v[0],2)+', ORP '+fmt(s.v[1],0)+' mV.';
 if(topic==='photo')return 'Fotografii vyhodnotím ve funkci Vyfotit nebo nahrát vodu. Z jejího vzhledu nelze určit chemické hodnoty.';
 if(topic==='report')return 'Rozbor vody přiložte a přepište naměřené údaje. Porovnám je s modelovými měřeními.';
 if(topic==='energy')return 'Modelová spotřeba je '+fmt(s.energy,2)+' kWh. Podrobnosti jsou v přehledu spotřeby.';
 if(topic==='salt')return 'Modelová salinita je '+fmt(s.v[3],2)+' g/l. Pro výpočet použijte kalkulačku soli.';
 if(topic==='mode')return 'Je nastaven režim '+mode()[0]+'. '+(blocked()?'Ochrana má přednost.':s.weekEnabled?'Filtrace má vlastní týdenní plán.':mode()[3]);
 if(topic==='status')return esc(homeStatus().text)+(k?' Otevřete upozornění pro další postup.':' Podrobnosti najdete v přehledu.');
 return 'V ukázce umím odpovědět na stav, měření, režim, koupání, zásobu chemie a poslední změny. Pro fotografii a rozbor použijte příslušná tlačítka. Volné odborné dotazy mimo tyto modelové funkce vyřizuje plný bazénář v programu.';
}
function classifyQuestion(q){q=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');return /fotk|fotogr|zakal|zelena voda|barva vody/.test(q)?'photo':/rozbor|laborator|test vody/.test(q)?'report':/spotreb|energ|kwh/.test(q)?'energy':/sul|slanost/.test(q)?'salt':/koup|plav/.test(q)?'swim':/hodin|zmen|histor/.test(q)?'hour':/kanyst|chemie|zasob|zbyva/.test(q)?'stock':/teplot|orp|salinit|mereni|ph/.test(q)?'water':/rezim|filtrac|casovac/.test(q)?'mode':/stav|poradku|zavad|problem/.test(q)?'status':'other'}
function speakText(html){if(!html||!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){message('Přečtení odpovědi není v tomto prohlížeči dostupné.');return}stopTalking();const span=document.createElement('span');span.innerHTML=html.replace(/<br\s*\/?\s*>/g,'. ');const u=new SpeechSynthesisUtterance(span.textContent);u.lang='cs-CZ';u.rate=.96;const voices=speechSynthesis.getVoices(),voice=voices.find(v=>v.lang.toLowerCase()==='cs-cz');if(voice)u.voice=voice;u.onerror=()=>message('Hlasová odpověď není dostupná. Text zůstává na obrazovce.');speechSynthesis.speak(u)}
function startDictation(){const Rec=window.SpeechRecognition||window.webkitSpeechRecognition,info=Q('#voiceInfo');if(!Rec){info.textContent='Tento prohlížeč neumí diktování. Použijte mikrofon klávesnice nebo napište dotaz.';return}if(recognition){recognition.stop();return}stopTalking();const rec=new Rec();recognition=rec;rec.lang='cs-CZ';rec.interimResults=true;rec.maxAlternatives=1;rec.continuous=false;
 rec.onstart=()=>{if(Q('#voiceInfo'))Q('#voiceInfo').textContent='Poslouchám… Řekněte svůj dotaz.';Q('[data-a="dictate"]')?.setAttribute('aria-pressed','true')};
 rec.onresult=e=>{const input=Q('#modelQuery');if(input){input.value=Array.from(e.results).map(r=>r[0].transcript).join(' ');if(e.results[e.results.length-1].isFinal){Q('#voiceInfo').textContent='Zkontrolujte přepis a odešlete dotaz.'}}};
 rec.onerror=e=>{if(Q('#voiceInfo'))Q('#voiceInfo').textContent=e.error==='not-allowed'?'Mikrofon nebyl povolen. Povolte jej v prohlížeči, nebo dotaz napište.':'Přepis nebyl dostupný. Zkuste to znovu nebo napište dotaz.'};
 rec.onend=()=>{if(recognition===rec)recognition=null;Q('[data-a="dictate"]')?.setAttribute('aria-pressed','false')};
 try{rec.start()}catch(e){recognition=null;info.textContent='Mikrofon nelze spustit. Zadejte dotaz ručně.'}}
function commandFor(q){const z=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const off=/vypni|vypnout|zhasni/.test(z),on=/zapni|zapnout|rozsvit/.test(z);if((on||off)&&/svetl/.test(z)){const i=s.aux.indexOf('light');if(i>=0)return {kind:'light',i,on:!off,label:(off?'Vypnout':'Zapnout')+' světlo'}}if(/nastav|prepni|prejdi|zmen rezim/.test(z)){const k=/automat/.test(z)?'auto':/vikend/.test(z)?'weekend':/energet/.test(z)?'eco':/zim/.test(z)?'winter':/priorit/.test(z)?'priority':null;if(k)return {kind:'mode',mode:k,label:'Přepnout na '+modes[k][0]}}return null}
function goalPage(k){const isPh=k==='ph';return pageHeading(isPh?'Požadované pH':'Požadovaný ORP',k)+wrap(pair('Měření',isPh?fmt(s.v[0],2):fmt(s.v[1],0)+' mV')+field('newGoal',isPh?'Cíl pH (model)':'Cíl ORP (mV, model)',isPh?s.phGoal:s.orpGoal,isPh?7.2:650,isPh?7.4:750,isPh?.05:5)+'<p class="hint muted">Změna cíle upraví pouze modelové hodnoty a pásmo. Skutečné cíle závisejí na výbavě a nastavení bazénu.</p>')+btn('savegoal:'+k,'Uložit požadavek')}
function manualPage(){return pageHeading('Ruční ovládání R1–R8','sliders')+(blocked()?robot('Ochrana je aktivní','Výstupy nelze zapnout.','warn'):robot(s.manualMode?'Automatika pozastavena':'Automatika běží',s.manualMode?'V této simulaci můžete měnit připojené výstupy. Ochranné podmínky mají přednost.':'Přepnutím do ručního režimu pozastavíte modelovou automatiku. Všechny výstupy začnou vypnuté.'))+
 (s.manualMode?wrap(labels().map((n,i)=>'<div class="pair"><span>R'+(i+1)+' · '+n+'</span>'+btn('manualtoggle:'+i,outputs()[i]?'Vypnout':'Zapnout','softbtn',n==='Nezapojeno'||blocked()?'disabled':'')+'</div>').join(''))+btn('endmanual','Ukončit ruční ovládání a obnovit automatiku'):btn('startmanual','Přepnout do ručního režimu','main',blocked()?'disabled':''))}
function washPage(){return pageHeading('Proplach filtru','wave')+robot(s.wash?'Automatika pozastavena':'Modelový proplach','Ukázka ovládání R1. Jde o demonstraci na obrazovce, nikoliv návod k přestavování skutečných ventilů. Při závadě je ovládání blokované.')+(s.wash?wrap(pair('R1 · Filtrace',outputs()[0]?'Zapnuto':'Vypnuto')+btn('washtoggle',s.manualOut[0]?'Vypnout R1':'Zapnout R1','secondary',blocked()?'disabled':''))+btn('endmanual','Ukončit proplach a obnovit automatiku'):btn('startwash','Spustit modelový proplach','main',blocked()?'disabled':''))}
function probePage(){return pageHeading('Ověření sondy','ph')+robot('Porovnejte dvě měření','V tomto demu můžete srovnat nezávislý výsledek s hodnotou sondy. Bez skutečného vzorku nelze potvrdit kalibraci.')+wrap(pair('pH sondy',fmt(s.v[0],2))+field('probePh','pH nezávislého testu',+s.v[0].toFixed(2),0,14,.01)+pair('ORP sondy',fmt(s.v[1],0)+' mV')+field('probeOrp','ORP referenčního měření (mV)',Math.round(s.v[1]),0,1200,1)+btn('probecheck','Porovnat měření')+'<div id="probeResult" role="status"></div>')+btn('nav:service','Servisní informace','secondary')}
function equipmentPage(){return pageHeading('Vybavení a příkony','sliders')+wrap(labels().map((n,i)=>field('power'+i,'R'+(i+1)+' · '+n+' (W)',s.powers[i],0,30000,1)).join('')+'<p class="hint muted">Modelové příkony a výstupy; nejedná se o skutečné štítkové údaje.</p>')+btn('savePowers','Uložit příkony')+btn('nav:profile','Upravit vybavení v pasu')+btn('nav:energy','Přehled spotřeby','secondary')}
function photoPage(){return pageHeading('Fotografie vody','pool')+wrap('<label class="fld">Vyfotit nebo vybrat fotografii<input id="waterPhoto" type="file" accept="image/*" capture="environment"></label>'+btn('samplephoto','Vyzkoušet na ukázkové fotografii','secondary')+'<p class="hint muted">Snímek zůstává v prohlížeči. Jde o místní analýzu barev, nikoli plnou online fotodiagnostiku. Vyberte výřez pouze s hladinou.</p><div id="photoPlace"></div><div id="photoReport" role="status"></div>')+btn('nav:analysis','Zadat naměřené hodnoty','secondary')+btn('nav:advisor','Zpět k bazénáři','textbtn')}
function showPhoto(){const place=Q('#photoPlace');if(!place||!photoFile)return;place.innerHTML='<div style="position:relative;margin:10px 0;overflow:hidden;border-radius:12px"><img id="photoPreview" alt="Vybraná fotografie vody" src="'+photoFile+'" style="display:block;width:100%;height:auto;object-fit:contain;background:#e6f4f3;cursor:crosshair"><div id="photoMark" style="position:absolute;width:'+(photoSize*100)+'%;height:'+(photoSize*100)+'%;border:2px solid white;box-shadow:0 0 0 1px #007b79;pointer-events:none;transform:translate(-50%,-50%);border-radius:8px"></div></div><p class="hint">Klepněte na vodu na snímku, chcete-li změnit výřez.</p>'+menu('photoSize','Velikost výřezu',{'0.06':'Malý · 6 %','0.12':'Menší · 12 %','0.24':'Střední · 24 %','0.5':'Velký · 50 %'},photoSize)+btn('analysephoto','Vyhodnotit fotografii');const img=Q('#photoPreview'),mark=Q('#photoMark');const pos=()=>{mark.style.left=photoFocus.x*100+'%';mark.style.top=photoFocus.y*100+'%'};pos();img.addEventListener('click',e=>{const r=img.getBoundingClientRect();photoFocus={x:clamp((e.clientX-r.left)/r.width,photoSize/2,1-photoSize/2),y:clamp((e.clientY-r.top)/r.height,photoSize/2,1-photoSize/2)};pos();photoResult=null;Q('#photoReport').innerHTML=''});if(photoResult)showPhotoResult()}
async function readPhoto(file,kind){if(!file)return;if(!file.type.startsWith('image/')||file.size>18*1024*1024){message('Vyberte obrázek do 18 MB.');return}const id=++photoToken;try{const u=URL.createObjectURL(file),img=new Image();img.src=u;await img.decode();URL.revokeObjectURL(u);const scale=Math.min(1,1400/Math.max(img.naturalWidth,img.naturalHeight)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);const data=canvas.toDataURL('image/jpeg',.83);if(id!==photoToken)return;if(kind==='report'){reportImage=data;drawReportImage()}else{photoFile=data;photoFocus={x:.5,y:.5};photoSize=.24;photoResult=null;showPhoto()}}catch(e){message('Fotografii se nepodařilo otevřít. Zkuste JPG nebo PNG.')}}
function analyzePixels(pixels){let green=0,blue=0,brown=0,neutral=0,dark=0,bright=0,n=0,lum=0;let rsum=0,gsum=0,bsum=0;for(let i=0;i<pixels.length;i+=4){if(pixels[i+3]<128)continue;const r=pixels[i],g=pixels[i+1],b=pixels[i+2],hi=Math.max(r,g,b),lo=Math.min(r,g,b),l=(r+g+b)/3;n++;lum+=l;rsum+=r;gsum+=g;bsum+=b;if(l<35)dark++;if(l>235)bright++;if(hi-lo<24)neutral++;else if(g>r*1.08&&g>b*1.10)green++;else if(b>r*1.12&&b>=g*.90||g>r*1.12&&b>r*1.12)blue++;else if(r>b*1.15&&g>b*1.05)brown++}if(!n)throw Error('empty');const percent=v=>Math.round(v/n*100);const invalid=(dark+bright)/n>.50||lum/n<45;const label=invalid?'Nevhodné osvětlení':green/n>.40?'Převažuje zelený odstín':brown/n>.40?'Převažuje hnědý nebo žlutý odstín':blue/n>.40?'Převažuje modrý nebo tyrkysový odstín':neutral/n>.50?'Převažuje neutrální odstín':'Smíšené odstíny';return {label,invalid,green:percent(green),blue:percent(blue),brown:percent(brown),exposure:percent(dark+bright),swatch:[rsum,gsum,bsum].map(v=>Math.round(v/n))}}
async function analysePhoto(){if(!photoFile)return;const img=new Image();img.src=photoFile;try{await img.decode();const w=img.naturalWidth,h=img.naturalHeight,cv=document.createElement('canvas');cv.width=96;cv.height=96;const ctx=cv.getContext('2d',{willReadFrequently:true});const x=clamp(photoFocus.x*w-w*photoSize/2,0,w*(1-photoSize)),y=clamp(photoFocus.y*h-h*photoSize/2,0,h*(1-photoSize));ctx.drawImage(img,x,y,w*photoSize,h*photoSize,0,0,96,96);photoResult=analyzePixels(ctx.getImageData(0,0,96,96).data);showPhotoResult();log('Fotografie vody · '+photoResult.label+' (vizuální model)');sample();save()}catch(e){message('Snímek nelze zpracovat. Vyberte jinou fotografii.')}}
function showPhotoResult(){const v=photoResult,el=Q('#photoReport');if(!v||!el)return;const hint=v.invalid?'Zkuste snímek za rozptýleného denního světla.':v.green>40||v.brown>40?'Zbarvení může mít více příčin, například okolí, odraz, řasy nebo minerály. Ověřte vodu a nezávislé měření.':'Samotný odstín neprokazuje čistotu, zákal ani bezpečnost vody.';el.innerHTML='<div class="guide soft" role="status"><h3>'+v.label+'</h3><div style="height:16px;border-radius:8px;background:rgb('+v.swatch.join(',')+');border:1px solid #beced0"></div>'+pair('Modré/tyrkysové pixely',v.blue+' %')+pair('Zelené pixely',v.green+' %')+pair('Hnědé/žluté pixely',v.brown+' %')+'<p>'+hint+'</p><p><strong>pH, ORP, chlor a mikrobiologii nelze ze snímku změřit.</strong> Výsledek vychází z barvy zvoleného výřezu fotografie, ne z externího modelu.</p>'+btn('speakphoto','Přečíst výsledek','secondary')+'</div>'}
function analysisPage(){return pageHeading('Rozbor vody','ph')+wrap('<label class="fld">Přiložit fotografii rozboru<input id="reportPhoto" type="file" accept="image/*" capture="environment"></label><div id="reportImage"></div><p class="hint muted">Fotografii zobrazím pro kontrolu. Naměřené hodnoty přepište z testu nebo protokolu.</p>'+field('reportPh','pH z rozboru',+s.v[0].toFixed(2),0,14,.01)+field('reportOrp','ORP z rozboru (mV)',Math.round(s.v[1]),0,1200,1)+field('reportChlor','Volný chlor z testu (mg/l)',0,0,20,.1)+btn('checkreport','Porovnat a uložit rozbor')+'<div id="reportResult" role="status"></div>')+btn('nav:advisor','Zpět k bazénáři','secondary')}
function drawReportImage(){const el=Q('#reportImage');if(el&&reportImage)el.innerHTML='<img src="'+reportImage+'" alt="Přiložená fotografie rozboru" style="width:100%;max-height:235px;object-fit:contain;border-radius:10px">';const r=Q('#reportResult');if(r&&reportResult)r.innerHTML=reportResult}
function reportCheck(){const ph=num('reportPh'),orp=num('reportOrp'),cl=num('reportChlor');if([ph,orp,cl].includes(null))return;const diff=Math.abs(ph-s.v[0]),od=Math.abs(orp-s.v[1]);reportResult=robot('Rozbor zaznamenán','Naměřené pH '+fmt(ph,2)+', ORP '+fmt(orp,0)+' mV, volný chlor '+fmt(cl,1)+' mg/l. '+(diff>.2||od>50?'Výsledek se od modelové sondy odlišuje. Ověřte měření s bazénářem.':'Hodnoty pH a ORP se v modelu významně neliší. Samostatný údaj o volném chloru nenahrazuje posouzení kvality vody.'));log('Rozbor vody uložen · pH '+fmt(ph,2)+' · ORP '+fmt(orp,0)+' mV · volný chlor '+fmt(cl,1)+' mg/l');Q('#reportResult').innerHTML=reportResult;save()}
const days=['Pondělí','Úterý','Středa','Čtvrtek','Pátek','Sobota','Neděle'];
function weeklyPage(){return pageHeading('Týdenní plán filtrace','clock')+wrap('<p class="hint muted">Mění pouze plán v tomto demu. Ochrany, potřebná úprava vody a zimní režim mají přednost.</p>'+menu('weekEnabled','Plán',{'off':'Podle režimu','on':'Vlastní týdenní plán'},s.weekEnabled?'on':'off')+s.week.map(([a,b],i)=>'<div class="subt">'+days[i]+'</div><div class="quick"><label class="fld">Od<input type="time" id="weekA'+i+'" value="'+a+'" required></label><label class="fld">Do<input type="time" id="weekB'+i+'" value="'+b+'" required></label></div>').join(''))+btn('saveweek','Uložit plán')+btn('nav:devices','Zpět na technologie','secondary')}
function presentationPage(){return pageHeading('Prezentace','star')+robot('Zrychlený modelový dohled','Zvolte interval kontroly v demu. Čas posunete tlačítky pod displejem. Žádné skutečné zařízení se nespustí.')+wrap(menu('present','Interval kontroly',{'0':'Vypnuto','2':'2 minuty','5':'5 minut','10':'10 minut'},s.presentation))+btn('savepresentation','Uložit')+btn('nav:home','Zpět na přehled','secondary')}
function servicePage(){const active=pending();return pageHeading('Servisní informace','info')+robot(active.length?'Aktivní upozornění':'Bez aktivních závad',active.length?active.map(k=>esc(needs(k).title)).join(' · '):'Přehled modelového stavu technologie.')+wrap(labels().map((n,i)=>pair('R'+(i+1)+' · '+n,outputs()[i]?'Zapnuto':'Vypnuto')).join(''))+'<h3>Posledních 6 hodin</h3>'+wrap(s.log.filter(e=>e.m>=s.m-360).slice(0,12).map(e=>pair(esc(clock(e.m)),esc(e.text))).join('')||'<p>Žádné události</p>')+btn('nav:log','Celá historie','secondary')+btn('nav:alerts','Hlášení','secondary')}
function suppliesPage(){return pageHeading('Co mít doma za prostředky','can')+wrap(pair('Kontrola vody','Testovací sada')+pair('pH',s.pump?'Náhradní přípravek pro dávkovač':'Přípravek pro ruční úpravu')+pair('Dezinfekce',s.source==='chlor'?'Náhradní kapalný chlor':s.source==='salt'?'Bazénová sůl':'Přípravek podle technologie')+'<p class="hint muted">Modelový seznam podle výbavy. Při skutečné údržbě dodržujte pokyny výrobce a výsledky měření.</p>')+btn('nav:home','Zpět na přehled','secondary')}
const trMetrics=[
 {name:'pH',unit:'',digits:2,minStep:.01,ink:'#007a7a'},
 {name:'ORP',unit:'mV',digits:0,minStep:1,ink:'#3865a3'},
 {name:'Teplota',unit:'°C',digits:1,minStep:.1,ink:'#b65c15'},
 {name:'Salinita',unit:'g/l',digits:3,minStep:.001,ink:'#6550a6'},
 {name:'Vodivost',unit:'mS/cm',digits:2,minStep:.01,ink:'#23868b'}
];
let trEnd=null,trPanel='chart',trMetric=0,trSpan=24,trPick=null,trEditor=null,trRemove=null,trLimit=6,trMark=null;
function trendView(tab='chart'){
 trPanel=['diary','log'].includes(tab)?tab:'chart';
 trEditor=null;trRemove=null;trPick=null;trMark=null;trLimit=6;
 if(trPanel==='chart'){trMetric=0;trSpan=24;trEnd=null}
}
function trClock(m){return String(Math.floor(m%1440/60)).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0')}
function trDay(m){return String(stamp(m)).replace(/\s*[·,|]?\s*\d{1,2}[:.]\d\d\s*$/,'').trim()||'Den '+(1+Math.floor(m/1440))}
function trDate(m){return esc(String(stamp(m)))}
function trButton(key,text,cls='',attrs=''){return `<button type="button" class="cursor-interaction tr-btn ${cls}" data-a="tr:${key}" ${attrs}>${text}</button>`}
function trSegment(group,items,selected,action){
 return `<div class="tr-seg tr-${action}" role="group" aria-label="${group}">${items.map(([key,label])=>trButton(action+':'+key,label,'',`aria-pressed="${key===selected}"`)).join('')}</div>`
}
function trData(){
 const end=trEnd===null?s.m:Math.min(s.m,trEnd),start=end-trSpan*60,col=trMetric+1;
 const list=s.history.filter(r=>r[0]>=start&&r[0]<=end&&Number.isFinite(r[col])).map(r=>[Number(r[0]),r[col]]).sort((a,b)=>a[0]-b[0]);
 const entries=(s.diary||[]).map((d,i)=>({d,i})).filter(x=>x.d.m>=start&&x.d.m<=end);
 const nearest=m=>list.reduce((best,p,i)=>Math.abs(p[0]-m)<Math.abs(list[best][0]-m)?i:best,0);
 const sel=trPick===null?list.length-1:nearest(trPick);
 return {start,end,list,entries,nearest,sel};
}
function trChart(){
 const meta=trMetrics[trMetric],{start,end,list,entries,sel}=trData();
 const metricMenu=trSegment('Měřená veličina',trMetrics.map((o,i)=>[i,o.name]),trMetric,'metric');
 const timeMenu=trSegment('Délka období',[[1,'1 h'],[6,'6 h'],[24,'Den'],[168,'7 dní'],[720,'Měsíc']],trSpan,'span');
 const val=v=>esc(fmt(v,meta.digits));
 let content='<p class="tr-empty">Pro toto období zatím nemám žádné měření. Vyberte delší období nebo jiný ukazatel.</p>';
 if(list.length){
  const [picked,value]=list[sel], data=list.map(p=>p[1]),min=Math.min(...data),max=Math.max(...data);
  const targetStep=Math.max(meta.minStep,(max-min)/3),mag=Math.pow(10,Math.floor(Math.log10(targetStep)));
  const step=Math.max(meta.minStep,([1,2,2.5,5,10].find(v=>v*mag>=targetStep)||10)*mag);
  const lo=Math.floor(min/step+1e-8)*step-((max-min)<step?step:0);
  const w=310,x0=meta.digits===3?55:48,x1=297,y0=20,y1=143;
  const X=m=>+(x0+(x1-x0)*(m-start)/(end-start)).toFixed(2);
  const Y=v=>+(y1-(v-lo)/(step*4)*(y1-y0)).toFixed(2);
  const line=list.map(([t,v],i)=>(i?'L':'M')+X(t)+' '+Y(v)).join(' ');
  const path=line+'L'+X(list[list.length-1][0])+' '+y1+'L'+X(list[0][0])+' '+y1+'Z';
  const ticks=Array.from({length:5},(_,i)=>{const a=lo+step*i,y=Y(a);return `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#dce8ee"/><text x="${x0-7}" y="${y+4}" text-anchor="end">${val(Math.abs(a)<1e-8?0:a)}</text>`}).join('');
  const marks=entries.map(({d,i})=>{
    const x=X(d.m),active=trMark===i;
    return `<g><line x1="${x}" y1="14" x2="${x}" y2="${y1}" stroke="#bc7904" stroke-dasharray="3 3" stroke-width="1.25"/><path d="M${x} 3l6 6-6 6-6-6z" fill="${active?'#885506':'#ffce52'}" stroke="#996700"/></g>`
  }).join('');
  const curX=X(picked),curY=Y(value),c=meta.ink;
  const graph=`<svg viewBox="0 0 ${w} 174" class="tr-svg" aria-hidden="true">
   <defs><linearGradient y1="0%" y2="100%" x1="0%" x2="0%" id="spConversationWaterFill"><stop offset="0" stop-color="${c}" stop-opacity=".17"/><stop offset="1" stop-color="${c}" stop-opacity=".01"/></linearGradient></defs>
   ${ticks}
   <path d="${path}" fill="url(#spConversationWaterFill)"/>
   <path d="${line}" fill="none" stroke="${c}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
   <line x1="${curX}" y1="${y0-3}" x2="${curX}" y2="${y1}" stroke="${c}" stroke-opacity=".6" stroke-dasharray="4 2"/>
   ${marks}
   <circle cx="${curX}" cy="${curY}" r="6.8" fill="${c}" stroke="white" stroke-width="2.4"/>
   <text x="${x0}" y="165">${trSpan>=168?'Před '+trSpan/24+' dny':'Před '+trSpan+' h'}</text>
   <text x="${(x0+x1)/2}" y="165" text-anchor="middle">${trSpan>=168?'−'+fmt(trSpan/48,1)+' dne':'−'+trSpan/2+' h'}</text>
   <text x="${x1}" y="165" text-anchor="end">${trEnd===null?'Nyní':trDay(end)}</text>
  </svg>`;
  const ref=entries.find(x=>x.i===trMark);
  const related=ref?[ref]:entries.filter(x=>x.d.m===picked);
  const prev=trButton('step:-1','‹','tr-arrow','aria-label="Předchozí měření" '+(sel<=0?'disabled':''));
  const next=trButton('step:1','›','tr-arrow','aria-label="Další měření" '+(sel===list.length-1?'disabled':''));
  const diaryLink=related.length?related.map(({d,i})=>trButton('edit:'+i,`<span class="tr-key">◆</span> ${trDate(d.m)} · ${esc(d.kind)} ${trAmount(d)} →`,'tr-related')).join(''):'';
  content=`<div class="tr-reading">${prev}<div aria-live="polite"><strong style="color:${c}">${val(value)} <small>${meta.unit}</small></strong><span>${trDate(picked)}</span></div>${next}</div>
    ${trButton('point',graph,'tr-plot',`aria-label="Vývoj ${meta.name}. Klepněte na bod pro detail nebo použijte šipky."`)}
    <div class="tr-tip">${entries.length?'<span class="tr-key">◆</span> Zápis z deníku · ':''}Klepněte na graf pro detail.</div>
    ${diaryLink}
    <div class="tr-extremes"><div>Minimum <b>${val(min)}</b></div><div>Maximum <b>${val(max)}</b></div></div>`
 }
 return `<div class="tr-card tr-body">${metricMenu}${content}${timeMenu}<div class="quick"><label class="fld">Kalendář · modelový den<select id="graphDay"><option value="now">Nyní</option>${Array.from({length:Math.min(31,Math.floor(s.m/1440)+1)},(_,i)=>Math.floor(s.m/1440)-i).map(d=>'<option value="'+d+'" '+(trEnd!==null&&Math.floor((trEnd-1)/1440)===d?'selected':'')+'>Den '+(d+1)+'</option>').join('')}</select></label>${trButton('calendar','Zobrazit den','tr-main')}</div><p class="tr-dsc">Historie je simulovaná; vodivost je modelová hodnota.</p>${trOutputSnapshot(list.length?list[sel][0]:s.m)}</div>
  ${trButton('add','+ Přidat zápis k měření','tr-main tr-w100')}
  <div class="tr-energy"><div>Odhad spotřeby<span>Od spuštění ukázky</span></div><b>${esc(fmt(Number(s.energy)||0,2))} kWh</b></div>`
}
function trOutputSnapshot(m){const r=s.history.find(x=>x[0]===m),bits=r?.[6];return '<details><summary>Výstupy a vstupy v čase měření</summary>'+wrap(labels().map((n,i)=>pair('R'+(i+1)+' · '+n,bits===undefined?'Bez záznamu':bits&(1<<i)?'ON':'OFF')).join('')+pair('Vstup · průtok',r?.[7]===undefined?'Bez záznamu':r[7]?'OK':'Není')+pair('Vstup · jímka',r?.[8]===undefined?'Bez záznamu':r[8]?'Voda':'Suchá'))+'</details>'}
function trAmount(d){return d.amount!==''&&d.amount!=null?esc(String(d.amount).replace('.',',')+(d.unit?' '+d.unit:'')):''}
function trForm(){
 const d=trEditor.d, nowDay=Math.floor(s.m/1440), day=Math.floor(d.m/1440);
 const days=Array.from({length:Math.min(nowDay+1,8)},(_,i)=>nowDay-i);
 if(!days.includes(day))days.push(day);
 const options=(xs,sel)=>xs.map(([n,v])=>`<option value="${esc(String(n))}" ${String(n)===String(sel)?'selected':''}>${esc(String(v))}</option>`).join('');
 const types=['Doplnění vody','Doplnění kanystru','Úprava vody','Čištění filtru','Údržba techniky','Koupání','Jiné'];
 const units=['l','ml','kg','g','m³','min','h','ks','%','osob'];
 if(!types.includes(d.kind))types.unshift(d.kind);
 if(d.unit&&!units.includes(d.unit))units.push(d.unit);
 return `<div class="tr-card tr-form"><h3>${trEditor.idx<0?'Nový zápis':'Upravit zápis'}</h3>
 <div class="tr-pair"><label>Den<select data-tr="day">${options(days.map(i=>[i,i===nowDay?'Dnes':i===nowDay-1?'Včera':trDay(i*1440)]),day)}</select></label>
 <label>Čas<input type="time" data-tr="time" value="${trClock(d.m)}"></label></div>
 <label>Co jste dělali?<select data-tr="kind">${options(types.map(n=>[n,n]),d.kind)}</select></label>
 <div class="tr-pair"><label>Množství<input data-tr="amount" inputmode="decimal" maxlength="10" placeholder="Volitelné" value="${d.amount==null?'':esc(String(d.amount).replace('.',','))}"></label>
 <label>Jednotka<select data-tr="unit">${options([['','Vyberte'],...units.map(u=>[u,u])],d.unit)}</select></label></div>
 <label>Poznámka<textarea data-tr="note" rows="2" maxlength="220" placeholder="Co se změnilo?">${esc(d.note||'')}</textarea></label>
 <p class="tr-dsc">Zápis se ukáže v grafu. Zůstane jen v této ukázce.</p>
 <div role="alert" class="tr-error" hidden></div>
 <div class="tr-actions">${trButton('cancel','Zrušit','tr-quiet')}${trButton('save','Uložit zápis','tr-main')}</div></div>`
}
function trEntries(){
 const personal=trPanel==='diary', entries=(personal?s.diary:s.log)||[];
 const intro=personal?trButton('add','+ Přidat zápis','tr-main tr-w100'):'';
 const empty=personal?'Co jste dnes u bazénu dělali? Zápis se objeví i v grafu u příslušného měření.':'V tomto průběhu zatím nejsou žádná hlášení.';
 const items=entries.slice(0,trLimit).map((d,i)=>{
   if(!personal)return `<li><time>${trDate(d.m)}</time><p>${esc(String(d.text||''))}</p></li>`;
   const remove=trRemove===i;
   return `<li><time>${trDate(d.m)}</time><h4>${esc(d.kind)}${trAmount(d)?' · '+trAmount(d):''}</h4>
    ${d.note?`<p>${esc(d.note)}</p>`:''}
    ${remove?`<strong>Odebrat tento zápis?</strong><div class="tr-opts">${trButton('keep','Ponechat')}${trButton('delete:'+i,'Odebrat','tr-danger')}</div>`:
     `<div class="tr-opts">${s.m-d.m<=10080?trButton('link:'+i,'V grafu'):''}${trButton('edit:'+i,'Upravit')}${trButton('remove:'+i,'Odebrat','tr-danger')}</div>`}
   </li>`;
 }).join('');
 return intro+`<div class="tr-card">${entries.length?`<ol class="tr-events">${items}</ol>`:`<p class="tr-empty">${empty}</p>`}
 ${entries.length>trLimit?trButton('more','Načíst další','tr-quiet tr-w100'):''}</div>`
}
function trendHTML(){
 const tabs=trSegment('Grafy a deník',[['chart','Grafy'],['diary','Můj deník'],['log','Hlášení']],trPanel,'tab');
 return `<section class="tr-view"><h2>Grafy a deník</h2>${tabs}${trEditor?trForm():trPanel==='chart'?trChart():trEntries()}</section>`
}
function trendAction(key,el,event){
 if(!key||key.indexOf('tr:')!==0)return false;
 const [,a,n]=key.split(':'),i=Number(n),book=s.diary||(s.diary=[]);let keep=true,focus='';
 function select(m){trPick=m;trMark=null}
 switch(a){
  case 'tab':trPanel=n;trEditor=null;trRemove=null;trLimit=6;keep=false;break;
  case 'metric':trMetric=i;focus=key;break;
  case 'calendar':{const v=val('graphDay');trEnd=v==='now'?null:Math.min(s.m,(+v+1)*1440-1);trSpan=24;trPick=null;break;}
  case 'span':trEnd=null;trSpan=i;if(trPick!==null&&trPick<s.m-i*60)select(null);focus=key;break;
  case 'step':{
    const {sel,list}=trData(),p=list[sel+i];if(p)select(p[0]);focus=key;break;
  }
  case 'point':{
    const {list,start,end,nearest,entries,sel}=trData();if(!list.length)return true;
    const rect=el.querySelector('svg').getBoundingClientRect();
    if(event&&event.detail!==0&&rect.width>0){
      const x0=trMetric===3?55:48;
      const ratio=Math.max(0,Math.min(1,((event.clientX-rect.left)*310/rect.width-x0)/(297-x0)));
      const m=start+ratio*(end-start);
      const near=entries.slice().sort((a,b)=>Math.abs(a.d.m-m)-Math.abs(b.d.m-m))[0];
      if(near&&Math.abs(near.d.m-m)/(end-start)*rect.width*.8<10){trMark=near.i;trPick=near.d.m}
      else select(list[nearest(m)][0]);
    }else select(list[sel===0?list.length-1:sel-1][0]);
    break;
  }
  case 'add':case 'edit':{
    const {list,sel}=trData();
    const m=trPanel==='chart'&&list.length?list[sel][0]:s.m;
    const d=a==='edit'?book[i]:{m,kind:'Doplnění vody',amount:'',unit:'l',note:''};
    if(!d)return true;
    trEditor={idx:a==='edit'?i:-1,d:{...d},from:trPanel};trPanel='diary';trRemove=null;keep=false;break;
  }
  case 'cancel':trPanel=trEditor?trEditor.from:'diary';trEditor=null;keep=false;break;
  case 'save':{
    const form=root.querySelector('.tr-form');
    if(!form||!trEditor)return true;
    const field=v=>form.querySelector('[data-tr="'+v+'"]');
    const read=v=>field(v).value.trim();
    const err=(v,msg)=>{const p=form.querySelector('.tr-error');p.hidden=false;p.textContent=msg;field(v).focus();return true};
    const t=read('time');
    if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(t))return err('time','Doplňte platný čas.');
    const m=Number(read('day'))*1440+Number(t.slice(0,2))*60+Number(t.slice(-2));
    if(!Number.isFinite(m)||m>s.m||m<0)return err('time','Aktuální čas ukázky je '+stamp(s.m)+'. Zadejte tento nebo dřívější čas.');
    if(m<s.m-7*1440&&m!==trEditor.d.m)return err('time','Záznam můžete přidat za posledních 7 dní.');
    const amount=read('amount').replace(',','.');
    if(amount&&!/^\d+(?:\.\d+)?$/.test(amount))return err('amount','Množství zadejte kladným číslem.');
    if(amount&&Number(amount)<=0)return err('amount','Množství musí být větší než nula.');
    if(amount&&!read('unit'))return err('unit','K množství vyberte jednotku.');
    if(read('unit')==='%'&&Number(amount)>100)return err('amount','Zadejte nejvýše 100 %.');
    const d={m,kind:read('kind'),note:read('note').slice(0,220),amount:amount===''?'':Number(amount),unit:amount?read('unit'):''};
    if(trEditor.idx<0)book.unshift(d);else book[trEditor.idx]=d;
    trEditor=null;trPanel='diary';trRemove=null;trMark=null;keep=false;save();break;
  }
  case 'remove':trRemove=i;break;
  case 'keep':trRemove=null;break;
  case 'delete':if(trRemove===i&&book[i]){book.splice(i,1);trRemove=null;trMark=null;save()}break;
  case 'more':trLimit+=6;break;
  case 'link':{
   if(!book[i])return true;
   trMark=i;trPick=book[i].m;trPanel='chart';trRemove=null;
   if(s.m-trPick>trSpan*60)trSpan=s.m-trPick<=1440?24:168;
   keep=false;break;
  }
  default:return false;
 }
 render(keep);
 if(focus){const b=root.querySelector('.tr-view [data-a="'+focus+'"]');if(b&&!b.disabled)b.focus({preventScroll:true})}
 return true;
}



const briefStyle=document.createElement('style');
briefStyle.textContent='#senspool-telefon .brief-nav{display:grid;gap:7px;margin:6px 0 15px;padding:12px;background:#e4f5f4;border-radius:16px;color:#07565b;font-size:15px}#senspool-telefon .brief-nav button{margin:0;white-space:normal;height:auto;min-height:44px}';
shadow.append(briefStyle);
const noticeStyling=document.createElement('style');noticeStyling.textContent="#senspool-telefon .app .notice-cta,#senspool-telefon .app .nb-native{width:100%;display:flex;justify-content:center;align-items:center;gap:8px;font-size:15px;line-height:1.28;min-height:46px;font-weight:700;border-radius:13px;border:1px solid #a7d6d5;background:#e1f6f2;color:#035761;margin:10px 0;padding:10px}\n#senspool-telefon .app .notice-cta:hover,#senspool-telefon .app .nb-option:hover{background:#d0f7f0}\n#senspool-telefon .app .mascot-link{display:inline-flex;align-items:center;flex-shrink:0;background:transparent;border-radius:50%;border:0;padding:0;margin:0 10px 0 0;min-width:44px;min-height:44px;position:relative;cursor:pointer}\n#senspool-telefon .app .mascot-link .droid,#senspool-telefon .app .nb-banner .droid{display:inline-block;width:46px;height:46px;margin:0;border:2px solid #fff;box-shadow:0 0 0 1px #b3dcdf;flex-shrink:0;background:var(--droid) 40.1% 17.4%/705% 705%;border-radius:50%}\n#senspool-telefon .app .mascot-link:after{position:absolute;content:'';bottom:1px;right:0;width:10px;height:10px;border:2px solid white;border-radius:50%;background:#12b99f}\n#senspool-telefon .app .nb-surface{padding:22px 12px 18px;position:relative;text-align:center;border-radius:22px;overflow:hidden;background:linear-gradient(180deg,#003553a6,#075c7085 50%,#002b3ead),var(--lake) center/cover;color:#fff}\n#senspool-telefon .app .nb-clock{font-size:clamp(42px,8vh,64px);font-weight:700;line-height:1;letter-spacing:-.05em;margin-bottom:20px;font-variant-numeric:tabular-nums}\n#senspool-telefon .app .nb-banner{display:block;width:100%;padding:13px 15px 11px;text-align:left;background:#f7fffff7;color:#0b3145;border:1px solid white;border-radius:19px;box-shadow:0 7px 20px #04253232;margin:0;cursor:pointer}\n#senspool-telefon .app .nb-row,#senspool-telefon .app .nb-row>span,#senspool-telefon .app .nb-link,#senspool-telefon .app .nb-message{display:flex;align-items:center;gap:6px;line-height:1.34}\n#senspool-telefon .app .nb-row{justify-content:space-between;font-size:13px;color:#496675;margin-bottom:11px;font-weight:600}\n#senspool-telefon .app .nb-message{gap:12px;font-size:15px;font-weight:400}\n#senspool-telefon .app .nb-message b{display:block;font-size:17px;line-height:1.22;margin-bottom:4px;letter-spacing:-.02em;color:#06364c}\n#senspool-telefon .app .nb-link{justify-content:center;border-top:1px solid #cfdfdf;margin-top:12px;padding-top:10px;color:#076967;font-weight:700;font-size:15px}\n#senspool-telefon .app .nb-change{margin-top:16px;font-weight:700;font-size:15px;color:white}\n#senspool-telefon .app .nb-transcript p{font-size:16px;line-height:1.44;margin:14px 3px 11px}\n#senspool-telefon .app .nb-status{margin:11px auto 5px;color:#455f70;font-size:13px;text-align:center;line-height:1.4}\n#senspool-telefon .app .nb-option{display:flex;width:100%;padding:12px 13px;gap:6px;align-items:center;justify-content:space-between;min-height:46px;font-size:15px;font-weight:700;line-height:1.28;border:1px solid #b2d8d6;color:#0a4b56;background:white;margin:8px 0 0;border-radius:13px;text-align:left}\n#senspool-telefon .app .nb-option svg,#senspool-telefon .app .notice-cta svg{flex-shrink:0}\n#senspool-telefon .app .nb-reply{background:#d6f1ec;margin:12px 0 8px auto;padding:10px 14px;border-radius:14px 14px 3px 14px;width:fit-content;max-width:90%;font-size:15px;line-height:1.3}\n#senspool-telefon .app .nb-reply small{display:block;font-weight:700;color:#076568;margin-bottom:3px;font-size:12px}\n#senspool-telefon .app .nb-banner:hover{box-shadow:0 0 0 3px #ffd741}\n@media (prefers-reduced-motion:no-preference){#senspool-telefon .app .nb-banner{animation:senspoolArrive .33s ease-out both}}\n@keyframes senspoolArrive{from{transform:translateY(-13px);opacity:.2}to{transform:translateY(0);opacity:1}}\n";shadow.appendChild(noticeStyling);
 // Two staged alerts, shared with the existing pool log and event priorities.
const isWater=k=>k==='ph'||k==='orp';
const hasStory=k=>isWater(k)&&!!s.events[k]?.story;
const canDiscuss=k=>isWater(k)&&s.events[k]?.stage==='new'&&!blocked()&&!s.job&&!s.events[k].stuck&&(!storyKey()||hasStory(k))&&(hasStory(k)||!(k==='orp'&&s.events.ph));
const picture=()=>btn('mascot','<i class="droid"></i>','mascot-link','aria-label="Otevřít rozhovor s bazénářem"');
const nameOf=k=>k==='ph'?'pH':'ORP';
const titleOf=k=>k==='ph'?'pH stouplo na 7,62':'ORP rychle kleslo na 601 mV';
const storyKey=()=>pending().find(hasStory);
const noticeChoice=()=>btn('nav:pings',I('bell',20)+' Vyzkoušet zprávu od bazénáře','notice-cta');
const openedLabel=k=>hasStory(k)?'Pokračovat v rozhovoru':'Probrat s bazénářem';
function discuss(k){
 if(!canDiscuss(k)||storyKey()&&storyKey()!==k)return go('issue',labelFor(storyKey()||k));
 const e=s.events[k];
 if(!e.story){e.story={step:'ask-'+k,trail:[]};log(nameOf(k)+' · Ověřuji příčinu, dávkování čeká.')}
 if(e.story.step==='ping-'+k){e.story.step='ask-'+k;log(nameOf(k)+' · Otevřeli jste zprávu bazénáře.')}
 go('issue',k);
}
function visitMascot(){
 if(pending().length>1)return go('brief',pending()[0]);
 const k=blocked()?pending()[0]:storyKey()||pending()[0];
 if(canDiscuss(k))return discuss(k);
 if(k)return go('issue',labelFor(k));
 go('advisor');
}
function pickStory(){
 const open=storyKey();
 if(blocked()||s.job||pending().some(k=>!hasStory(k))){
  const k=pending()[0];
  return pageHeading('Zprávy bazénáře','bell')+robot('Máte otevřené hlášení',esc(needs(k).title)+'. Nejdřív se mu budeme věnovat.')+btn('issue:'+k,'Otevřít hlášení')+btn('nav:reset','Obnovit demo','secondary');
 }
 if(open)return pageHeading('Rozhovor s bazénářem','bell')+option('issue:'+open,open,titleOf(open),'Navázat tam, kde jsme skončili.')+btn('nav:reset','Obnovit demo','textbtn');
 return pageHeading('Zpráva od bazénáře','bell')+
 '<p class="hint muted">Vyberte situaci. Až přijde zpráva, klepněte na robota a odpovězte mu.</p>'+
 option('ping:ph','ph','Stouplo pH','Co když jste dnes dopouštěli vodu?')+
 option('ping:orp','trend','Rychlý pokles ORP','Co když se v bazénu koupalo víc lidí?')+
 '<p class="hint muted">Jde o simulaci. Vaše odpovědi se ukládají do historie dema na tomto zařízení.</p>'+btn('nav:home','Můj bazén','textbtn');
}
function beginStory(k){
 if(!isWater(k))return;
 if(pending().length||s.job)return go('pings');
 const before=s.v[k==='ph'?0:1];
 sample();advance(15);
 beginIssue(k,{story:{step:'ping-'+k,trail:[],before}});
 log(titleOf(k)+' · Posílám upozornění v demu.');
 go('issue',k);
}
function notifyView(k){
 const e=s.events[k],id='ping-'+k,prefix=fmt(e.story.before,k==='ph'?2:0);
 const value=k==='ph'?'7,62':'601 mV';
 const header='<span class="nb-row"><span>'+I('bell',16)+' UCS Pool · ukázka</span><span>nyní</span></span>';
 const detail='<span class="nb-message"><i class="droid"></i><span><b>'+titleOf(k)+'</b><span>Otevřete aplikaci. Podíváme se na to spolu.</span></span></span>';
 const show=canNotify()&&persist;
 return '<div class="nb-surface"><div class="nb-clock">'+clock(e.at)+'</div>'+btn('talk:'+k,header+detail+'<span class="nb-link">Otevřít s bazénářem '+I('chev',16)+'</span>','nb-banner','aria-label="Otevřít zprávu. '+titleOf(k)+'"')+
 '<div class="nb-change">'+prefix+' → '+value+' za 15 minut</div></div>'+
 '<div class="nb-transcript" data-message="'+id+'"><p data-line="'+id+'">'+esc(lines[id])+'</p>'+
 '<div class="rp-voice">'+btn('rpreplay','Poslechnout')+btn('rpmute','Vypnout hlas','secondary')+'</div><div class="rp-feedback" role="status"></div></div>'+
 (show?btn('native:'+k,I('bell',16)+' Zkusit oznámení v telefonu','secondary nb-native'):'')+
 '<p class="nb-status" role="status">'+(show?'Volitelně můžete povolit jedno testovací oznámení z webu.':'Ukázka oznámení v demu. Klepněte na zprávu nahoře.')+'</p>'+
 btn('nav:home','Přejít na přehled','textbtn');
}
const answers={
 first:[['fill','Dopouštěli jsme vodu'],['chem','Přidali jsme přípravek'],['people','Koupalo se víc lidí'],['none','Nic jsme neměnili'],['unknown','Nevím, nebyl jsem u toho']],
 mixed:[['yes','Ano, už je promíchaná'],['wait','Ještě ne, nebo si nejsem jistý']],
 probe:[['probe','Čidlo ukazovalo nezvyklé hodnoty'],['yes','Nic zvláštního'],['unknown','Nevím, raději vodu ověřím']],
 check:[['good','Výsledek je v pořádku'],['again','Hodnota je mimo obvyklé rozmezí'],['help','Nemám test po ruce']],
 compare:[['match','Čidlo už také ukazuje normální hodnotu'],['diff','Čidlo stále hlásí odchylku']],
 next:[['yes','Přejít ke kontrolnímu testu']],
 wait:[['yes','Voda je teď promíchaná']],
 help:[['yes','Už mám test, pokračovat'],['service','Požádat o kontrolu bazénáře']],
 technician:[['service','Co ukázat bazénáři?']]
};
function stepInfo(k,id){
 if(id==='ask-'+k)return ['Co se dnes změnilo?',answers.first];
 if(id==='hint-fill'||id==='hint-chem')return ['Je už voda promíchaná?',answers.mixed];
 if(id==='hint-none')return ['Všimli jste si něčeho u čidla?',answers.probe];
 if(id==='hint-wait')return ['Dejte mi vědět, až bude čas',answers.wait];
 if(id==='test-'+k)return [k==='ph'?'Jak dopadl test pH?':'Jak dopadl test chloru a pH?',answers.check];
 if(id==='test-help')return ['Jak chcete pokračovat?',answers.help];
 if(id==='test-again'||id==='test-diff')return ['Pomoc bazénáře',answers.technician];
 if(id==='test-new')return ['Jak dopadlo nové měření v demu?',answers.compare];
 return ['Ověříme hodnoty vody',answers.next];
}
function storyHTML(k){
 const story=s.events[k].story,id=story.step;
 if(id==='ping-'+k)return notifyView(k);
 const [prompt,opts]=stepInfo(k,id);
 const label=story.trail.length?'<div class="nb-reply"><small>Vaše odpověď</small>'+esc(story.trail.at(-1))+'</div>':'';
 const side=label+'<h3>'+prompt+'</h3>'+opts.map(([a,t])=>btn('reply:'+a,'<span>'+t+'</span>'+I('chev',16),'nb-option')).join('')+
 '<p class="nb-status">Simulace · Dávkování čeká na ověření.</p>'+btn('nav:log','Historie hlášení','textbtn')+btn('nav:cases','Zkusit další situaci','textbtn')+nextEvents(k);
 return dialog(titleOf(k),[id],briefingNav(k)+side,lineFact(k));
}
function pickReply(k,choice){
 const e=s.events[k];if(!canDiscuss(k)||!e.story)return visitMascot();
 const q=e.story,step=q.step,option=stepInfo(k,step)[1].find(([a])=>a===choice);
 if(!option||step.startsWith('ping-'))return;
 q.trail.push(option[1]);q.trail=q.trail.slice(-12);log(nameOf(k)+' · '+stepInfo(k,step)[0]+' '+option[1]);
 if(choice==='match'){
  advance(15);s.v[k==='ph'?0:1]=k==='ph'?7.31:700;
  finish(k,'Kontrola dopadla dobře',(k==='ph'?'pH 7,31':'ORP 700 mV')+' · V ukázce se hodnoty vrátily do cíle. Příčina není potvrzená. Nic jsem nedávkoval.');
  s.doneKey=pending().length?(k==='ph'?'ph-fixed':'orp-fixed'):'test-done';return go('result');
 }
 if(choice==='service'){
  e.stage='service';e.consult=true;delete e.story;log('Požadavek na ověření bazénářem. V ukázce se nikomu nic neodesílá.');return go('issue',k);
 }
 const next={good:'test-new',again:'test-again',help:'test-help',diff:'test-diff',yes:'test-'+k,unknown:'test-'+k};
 q.step=next[choice]||'hint-'+choice;
 log('Bazénář · '+lines[q.step]);render();
}
function canNotify(){
 return location.protocol==='https:'&&window.isSecureContext&&'serviceWorker' in navigator&&'Notification' in window&&typeof Notification.requestPermission==='function'&&window.top===window;
}
async function nativeOne(k,button){
 if(!hasStory(k)||!canNotify()||!button)return;
 const status=Q('.nb-status');const msg=t=>{if(status?.isConnected)status.textContent=t};
 button.disabled=true;
 try{
  const permission=Notification.permission==='default'?await Notification.requestPermission():Notification.permission;
  if(permission!=='granted'){msg('Oznámení není povolené. Zprávu nahoře můžete otevřít i bez něj.');return}
  const reg=await navigator.serviceWorker.register('./bazenar-notice.js',{scope:'./'});
  if(!reg.active)await Promise.race([navigator.serviceWorker.ready,new Promise((_,fail)=>setTimeout(()=>fail(new Error('timeout')),6500))]);
  if(!hasStory(k)||!button.isConnected)return;
  await reg.showNotification('UCS Pool · zkušební zpráva',{body:titleOf(k)+'. Otevřete aplikaci, podíváme se na to spolu.',tag:'senspool-demo',icon:'./assets/ucspool-robot.webp',lang:'cs',data:{topic:k}});
  msg('Zkušební zprávu jsem předal prohlížeči. Klepnutím na ni otevřete rozhovor.');
 }catch(_){msg('Zařízení teď oznámení nezobrazilo. Otevřete ukázku klepnutím na zprávu nahoře.')}
 finally{if(button.isConnected)button.disabled=false}
}
function openFromNotification(k){
 if(!hasStory(k)){go('alerts');message('Toto ukázkové hlášení už není aktivní.');return}
 if(!canDiscuss(k))return go('issue',labelFor(k));
 discuss(k);
}
if(location.protocol==='https:'&&navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',ev=>{
 if(ev.data?.type==='senspool-demo'&&isWater(ev.data.topic)){
  openFromNotification(ev.data.topic);host.scrollIntoView?.({block:'start'});
 }
});

const navs=[['home','home','Domů'],['devices','sliders','Technologie'],['chart','graph','Grafy']];
function showPage(){
 switch(page){
 case 'home':return home();
 case 'statusdetails':return statusDetails();
 case 'forecast':return forecast();
 case 'pings':return pickStory();
 case 'modes':return modesPage();
 case 'mode':return modepage();
 case 'vacation':return vacation();
 case 'cases':return casesPage();
 case 'brief':return briefing(detail);
 case 'issue':return issueHTML(detail);
 case 'result':return resultPage();
 case 'devices':return devices();
 case 'timer':return timer(+detail);
 case 'stock':return stock();
 case 'fill':return fillPage(detail);
 case 'water':return water();
 case 'metric':return metricPage(detail);
 case 'advisor':return makeAvatar();
 case 'goal':return goalPage(detail);
 case 'manual':return manualPage();
 case 'wash':return washPage();
 case 'probe':return probePage();
 case 'photo':return photoPage();
 case 'analysis':return analysisPage();
 case 'equipment':return equipmentPage();
 case 'weekly':return weeklyPage();
 case 'presentation':return presentationPage();
 case 'service':return servicePage();
 case 'supplies':return suppliesPage();
 case 'salt':return saltView();
 case 'saltintro':return dialog('Slaná voda',['salt-intro'],btn('addsalt','Vyzkoušet se solinátorem')+btn('nav:profile','Upravit vybavení v pasu','secondary'));
 case 'canintro':return dialog('Prázdný kanystr',['can-intro'],btn('addpump','Vyzkoušet s dávkovačem pH')+btn('nav:profile','Upravit vybavení v pasu','secondary'));
 case 'temp':return pageHeading('Teplota vody','temp')+(s.heat?wrap(pair('Voda právě teď',fmt(s.v[2])+' °C')+field('setpoint','Požadovaná teplota (°C)',s.goal,15,34,.5)+btn('settemp','Uložit teplotu'))+robot(outputs()[2]?'Ohřev běží':'Ohřev je vypnutý',blocked()?'Přednost má ochrana zařízení.':s.mode==='winter'||s.mode==='away'?'V tomto režimu je ohřev pozastavený.':'Při dostupném průtoku spínám ohřev podle cíle. Výsledek můžete sledovat posunem času.')+btn('skip:60','Posunout o hodinu','secondary'):robot('Ohřev není připojený','Teplotu sleduji, ale ohřev neovládám.')+btn('nav:profile','Změnit sestavu'));
 case 'chart':return trendHTML();
 case 'profile':return profile();
 case 'energy':return pageHeading('Spotřeba v ukázce','leaf')+robot(fmt(s.energy,2)+' kWh od začátku','Odhad vychází z modelového příkonu zapnutých přístrojů a doby jejich chodu. U skutečného bazénu se spotřeba může lišit.')+wrap(pair('Plán filtrace',fmt(mode()[5]/60)+' h denně')+pair('Filtrace v tomto plánu',fmt(.42*mode()[5]/60,2)+' kWh / den')+pair('V běžném plánu','2,52 kWh / den'))+
 '<p class="hint muted">Příklad čerpadla o příkonu 420 W. Skutečný běh v demu mohou prodloužit další požadavky.</p>'+btn('nav:modes','Vyzkoušet jiný režim');
 case 'alerts':return pageHeading('Hlášení','bell')+(pending().length>1?btn('brief:'+pending()[0],'Vyslechnout všechna hlášení'):'')+noticeChoice()+(pending().length?nextEvents(''):robot('Žádná aktivní hlášení','Tady uvidíte, kdy potřebuji vaši pomoc. Vyzkoušejte si některou z připravených situací.'))+btn('nav:cases','Vyzkoušet poruchu')+btn('nav:log','Historie hlášení','secondary');
 case 'pool':return pageHeading('Můj bazén','person')+wrap(pair('Objem vody',fmt(s.size,2)+' m³')+pair('Dezinfekce',s.source==='chlor'?'Kapalný chlor':s.source==='salt'?'Solinátor':'Ručně')+pair('Režim',mode()[0]))+
 option('nav:profile','sliders','Pas bazénu','Změnit vybavení, objem a výstupy')+option('nav:diary','book','Můj deník','Poznámky k péči o bazén')+option('nav:modes','sun','Provozní režimy')+option('nav:advisor','star','Zeptejte se svého bazénáře')+option('nav:energy','leaf','Spotřeba v ukázce')+option('nav:cases','scenes','Modelové situace')+option('nav:reset','reset','Začít znovu')+
 `<p class="muted hint">${persist?'Ukázková data zůstávají jen v tomto prohlížeči.':'Změny se uchovají jen do obnovení této stránky.'} Používejte pouze testovací údaje.</p>`;
 case 'reset':return pageHeading('Začít od začátku?','reset')+robot('Obnovit výchozí ukázku','Smažu jen stav tohoto dema, jeho časovače, deník a historii. Skutečného bazénu se to nedotkne.','warn')+btn('resetall','Obnovit ukázku')+btn('nav:home','Ponechat můj bazén','secondary');
 default:return home();
 }
}
let msgTimer;
function message(txt){
 const m=root.querySelector('#whisper');m.textContent=txt;m.hidden=false;
 clearTimeout(msgTimer);msgTimer=setTimeout(()=>{m.hidden=true},3800);
}
function go(p,d=''){
 const old=[page,detail];
 if(p==='diary'||p==='log'||p==='chart'){trendView(p);p='chart'}
 if(p==='home'||p==='result'||p==='reset'){previous=[]}
 else if(page!==p&&page!=='result'&&page!=='reset'&&page!=='issue'&&page!=='mode')previous.push(old);
 previous=previous.slice(-7);
 page=p;detail=String(d);if(p==='advisor'){answerText='';chatAnswer='';voiceCommand=null}render();
}
function render(keep=false){if(recognition){recognition.abort();recognition=null}stopTalking();
 clearTimeout(msgTimer);root.querySelector('#whisper').hidden=true;
 const scroll=root.querySelector('.scroll'),before=scroll.scrollTop;
 if(page==='brief'&&!s.events[detail])page='alerts';
 if(page==='issue'){if(!s.events[detail])page='home';else detail=labelFor(detail)}
 if(page==='timer'&&(!s.aux[+detail]||+detail<0||s.aux[+detail]==='none'))page='devices';
 if(page==='fill'&&!(+detail===0?s.pump:s.source==='chlor'))page='stock';
 talk='';
 const active=pending().length;
 root.querySelector('.top').innerHTML=(page==='home'?btn('nav:home','UCS <span>POOL</span>','logo'):btn('back',I('back',17)+'Zpět','goBack'))+
 btn('nav:modes',mode()[0]+' '+I('down',13),'current')+btn('voice',I('volume',18),'square')+btn('nav:alerts',I('bell',18)+(active?'<i>'+active+'</i>':''),'square','aria-label="Hlášení"');
 switchVoice();
 const prompt=pending().length&&!['issue','brief','result','home','advisor','alerts','reset','pings'].includes(page)?btn('issue:'+pending()[0],I('bell')+' '+needs(pending()[0]).title,'secondary re-open'):'';
 const output=prompt+showPage();
 scroll.innerHTML=output;
 if(page==='salt')computeSalt();if(page==='photo')showPhoto();if(page==='analysis')drawReportImage();

 if(!talk)talk=({cases:'Vyberte poruchu, kterou chcete vyzkoušet.',devices:'Zde uvidíte stav každého zařízení. Pro připojená zařízení na výstupech šest až osm můžete nastavit časovače.',water:'Voda má '+fmt(s.v[2])+' stupňů. pH je '+fmt(s.v[0],2)+'.',profile:'Zde změníte vybavení bazénu pro další ukázky.',chart:'Tady jsou vaše měření, historie a deník.',timer:'Vyberte, jak dlouho má zařízení běžet.'})[page]||scroll.querySelector('h2')?.textContent||'';
 const pos=({timer:'devices',temp:'home',stock:'home',metric:'home',fill:'home',profile:'devices',reset:'home',energy:'home',forecast:'home',water:'home',pool:'devices'})[page]||page;
 root.querySelector('.foot').innerHTML=navs.map(([dest,ic,label])=>btn('nav:'+dest,`${I(ic,18)}<span>${label}</span>`,'tab '+(pos===dest?'chosen':''),pos===dest?'aria-current="page"':'')).join('');
 root.querySelector('.simtime').innerHTML=`<span>${I('clock',14)} ${stamp(s.m)}</span>${btn('skip:15','+15 min','tick')}${btn('skip:60','+1 h','tick')}${btn('nav:reset',I('reset',15),'tick','aria-label="Obnovit demo"')}`;
 scroll.scrollTop=keep?before:0;
 host.dataset.current=page;const lab=root;if(lab)lab.setAttribute('data-current',page);
 save();
 voiceAfterRender();
}
function adjustEquip(src,pump){
 if((s.job?.type==='orp'&&s.source!==src)||(s.job?.type==='ph'&&s.pump!==pump))pauseJob();
 s.source=src;s.pump=pump;
 if(s.source!=='salt'&&s.events.salt){delete s.events.salt;log('Po změně vybavení se salinita nesleduje.')}
 if(s.events.can&&!((s.events.can.n===0&&pump)||(s.events.can.n===1&&src==='chlor')))delete s.events.can;
 if(!s.events.can&&pump&&s.fill[0]<=0)beginIssue('can',{n:0});
 if(!s.events.can&&src==='chlor'&&s.fill[1]<=0)beginIssue('can',{n:1});
}
function respond(key,el,event){
 if(key.startsWith('tr:'))return trendAction(key,el,event);
 const [a,b]=key.split(':');
 if(a==='brief'&&pending().includes(b))return go('brief',b);
 if(a==='mascot')return visitMascot();
 if(a==='ping')return beginStory(b);
 if(a==='talk')return discuss(b);
 if(a==='reply')return pickReply(detail,b);
 if(a==='native')return nativeOne(b,el);
 if(a==='homeSpeak')return speakText(homeStatus().text);
 if(a==='weather'){s.weatherKind=b;s.weatherSnooze=0;if(b==='hot'){s.air=31}else if(b==='cold'){s.air=17;s.v[2]=18.5}else{s.air=24;s.v[2]=22.4}log('Modelová předpověď změněna');sample();render(true);return}
 if(a==='weatherConfirm'){const to=weatherOffer();if(to){setMode(to);go('home')}else message('Nabídka už není aktuální.');return}
 if(a==='weatherLater'){s.weatherSnooze=s.m+1440;log('Nabídka změny režimu odložena o 24 hodin');render(true);return}
 if(a==='nav')return go(b);
 if(a==='preset'){s=initial();s.poolType=b; if(b==='above'){s.name='Nadzemní bazén';s.size=12;s.heat=false;s.pump=false;s.source='manual';s.aux=['none','none','light'];s.v[3]=0;}else if(b==='covered'){s.name='Bazén se zastřešením';s.size=28;s.goal=26;}else{s.name='Zapuštěný bazén';}sample();go('home');return;}
 if(a==='back'){const p=previous.pop()||['home',''];page=p[0];detail=p[1];render();return}
 if(a==='resetall'){photoFile=photoResult=reportImage=reportResult=null;photoToken++;voiceCommand=null;s=initial();trendView('chart');answerText='';go('home');return}
 if(a==='rpplay'&&page==='issue'&&canDiscuss(detail)&&!hasStory(detail))return discuss(detail);
 if(a==='voice'||a==='rpmute'||a==='rpplay'||a==='rpreplay')return handleVoice(a);
 if(a==='mode'){if(b==='away')return go('vacation');setMode(b);go('mode');return}
 if(a==='plan'){
 const t=val('arrival'),g=s.heat?num('goal'):s.goal;if(!t||g===null){message('Vyberte čas návratu a platnou teplotu.');return}
 const [h,m]=t.split(':').map(Number);s.returnAt=(Math.floor(s.m/1440)+Number(val('days')))*1440+h*60+m;s.prepAt=Math.max(s.m+1,s.returnAt-180);s.goal=g;setMode('away');go('vacation');return;
 }
 if(a==='ahead'){advance((b==='prep'?s.prepAt:s.returnAt)-s.m);go('mode');return}
 if(a==='metric'||a==='timer'||a==='fill'||a==='issue'){go(a,a==='issue'?labelFor(b):b);return}
 if(a==='ask'){answerText=b;chatAnswer='';render();return}
 if(a==='modelask'||a==='modelquestion'){let topic=b;voiceCommand=null;if(a==='modelquestion'){const q=val('modelQuery').trim();if(!q){message('Napište svůj dotaz.');return}voiceCommand=commandFor(q);topic=classifyQuestion(q)}chatAnswer=voiceCommand?'Rozumím. Potvrďte prosím povel v modelové ukázce.':chat(topic);render(true);Q('.rp-dash-left .guide')?.scrollIntoView?.({block:'nearest'});if(!silence)speakText(chatAnswer);return}
 if(a==='dictate')return startDictation();
 if(a==='speakanswer')return speakText(chatAnswer);
 if(a==='speakphoto')return speakText(photoResult?.label+'. Vzhled snímku nenahrazuje měření vody.');
 if(a==='samplephoto'){photoFile='assets/anita-bazen-terasa.jpg';photoFocus={x:.5,y:.68};photoSize=.06;photoResult=null;showPhoto();return}
 if(a==='analysephoto')return analysePhoto();
 if(a==='checkreport')return reportCheck();
 if(a==='cancelVoice'){voiceCommand=null;chatAnswer='Povel jsem neprovedl.';render(true);return}
 if(a==='confirmVoice'){const c=voiceCommand;voiceCommand=null;if(!c)return;if(c.kind==='mode'){setMode(c.mode);go('mode');return}if(c.kind==='light'){if(s.manualMode||s.wash||s.events.flood){chatAnswer='Ochrana nebo servisní režim nedovoluje tento povel.'}else{s.timers[c.i]=c.on?s.m+60:0;log(c.label+' · modelový hlasový povel');chatAnswer='Hotovo, '+(c.on?'světlo je v demu zapnuté na hodinu.':'světlo je v demu vypnuté.')}render(true);if(!silence)speakText(chatAnswer);return}}
 if(a==='goal')return go('goal',b);
 if(a==='savegoal'){const v=num('newGoal');if(v===null)return;if(b==='ph')s.phGoal=v;else s.orpGoal=v;log('Modelový požadavek '+(b==='ph'?'pH '+fmt(v,2):'ORP '+fmt(v,0)+' mV'));go('home');return}
 if(a==='startmanual'||a==='startwash'){if(blocked())return go('alerts');pauseJob();s.manual=0;s.timers=[0,0,0];s.manualOut=Array(8).fill(false);s.manualMode=a==='startmanual';s.wash=a==='startwash';log(s.wash?'Modelový proplach zahájen':'Automatika pozastavena · ruční režim');sample();render();return}
 if(a==='endmanual'){s.manualMode=false;s.wash=false;s.manualOut=Array(8).fill(false);log('Servisní režim ukončen · automatika obnovena');sample();go('devices');return}
 if(a==='manualtoggle'||a==='washtoggle'){if(blocked()||!s.manualMode&&!s.wash)return;const i=a==='washtoggle'?0:+b;if(labels()[i]==='Nezapojeno')return;const on=!s.manualOut[i];if(on&&i>0&&!(i>=5&&s.aux[i-5]==='light')&&!s.manualOut[0]){message('Modelová ochrana: nejprve musí být potvrzen průtok R1.');return}if(on&&([1,3,4].includes(i))&&s.manualOut.some((v,j)=>v&&j!==i&&[1,3,4].includes(j))){message('Modelová ochrana: výstupy dávkování nemohou běžet současně.');return}s.manualOut[i]=on;if(i===0&&!on)s.manualOut=s.manualOut.map((v,j)=>j>=5&&s.aux[j-5]==='light'?v:false);log('Ruční R'+(i+1)+' · '+(on?'ON':'OFF'));sample();render(true);return}
 if(a==='probecheck'){const ph=num('probePh'),orp=num('probeOrp');if(ph===null||orp===null)return;const differed=Math.abs(ph-s.v[0])>.2||Math.abs(orp-s.v[1])>50;Q('#probeResult').innerHTML=robot(differed?'Měření se rozcházejí':'Modelová kontrola bez výrazné odchylky',differed?'Výsledky se liší. V reálné aplikaci je třeba ověřit sondu a nezávislý test.':'Toto porovnání nenahrazuje kalibraci skutečné sondy.');log('Ověření sondy · '+(differed?'odchylka':'model bez výrazné odchylky'));save();return}
 if(a==='savePowers'){const v=Array.from({length:8},(_,i)=>num('power'+i));if(v.includes(null))return;s.powers=v;log('Modelové příkony zařízení uloženy');go('devices');return}
 if(a==='volumeCalc'){const xs=['length','width','depth'].map(num);if(xs.includes(null))return;Q('#volume').value=(xs[0]*xs[1]*xs[2]).toFixed(2);message('Orientační geometrický odhad objemu. Upravte podle skutečného tvaru bazénu.');return}
 if(a==='saveweek'){const times=days.map((d,i)=>[val('weekA'+i),val('weekB'+i)]);if(times.some(row=>row.some(t=>!/^\d{2}:\d{2}$/.test(t)))){message('Vyplňte všechny časy.');return}s.week=times;s.weekEnabled=val('weekEnabled')==='on';log('Týdenní časovače uloženy · '+(s.weekEnabled?'vlastní plán':'podle režimu'));go('devices');return}
 if(a==='savepresentation'){s.presentation=+val('present');s.next=s.m+checkInterval();log(s.presentation?'Prezentace · kontrola každých '+s.presentation+' min':'Prezentace ukončena');go('home');return}
 if(a==='problem'){if(storyKey()&&['ph','orp','weak'].includes(b)){go('issue',labelFor(storyKey()));message('Nejdřív dokončete kontrolu vody.');return}trigger(b);return}
 if(a==='addsalt'){adjustEquip('salt',s.pump);trigger('salt');return}
 if(a==='addpump'){adjustEquip(s.source,true);trigger('can');return}
 if(a==='settemp'){const v=num('setpoint');if(v===null)return;s.goal=v;note('Nový cíl '+fmt(v)+' °C','Cíl jsem uložil. '+(outputs()[2]?'Ohřev běží.':'Podle režimu, teploty a průtoku rozhodnu, kdy se má ohřev zapnout.'));go('home');return}
 if(a==='skip'){
 const was=s.job?.type||reviewKey(),t=page==='timer'?+detail:-1,running=t>=0&&s.timers[t]>s.m;advance(+b);
 if(was&&!s.job&&!reviewKey()&&(!s.events[was]||['failed','service'].includes(s.events[was].stage))){go(s.events[was]?'issue':'result',was);return}
 if(running&&s.timers[t]===0){go('home');return}
 if(page==='mode')go('home');else render(true);
 message('Čas v demu · '+stamp(s.m));return
 }
 if(a==='confirm'){
 const i=+detail,wasEmpty=s.events.can?.n===i;replenish(i,+b);
 const k=i===0?'ph':'orp';
 if(+b===0)return go('issue','can');
 if(blocked())return go('issue',pending()[0]);
 if(s.events[k])return go('issue',k);
 if(wasEmpty)return go('result');
 go('stock');message('Nová hladina je '+b+' %.');return
 }
 if(a==='filter'){
 if(blocked()||s.manualMode||s.wash)return go('alerts');
 if(b!=='0'&&s.mode==='winter'){message('V zimním režimu platí plán zimního dohledu.');return}
 s.manual=b==='0'?0:s.m+(+b);
 note(s.manual?'Filtrace navíc':'Filtrace podle plánu',s.manual?'Zapnul jsem filtraci do '+clock(s.manual)+'. Pak se vrátím k běžnému plánu.':'Časovač jsem ukončil. O chodu teď rozhoduje režim a potřeby bazénu.');
 render();return
 }
 if(a==='toggle'||a==='minutes'){
 const i=+(a==='toggle'?b:detail),k=s.aux[i];
 if(s.manualMode||s.wash){message('Automatika je pozastavena. Otevřete ruční ovládání.');return}
  if(!k||k==='none'||s.events.flood||k!=='light'&&s.events.flow)return go('alerts');
 const mins=a==='minutes'?(b==='custom'?num('mins'):+b):s.timers[i]>s.m?0:60;if(mins===null)return;
 s.timers[i]=mins?s.m+mins:0;
 note(auxNames[k]+(mins?' · zapnuto':' · vypnuto'),mins?'Časovač běží. Vypnu v '+clock(s.timers[i])+'.':'Povel jsem potvrdil. Časovač už neběží.');
 if(page==='timer'&&!mins)go('devices');else render(a==='toggle');
 message(s.title+(mins?' do '+clock(s.timers[i]):''));return;
 }
 if(a==='profileSave'){
 const v=num('volume'),dims=['length','width','depth'].map(num);if(v===null||dims.includes(null))return;s.name=val('poolName').trim()||'Ukázkový bazén';s.poolType=val('poolType');s.passport={place:val('poolPlace').trim(),water:val('waterOrigin'),length:dims[0],width:dims[1],depth:dims[2],frost:val('frostCare')};
 const list=[0,1,2].map(n=>val('out'+n)),active=list.filter(x=>x!=='none');
 if(new Set(active).size!==active.length){message('Pro každou zásuvku vyberte jiný přístroj.');return}
 adjustEquip(val('src'),val('pump')==='yes');s.heat=val('heating')==='yes';s.size=v;
 s.timers=s.timers.map((z,i)=>list[i]===s.aux[i]?z:0);s.aux=list;
 note('Vybavení je uložené','Ovládání i doporučení jsem přizpůsobil vašemu bazénu. Vyzkoušejte, co se stane při změně pH.');
 go('home');return
 }
 if(a==='saltapply'){
 const vs=['vol','curr','target'].map(num);if(vs.includes(null))return;
 adjustEquip('salt',s.pump);s.size=vs[0];s.v[3]=vs[1];s.salttarget=vs[2];sample();
 if(vs[1]<vs[2]){s.events.salt={stage:'new',at:s.m};log('Slanost z pasu je nižší než modelový cíl.');go('issue','salt')}
 else{finish('salt','Sůl nechybí',vs[1]>=vs[2]+.5?'Hodnota je výrazněji nad cílem. Ověřte měření.':'V tomto příkladu není potřeba doplňovat sůl.');go('home')}return
 }
 handleCase(a,b);
}
root.addEventListener('click',event=>{const el=event.target.closest('button[data-a]');if(!el||el.disabled)return;respond(el.dataset.a,el,event);save()});
root.addEventListener('input',()=>{if(page==='salt')computeSalt()});
root.addEventListener('change',event=>{if(event.target.id==='photoSize'){photoSize=+event.target.value;photoFocus={x:clamp(photoFocus.x,photoSize/2,1-photoSize/2),y:clamp(photoFocus.y,photoSize/2,1-photoSize/2)};photoResult=null;Q('#photoReport').innerHTML='';showPhoto()}if(event.target.id==='waterPhoto')readPhoto(event.target.files[0],'water');if(event.target.id==='reportPhoto')readPhoto(event.target.files[0],'report')});
root.addEventListener('keydown',event=>{if(event.target.id==='modelQuery'&&event.key==='Enter'){event.preventDefault();respond('modelquestion',null,event)}});
host.onDemo=key=>{if(key==='stop'){stopTalking();return}userStarted=true;respond(key,null,null);save()};
let solo=host.hasAttribute('data-solo');
chooseView(solo&&location.hash==='#dashboard'?'desk':'phone');
if(solo&&location.hash==='#poruchy'){page='cases';detail=''}
 if(solo&&location.hash==='#zpravy'){page='pings';detail=''}
 if(solo&&/^#zprava-(ph|orp)$/.test(location.hash)){
  const topic=location.hash.split('-')[1];
  if(hasStory(topic)){page='issue';detail=labelFor(topic);if(detail===topic&&s.events[topic].story.step==='ping-'+topic)s.events[topic].story.step='ask-'+topic}
  else {page='alerts';detail=''}
 }
render();
})();
