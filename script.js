/* ===== DISPONIBILIDAD: edita aquí fechas y horas ===== */
const FECHAS = ["2026-06-12","2026-06-13","2026-06-14","2026-06-19","2026-06-20","2026-06-21"];
const HORAS  = ["19:30","20:00","20:30","21:00"];
const MAX_PERSONAS = 10;
const EMAIL_NEGOCIO = "biznagasunset@gmail.com";
/* ===================================================== */

const T={en:{kicker:"El Palo Beach · Málaga",heroTitle:"Málaga's most authentic sunset, on the sand with your people",
heroText:"You arrive at the beach and everything is ready: blankets, candles, music, Málaga wine and a board with the best of our land. As the sun sets over the Mediterranean, our photographer captures the moment so you take the memory home.",
heroText2:"Perfect if you're visiting Málaga or have something to celebrate: birthdays, anniversaries, proposals, hen & stag parties or simply a different evening.",
pk1:"🌅 Sunset by the sea",pk2:"🍷 Flavours of Málaga",pk3:"📸 Photographer included",pk4:"✨ We set it all up",heroBtn:"Choose your picnic",
s1:"Choose your experience",pp:"/ person",wine:"Málaga wine",board:"Málaga tasting board",dStd:"Decoration: blankets, candles and music",
photo:"Photo session: 10 digital photos + 1 printed polaroid",cava:"Málaga sparkling wine (cava style)",heart:"Heart-shaped palmera pastry",
dLove:"Decoration: blankets, candles, flowers, balloons and music",mosc:"Sweet Moscatel wine",sweet:"Typical Málaga sweets (Loca and Palmera)",
dCel:"Decoration: blankets, candles, cake candles, balloons and music",paint:"Painting kit and canvas",
rules:"Wine: 1 bottle per 2 guests · Board: 1 per 2-3 guests · Photo session: per group · Everything else: per person.",
s2:"Guests, date & time",people:"Guests",date:"Date",time:"Time",sum:"Your booking summary",
pay:"💶 Pay in cash or Bizum on the day of the experience. Nothing is charged now.",name:"Name",notes:"Occasion or request (optional)",
notesPh:"Birthday, proposal, allergies…",book:"Book now",sending:"Sending…",ok:"Booking request sent! Check your email — we'll confirm shortly.",
err:"Something went wrong. Please email us at "+EMAIL_NEGOCIO,persons:"guests",bottles:"bottle(s)",boards:"board(s)",group:"for the group",each:"per person"}};
let lang="es";const ES={};
document.querySelectorAll("[data-i18n]").forEach(e=>{if(!ES[e.dataset.i18n])ES[e.dataset.i18n]=e.textContent});
ES.notesPh=document.getElementById("notes").placeholder;
Object.assign(ES,{sending:"Enviando…",ok:"¡Solicitud enviada! Revisa tu email, te confirmamos en breve.",err:"Algo ha fallado. Escríbenos a "+EMAIL_NEGOCIO,persons:"personas",bottles:"botella(s)",boards:"tabla(s)",group:"para el grupo",each:"por persona"});
T.es=ES;const t=k=>T[lang][k]||k;const $=id=>document.getElementById(id);

function setLang(l){lang=l;document.documentElement.lang=l;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
 document.querySelectorAll("[data-i18n-ph]").forEach(e=>e.placeholder=t(e.dataset.i18nPh));
 document.querySelectorAll("[data-setlang]").forEach(b=>b.classList.toggle("active",b.dataset.setlang===l));
 fillDates();update();}
document.querySelectorAll("[data-setlang]").forEach(b=>b.onclick=()=>setLang(b.dataset.setlang));

for(let i=1;i<=MAX_PERSONAS;i++)$("people").add(new Option(i,i,false,i===2));
HORAS.forEach(h=>$("time").add(new Option(h,h)));
function fillDates(){const v=$("date").value;$("date").innerHTML="";
 FECHAS.forEach(f=>{const d=new Date(f+"T12:00");$("date").add(new Option(d.toLocaleDateString(lang==="es"?"es-ES":"en-GB",{weekday:"long",day:"numeric",month:"long"}),f))});
 if(v)$("date").value=v;}

function data(){
 const r=document.querySelector('input[name="pack"]:checked'),card=r.closest(".option"),n=+$("people").value,p=+r.dataset.price;
 const inc=[...card.querySelectorAll("li")].map(li=>{const k=li.dataset.i18n,x=t(k);
  if(k==="wine")return `${x}: ${Math.ceil(n/2)} ${t("bottles")}`;
  if(k==="board")return `${x}: ${Math.ceil(n/3)} ${t("boards")}`;
  if(k==="photo")return `${x} (${t("group")})`;
  if(k==="mosc"||k==="cava")return x;
  return n>1&&!k.startsWith("d")?`${x} (${t("each")})`:x;});
 return {name:card.querySelector("strong").textContent,n,p,inc,total:n*p,date:$("date").selectedOptions[0]?.text||"",time:$("time").value,notes:$("notes").value};
}
function update(){
 document.querySelectorAll(".option").forEach(o=>o.classList.toggle("selected",o.querySelector("input").checked));
 const d=data();
 $("summary").innerHTML=`<div class="line"><span>${d.name} × ${d.n} ${t("persons")}<small>${d.inc.join(" · ")}</small></span><span>${d.total} €</span></div>
 <div class="line"><span>📅 ${d.date} · ${d.time}</span><span></span></div>`;
 $("total").textContent=d.total+" €";}
document.addEventListener("change",update);

$("form").onsubmit=async e=>{
 e.preventDefault();const d=data(),btn=e.target.querySelector("button"),nm=$("name").value;btn.disabled=true;$("msg").textContent=t("sending");
 const resumen=`${d.name} x ${d.n} personas (${d.p} €/persona)\n`+d.inc.map(i=>`   · ${i}`).join("\n")+
  `\nFecha: ${d.date} - Hora: ${d.time}\nOcasión/petición: ${d.notes||"-"}\nTOTAL: ${d.total} € (pago en efectivo o Bizum el mismo día)`;
 try{const r=await fetch("https://formsubmit.co/ajax/"+EMAIL_NEGOCIO,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
  body:JSON.stringify({_subject:`Nueva reserva Biznaga Sunset - ${d.name} - ${nm} - ${d.date} ${d.time}`,_template:"box",_captcha:"false",
   _autoresponse:(lang==="es"?`¡Gracias ${nm}! Hemos recibido tu solicitud de reserva de Biznaga Sunset. Te confirmaremos muy pronto.\n\n`:`Thank you ${nm}! We've received your Biznaga Sunset booking request. We'll confirm very soon.\n\n`)+resumen,
   nombre:nm,email:$("email").value,idioma:lang,reserva:resumen})});
  const j=await r.json();if(!r.ok||j.success==="false")throw 0;$("msg").textContent=t("ok");e.target.reset();update();
 }catch(_){$("msg").textContent=t("err");}
 btn.disabled=false;};
fillDates();update();
