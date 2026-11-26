function m(e,o="doodleland-masterpiece.png"){if(!e)return;const t=document.createElement("a");t.href=e,t.download=o.endsWith(".png")?o:`${o}.png`,document.body.appendChild(t),t.click(),document.body.removeChild(t)}function P(e,o="My DoodleLand Masterpiece"){if(!e)return;const t=window.open("","_blank","width=900,height=700");if(!t){window.print();return}const n=String(o).replace(/[<>]/g,"");t.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>${n} - DoodleLand</title>
        <style>
          body {
            margin: 0;
            padding: 24px;
            font-family: 'Nunito', Arial, sans-serif;
            text-align: center;
            background: #fff;
            color: #34304B;
          }
          h1 {
            margin: 0 0 16px;
            font-size: 24px;
          }
          img {
            max-width: 100%;
            max-height: 82vh;
            border: 4px solid #34304B;
            border-radius: 16px;
          }
          p {
            margin-top: 12px;
            font-size: 13px;
            color: #6b6588;
          }
        </style>
      </head>
      <body>
        <h1>${n}</h1>
        <img src="${e}" alt="${n}" />
        <p>Created in DoodleLand – Imagine It. Draw It. Color It. Make It Magical!</p>
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.focus();
              window.print();
            }, 250);
          };
        <\/script>
      </body>
    </html>
  `),t.document.close()}const p="DoodleLandDB",F=1,l="artworks",w="doodleland_artworks_fallback",f="doodleland_samples_seeded_v1";function s(){return new Promise((e,o)=>{if(typeof window>"u"||!window.indexedDB){o(new Error("IndexedDB not supported"));return}try{const t=window.indexedDB.open(p,F);t.onupgradeneeded=n=>{const a=n.target.result;a.objectStoreNames.contains(l)||a.createObjectStore(l,{keyPath:"id"}).createIndex("updatedAt","updatedAt",{unique:!1})},t.onsuccess=()=>e(t.result),t.onerror=()=>o(t.error||new Error("IndexedDB error"))}catch(t){o(t)}})}function h(e){if(typeof document>"u")return"";const o=document.createElement("canvas");o.width=640,o.height=440;const t=o.getContext("2d");if(!t)return"";if(t.fillStyle="#FFFFFF",t.fillRect(0,0,o.width,o.height),e==="rainbow"){t.fillStyle="#E8F7FF",t.fillRect(0,0,640,320),t.fillStyle="#71E6B5",t.fillRect(0,310,640,130),["#FF75B5","#FF9857","#FFD84D","#71E6B5","#60C9FF","#8457FF"].forEach((i,r)=>{t.beginPath(),t.arc(320,320,210-r*20,Math.PI,0),t.strokeStyle=i,t.lineWidth=20,t.stroke()}),t.fillStyle="#FFD84D",t.beginPath(),t.arc(105,90,42,0,Math.PI*2),t.fill(),t.fillStyle="#34304B",t.beginPath(),t.arc(92,85,4,0,Math.PI*2),t.arc(118,85,4,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(105,92,14,.1*Math.PI,.9*Math.PI),t.strokeStyle="#34304B",t.lineWidth=3,t.stroke();const a=(i,r)=>{t.fillStyle="#FFFFFF",t.beginPath(),t.arc(i,r,26,0,Math.PI*2),t.arc(i+26,r-8,30,0,Math.PI*2),t.arc(i+54,r,24,0,Math.PI*2),t.fill()};a(110,312),a(450,312)}else if(e==="dino"){t.fillStyle="#FFF9ED",t.fillRect(0,0,640,440),t.fillStyle="#71E6B5",t.strokeStyle="#34304B",t.lineWidth=6,t.beginPath(),t.ellipse(300,270,95,65,0,0,Math.PI*2),t.fill(),t.stroke(),t.beginPath(),t.arc(395,165,48,0,Math.PI*2),t.fill(),t.stroke();const n=["#FF75B5","#FFD84D","#60C9FF","#FF9857"];[[230,210],[265,198],[305,198],[345,212]].forEach(([a,i],r)=>{t.fillStyle=n[r],t.beginPath(),t.moveTo(a-14,i+12),t.lineTo(a,i-18),t.lineTo(a+14,i+12),t.closePath(),t.fill(),t.stroke()}),t.fillStyle="#34304B",t.beginPath(),t.arc(410,155,6,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(405,172,16,.1*Math.PI,.85*Math.PI),t.stroke(),t.fillStyle="#FFD84D",[[140,110],[510,115],[160,340],[500,320]].forEach(([a,i])=>{t.beginPath(),t.arc(a,i,12,0,Math.PI*2),t.fill()})}else t.fillStyle="#2B244D",t.fillRect(0,0,640,440),t.fillStyle="#FFD84D",[[80,70],[160,140],[520,90],[480,260],[120,320],[550,350]].forEach(([n,a])=>{t.beginPath(),t.arc(n,a,5,0,Math.PI*2),t.fill()}),t.fillStyle="#60C9FF",t.beginPath(),t.arc(140,220,46,0,Math.PI*2),t.fill(),t.strokeStyle="#FF75B5",t.lineWidth=8,t.beginPath(),t.ellipse(140,220,72,18,-.3,0,Math.PI*2),t.stroke(),t.fillStyle="#FFFFFF",t.beginPath(),t.ellipse(340,210,46,95,.25,0,Math.PI*2),t.fill(),t.fillStyle="#FF75B5",t.beginPath(),t.arc(360,126,26,0,Math.PI*2),t.fill(),t.fillStyle="#FFD84D",t.beginPath(),t.arc(342,195,20,0,Math.PI*2),t.fill(),t.fillStyle="#FF9857",t.beginPath(),t.moveTo(295,290),t.lineTo(270,360),t.lineTo(328,308),t.closePath(),t.fill();return o.toDataURL("image/png")}function c(){try{const e=localStorage.getItem(w);return e?JSON.parse(e):[]}catch{return[]}}function g(e){try{localStorage.setItem(w,JSON.stringify(e))}catch{}}async function u(){try{const e=await s();return(await new Promise((t,n)=>{const r=e.transaction(l,"readonly").objectStore(l).getAll();r.onsuccess=()=>t(r.result||[]),r.onerror=()=>n(r.error)})).sort((t,n)=>new Date(n.updatedAt)-new Date(t.updatedAt))}catch{return c().sort((o,t)=>new Date(t.updatedAt)-new Date(o.updatedAt))}}async function b(e){try{const o=await s();return await new Promise((t,n)=>{const r=o.transaction(l,"readonly").objectStore(l).get(e);r.onsuccess=()=>t(r.result||null),r.onerror=()=>n(r.error)})}catch{return c().find(o=>o.id===e)||null}}async function y(e){const o=new Date().toISOString(),t={id:e.id||`art_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,title:(e.title||"My Magical Artwork").trim(),dataUrl:e.dataUrl,mode:e.mode||"draw",createdAt:e.createdAt||o,updatedAt:o};try{const n=await s();return await new Promise((a,i)=>{const d=n.transaction(l,"readwrite").objectStore(l).put(t);d.onsuccess=()=>a(),d.onerror=()=>i(d.error)}),t}catch{const n=c().filter(a=>a.id!==t.id);return n.unshift(t),g(n.slice(0,30)),t}}async function D(e){try{const o=await s();await new Promise((t,n)=>{const r=o.transaction(l,"readwrite").objectStore(l).delete(e);r.onsuccess=()=>t(),r.onerror=()=>n(r.error)})}catch{const o=c().filter(t=>t.id!==e);g(o)}}async function I(){try{if(localStorage.getItem(f)==="true")return await u();const e=await u();if(e.length>0)return localStorage.setItem(f,"true"),e;const o=[{id:"sample_rainbow_sky",title:"Sunny Rainbow Meadow",mode:"draw",dataUrl:h("rainbow"),createdAt:new Date(Date.now()-864e5*2).toISOString()},{id:"sample_happy_dino",title:"Dino Friend Painting",mode:"draw",dataUrl:h("dino"),createdAt:new Date(Date.now()-864e5).toISOString()},{id:"sample_space_rocket",title:"Rocket to the Stars",mode:"magic-paint",dataUrl:h("space"),createdAt:new Date(Date.now()-36e5*5).toISOString()}];for(const t of o)await y(t);return localStorage.setItem(f,"true"),await u()}catch{return[]}}export{I as a,u as b,D as c,m as d,b as g,P as p,y as s};
