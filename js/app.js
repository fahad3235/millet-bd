"use strict";
const $=s=>document.querySelector(s);
let lang=localStorage.getItem("millet-lang")||"en";
let tab="guide";
let favs=JSON.parse(localStorage.getItem("millet-favs")||"[]");
let log=JSON.parse(localStorage.getItem("millet-log")||"[]");
let best=+(localStorage.getItem("millet-best")||0);
const T={
 en:{sub:"Cheena, kaon, bajra & raghi — Bangladesh's small grains, offline.",tabs:["Guide","Types","Plan","Kitchen","Log","Quiz","Data"],
  foot:"Sources: BBS, BARI, Heliyon 2023, IntechOpen 2021, ASRJ 2021, J. Sci. Reports 2025, UN IYM 2023. Planner & nutrition figures are estimates, not medical or agronomic advice. No network requests; data stays on this device.",
  search:"Search cheena, kaon, bajra, raghi…",type:"Millet type",area:"Land (decimal / শতক)",plan:"Plan sowing",grams:"Dry grain (grams)",calc:"Calculate",
  est:"Estimate only",seed:"Seed needed",trial:"Trial yield range",farm:"Typical farm yield range",days:"Days to harvest",ha:"hectare",
  invalid:"Please check your inputs — values must be positive and in range.",kg:"Harvest (kg)",date:"Date",note:"Note (optional)",add:"Add to log",
  total:"Total logged",emptyLog:"No harvest logged yet.",del:"Delete",submit:"Submit quiz",best:"Best score",score:"Your score",
  exp:"Export JSON",imp:"Import JSON",erase:"Erase all data",done:"Done.",badFile:"That file is not a valid Millet BD export.",
  variety:"Varieties",yield:"Trial yield",kcal:"Energy",protein:"Protein",fibre:"Fibre"},
 bn:{sub:"চিনা, কাউন, বাজরা ও রাগি — বাংলাদেশের ছোট দানা, অফলাইন।",tabs:["গাইড","প্রকার","পরিকল্পনা","রান্নাঘর","লগ","কুইজ","ডেটা"],
  foot:"উৎস: বিবিএস, বারি, Heliyon 2023, IntechOpen 2021, ASRJ 2021, J. Sci. Reports 2025, UN IYM 2023। পরিকল্পনা ও পুষ্টির সংখ্যা আনুমানিক, চিকিৎসা বা কৃষি পরামর্শ নয়। কোনো নেটওয়ার্ক অনুরোধ নেই; ডেটা এই ডিভাইসেই থাকে।",
  search:"চিনা, কাউন, বাজরা, রাগি খুঁজুন…",type:"মিলেটের প্রকার",area:"জমি (শতক / decimal)",plan:"বপনের পরিকল্পনা",grams:"শুকনো দানা (গ্রাম)",calc:"হিসাব করুন",
  est:"শুধু আনুমানিক",seed:"বীজ লাগবে",trial:"পরীক্ষার ফলনের পরিসর",farm:"সাধারণ খামার ফলনের পরিসর",days:"ফসল তোলা পর্যন্ত দিন",ha:"হেক্টর",
  invalid:"ইনপুট যাচাই করুন — মান ধনাত্মক ও সীমার মধ্যে হতে হবে।",kg:"ফসল (কেজি)",date:"তারিখ",note:"নোট (ঐচ্ছিক)",add:"লগে যোগ করুন",
  total:"মোট লগ করা",emptyLog:"এখনো কোনো ফসল লগ হয়নি।",del:"মুছুন",submit:"কুইজ জমা দিন",best:"সেরা স্কোর",score:"আপনার স্কোর",
  exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব ডেটা মুছুন",done:"হয়ে গেছে।",badFile:"এই ফাইলটি বৈধ Millet BD রপ্তানি নয়।",
  variety:"জাত",yield:"পরীক্ষার ফলন",kcal:"শক্তি",protein:"প্রোটিন",fibre:"আঁশ"}
};
const t=()=>T[lang], esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const typeOpts=sel=>TYPES.map(x=>`<option value="${x.id}"${x.id===sel?" selected":""}>${lang==="bn"?x.bn:x.en} (${x.sci})</option>`).join("");
function render(){
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("#subtitle").textContent=t().sub; $("#foot").textContent=t().foot;
 $("#langBtn").textContent=lang==="bn"?"English":"বাংলা";
 const ids=["guide","types","plan","kitchen","log","quiz","data"];
 $("#tabs").innerHTML=ids.map((id,i)=>`<button data-tab="${id}" class="${id===tab?"active":""}">${t().tabs[i]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
 ({guide:vGuide,types:vTypes,plan:vPlan,kitchen:vKitchen,log:vLog,quiz:vQuiz,data:vData})[tab]();
}
function vGuide(){ $("#app").innerHTML=`<div class="grid">${FACTS.map(f=>`<article class="card"><p>${esc(lang==="bn"?f.bn:f.en)}</p><p class="src">${esc(f.src)}</p></article>`).join("")}</div>`; }
function vTypes(){
 $("#app").innerHTML=`<input id="q" type="search" placeholder="${t().search}" aria-label="search"><div class="grid" id="typeGrid" style="margin-top:14px"></div>`;
 const draw=()=>{ const list=searchTypes($("#q").value);
  $("#typeGrid").innerHTML=list.length?list.map(x=>`<article class="card"><button class="fav" data-fav="${x.id}" aria-label="favourite">${favs.includes(x.id)?"★":"☆"}</button>
   <h3>${lang==="bn"?x.bn:x.en} · <i>${x.sci}</i></h3><p>${esc(lang==="bn"?x.noteBn:x.noteEn)}</p>
   <p><b>${t().variety}:</b> ${esc(x.variety)}</p><p><b>${t().yield}:</b> ${fmt(x.yieldTHa[0],lang)}–${fmt(x.yieldTHa[1],lang)} t/ha · <b>${t().days}:</b> ${fmt(x.days[0],lang,0)}–${fmt(x.days[1],lang,0)}</p>
   <p class="src">${esc(x.src)}</p></article>`).join(""):`<p class="empty">—</p>`;
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;favs=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];localStorage.setItem("millet-favs",JSON.stringify(favs));draw();});};
 $("#q").oninput=draw; draw();
}
function vPlan(){
 $("#app").innerHTML=`<div class="card"><label>${t().type}</label><select id="pType">${typeOpts("kaon")}</select>
 <label>${t().area}</label><input id="pArea" type="number" min="0" step="any" value="33">
 <button class="act" id="pBtn">${t().plan}</button><div class="out" id="pOut"></div></div>`;
 const run=()=>{ const r=planMillet($("#pType").value,$("#pArea").value);
  $("#pOut").innerHTML=r.ok?`${fmt(r.ha,lang,3)} ${t().ha}<br><b>${t().seed}:</b> ${fmt(r.seedKg,lang,2)} kg<br><b>${t().trial}:</b> ${fmt(r.yieldLowKg,lang,0)}–${fmt(r.yieldHighKg,lang,0)} kg<br><b>${t().farm}:</b> ${fmt(r.farmLowKg,lang,0)}–${fmt(r.farmHighKg,lang,0)} kg<br><b>${t().days}:</b> ${fmt(r.days[0],lang,0)}–${fmt(r.days[1],lang,0)}<br><span class="src">${t().est}</span>`:t().invalid; };
 $("#pBtn").onclick=run; run();
}
function vKitchen(){
 $("#app").innerHTML=`<div class="grid">${USES.map(u=>`<article class="card"><p>${esc(lang==="bn"?u.bn:u.en)}</p></article>`).join("")}</div>
 <div class="card" style="margin-top:14px"><label>${t().type}</label><select id="nType">${typeOpts("kaon")}</select>
 <label>${t().grams}</label><input id="nG" type="number" min="0" step="any" value="60">
 <button class="act" id="nBtn">${t().calc}</button><div class="out" id="nOut"></div></div>`;
 const run=()=>{ const r=nutrition($("#nType").value,$("#nG").value);
  $("#nOut").innerHTML=r.ok?`<b>${t().kcal}:</b> ${fmt(r.kcal,lang,0)} kcal · <b>${t().protein}:</b> ${fmt(r.protein,lang,1)} g · <b>${t().fibre}:</b> ${fmt(r.fibre,lang,1)} g<br><span class="src">${t().est}</span>`:t().invalid; };
 $("#nBtn").onclick=run; run();
}
function vLog(){
 const total=log.reduce((s,e)=>s+e.kg,0);
 $("#app").innerHTML=`<div class="card"><label>${t().type}</label><select id="lType">${typeOpts("kaon")}</select>
 <label>${t().kg}</label><input id="lKg" type="number" min="0" step="any">
 <label>${t().date}</label><input id="lDate" type="date">
 <label>${t().note}</label><input id="lNote" type="text" maxlength="120">
 <button class="act" id="lBtn">${t().add}</button><div class="out" id="lOut"></div></div>
 <p><b>${t().total}:</b> ${fmt(total,lang,1)} kg</p>
 ${log.length?`<table><tr><th>${t().date}</th><th>${t().type}</th><th>kg</th><th>${t().note}</th><th></th></tr>${log.map((e,i)=>`<tr><td>${esc(e.date)}</td><td>${esc(lang==="bn"?typeById(e.type).bn:typeById(e.type).en)}</td><td>${fmt(e.kg,lang,1)}</td><td>${esc(e.note)}</td><td><button data-del="${i}">${t().del}</button></td></tr>`).join("")}</table>`:`<p class="empty">${t().emptyLog}</p>`}`;
 $("#lBtn").onclick=()=>{ const today=new Date().toISOString().slice(0,10);
  const v=validateLog({type:$("#lType").value,kg:$("#lKg").value,date:$("#lDate").value,note:$("#lNote").value},today);
  if(!v.ok){$("#lOut").textContent=t().invalid;return;}
  log.push(v.entry);localStorage.setItem("millet-log",JSON.stringify(log));render(); };
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(+b.dataset.del,1);localStorage.setItem("millet-log",JSON.stringify(log));render();});
}
function vQuiz(){
 $("#app").innerHTML=`<p><b>${t().best}:</b> ${fmt(best,lang,0)}/${fmt(QUIZ.length,lang,0)}</p>`+
  QUIZ.map((q,i)=>`<div class="quiz-q card"><p><b>${fmt(i+1,lang,0)}.</b> ${esc(lang==="bn"?q.qBn:q.qEn)}</p>${q.opts.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}</div>`).join("")+
  `<button class="act" id="qBtn">${t().submit}</button><div class="out" id="qOut"></div>`;
 $("#qBtn").onclick=()=>{ const ans=QUIZ.map((_,i)=>{const s=document.querySelector(`input[name=q${i}]:checked`);return s?+s.value:-1;});
  const r=quizScore(ans); if(r.score>best){best=r.score;localStorage.setItem("millet-best",String(best));}
  $("#qOut").textContent=`${t().score}: ${fmt(r.score,lang,0)}/${fmt(r.total,lang,0)}`; };
}
function vData(){
 $("#app").innerHTML=`<div class="card"><button class="act" id="dExp">${t().exp}</button>
 <label>${t().imp}</label><input id="dFile" type="file" accept="application/json">
 <button class="ghost" id="dErase">${t().erase}</button><div class="out" id="dOut"></div></div>`;
 $("#dExp").onclick=()=>{ const blob=new Blob([JSON.stringify({app:"millet-bd",log,favs},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="millet-bd.json";a.click();URL.revokeObjectURL(a.href); };
 $("#dFile").onchange=async e=>{ try{ const obj=JSON.parse(await e.target.files[0].text()); const v=validateImport(obj);
   if(!v.ok){$("#dOut").textContent=t().badFile;return;}
   log=v.log;favs=v.favs;localStorage.setItem("millet-log",JSON.stringify(log));localStorage.setItem("millet-favs",JSON.stringify(favs));
   $("#dOut").textContent=t().done; }catch{ $("#dOut").textContent=t().badFile; } };
 $("#dErase").onclick=()=>{ log=[];favs=[];best=0;["millet-log","millet-favs","millet-best"].forEach(k=>localStorage.removeItem(k));$("#dOut").textContent=t().done; };
}
$("#langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("millet-lang",lang);render();};
render();
