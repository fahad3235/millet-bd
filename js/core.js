"use strict";
/* Millet BD core: data + pure functions. No network, no secrets.
   Facts are source-labelled; planner/nutrition outputs are estimates. */
const TYPES = [
  { id:"cheena", en:"Proso millet", bn:"চিনা", sci:"Panicum miliaceum",
    variety:"BARI Cheena-1 (Tushar), released 1990", days:[90,95], yieldTHa:[2.5,3.0],
    seedKgHa:10, kcal:356, protein:12.0, fibre:8.5,
    noteEn:"The only released cheena cultivar in Bangladesh; short-season char and marginal-land crop.",
    noteBn:"বাংলাদেশে ছাড়া একমাত্র চিনা জাত; চর ও প্রান্তিক জমির স্বল্পমেয়াদি ফসল।",
    src:"Heliyon 2023 (Kheya et al.)" },
  { id:"kaon", en:"Foxtail millet", bn:"কাউন", sci:"Setaria italica",
    variety:"Titas, BARI Kaon-2, BARI Kaon-3 (dwarf, 2001), BARI Kaon-4 (2019)", days:[108,125], yieldTHa:[2.5,4.0],
    seedKgHa:8, kcal:331, protein:12.3, fibre:8.0,
    noteEn:"Four BARI kaon cultivars; BARI Kaon-4 matures in about 108 days at 3.5–4.0 t/ha in trials.",
    noteBn:"বারির চারটি কাউন জাত; বারি কাউন-৪ প্রায় ১০৮ দিনে পরীক্ষায় ৩.৫–৪.০ টন/হেক্টর দেয়।",
    src:"Heliyon 2023 (Kheya et al.)" },
  { id:"bajra", en:"Pearl millet", bn:"বাজরা", sci:"Pennisetum glaucum",
    variety:"No released BARI cultivar; only 2 germplasm accessions conserved", days:[80,95], yieldTHa:[1.0,1.5],
    seedKgHa:5, kcal:361, protein:11.0, fibre:8.5,
    noteEn:"Drought-hardy Sahara/West-Africa staple; in Bangladesh it fell out of cultivation after 2018 (28.7 ha, 38 t).",
    noteBn:"খরা-সহিষ্ণু সাহারা/পশ্চিম আফ্রিকার প্রধান খাদ্য; বাংলাদেশে ২০১৮-র পর (২৮.৭ হেক্টর, ৩৮ টন) চাষ বন্ধ হয়ে যায়।",
    src:"IntechOpen 2021, BBS data" },
  { id:"raghi", en:"Finger millet", bn:"রাগি", sci:"Eleusine coracana",
    variety:"BARI Raghi-1, released 2021", days:[126,139], yieldTHa:[2.0,3.0],
    seedKgHa:8, kcal:328, protein:7.3, fibre:3.6,
    noteEn:"Grown on a very limited area around Kushtia and Rajshahi; calcium-rich small grain.",
    noteBn:"কুষ্টিয়া ও রাজশাহীর আশেপাশে খুব সীমিত এলাকায় চাষ হয়; ক্যালসিয়াম-সমৃদ্ধ ছোট দানা।",
    src:"Heliyon 2023; IntechOpen 2021" },
];
const FACTS = [
  { en:"Rice takes over 96% of Bangladesh's cereal land; millets are minor cereals beside maize, wheat and barley.", bn:"বাংলাদেশের দানাশস্যের জমির ৯৬%-এর বেশি ধান; ভুট্টা, গম ও যবের পাশে মিলেট ক্ষুদ্র দানাশস্য।", src:"IntechOpen 2021" },
  { en:"Cheena + kaon covered 809.72 ha and produced about 1,000 t in 2018–19, down from 1,770 ha / 1,466 t in 2007–08.", bn:"২০১৮–১৯-এ চিনা+কাউন ৮০৯.৭২ হেক্টরে প্রায় ১,০০০ টন; ২০০৭–০৮-এ ছিল ১,৭৭০ হেক্টর / ১,৪৬৬ টন।", src:"BBS via IntechOpen 2021" },
  { en:"Bajra shrank to 28.7 ha / 38 t in 2018 and went completely out of cultivation the next year; only 2 accessions sit in BARI's gene bank.", bn:"বাজরা ২০১৮-তে ২৮.৭ হেক্টর / ৩৮ টনে নেমে পরের বছর চাষ থেকে পুরোপুরি হারিয়ে যায়; বারির জিন ব্যাংকে মাত্র ২টি নমুনা আছে।", src:"IntechOpen 2021" },
  { en:"BARI keeps 515 foxtail (kaon) and 197 proso (cheena) germplasm accessions — a deep reserve for breeding.", bn:"বারিতে ৫১৫টি কাউন ও ১৯৭টি চিনা জার্মপ্লাজম নমুনা সংরক্ষিত — প্রজননের গভীর ভাণ্ডার।", src:"Heliyon 2023" },
  { en:"Cheena and kaon grow mainly in the north, north-west and central river chars of the Padma, Jamuna and Meghna, on poor marginal land with little input.", bn:"চিনা ও কাউন মূলত উত্তর, উত্তর-পশ্চিম ও মধ্যাঞ্চলের পদ্মা, যমুনা ও মেঘনার চরে, কম উপকরণে প্রান্তিক জমিতে হয়।", src:"Heliyon 2023; ASRJ 2021" },
  { en:"Farm yields are often only 400–1,500 kg/ha, yet smallholders (0.2–0.8 ha) grow minor cereals for quick profit in a short season.", bn:"খামারে ফলন প্রায়ই মাত্র ৪০০–১,৫০০ কেজি/হেক্টর, তবু ক্ষুদ্র চাষি (০.২–০.৮ হেক্টর) স্বল্প মৌসুমে দ্রুত লাভের জন্য এগুলো চাষ করেন।", src:"ASRJ 2021 (Biswas et al.)" },
  { en:"In a 2025 Kotalipara (Gopalganj) trial, BARI Kaon-2 gave the highest grain yield: 2.79 t/ha, with 8.51 t/ha total biomass.", bn:"২০২৫-এ কোটালিপাড়া (গোপালগঞ্জ) পরীক্ষায় বারি কাউন-২ সর্বোচ্চ দানা ফলন দেয়: ২.৭৯ টন/হেক্টর, মোট বায়োমাস ৮.৫১ টন/হেক্টর।", src:"J. Sci. Reports 2025" },
  { en:"The UN declared 2023 the International Year of Millets to revive these climate-resilient, nutrient-dense grains.", bn:"জাতিসংঘ ২০২৩-কে আন্তর্জাতিক মিলেট বর্ষ ঘোষণা করে এই জলবায়ু-সহিষ্ণু, পুষ্টিসমৃদ্ধ দানা ফিরিয়ে আনতে।", src:"UN / FAO IYM 2023" },
];
const USES = [
  { en:"Kaon payesh — foxtail millet cooked in milk with date jaggery, a winter charland sweet.", bn:"কাউনের পায়েস — দুধ ও খেজুরের গুড়ে রান্না, শীতের চরাঞ্চলের মিষ্টি।" },
  { en:"Cheena bhat — proso millet steamed like rice, eaten with dal and greens.", bn:"চিনার ভাত — ভাতের মতো সেদ্ধ, ডাল ও শাকের সঙ্গে খাওয়া হয়।" },
  { en:"Millet khichuri — cheena or kaon with lentils, vegetables and mustard oil.", bn:"মিলেট খিচুড়ি — চিনা বা কাউন, ডাল, সবজি ও সরিষার তেল দিয়ে।" },
  { en:"Bajra roti — pearl millet flatbread, the classic dryland bread of western India and the Sahel.", bn:"বাজরার রুটি — শুষ্ক অঞ্চলের ক্লাসিক রুটি, পশ্চিম ভারত ও সাহেল অঞ্চলের।" },
  { en:"Raghi porridge — finger millet flour whisked into a calcium-rich morning porridge.", bn:"রাগির জাউ — ক্যালসিয়াম-সমৃদ্ধ সকালের জাউ, রাগির আটা দিয়ে।" },
  { en:"Millet flour mix — blend 20–30% millet flour into atta for fibre; millets are naturally gluten-free.", bn:"মিলেট আটার মিশ্রণ — আটায় ২০–৩০% মিলেট আটা মেশালে আঁশ বাড়ে; মিলেট স্বভাবতই গ্লুটেন-মুক্ত।" },
];
const QUIZ = [
  { qEn:"What is kaon in English?", qBn:"কাউনকে ইংরেজিতে কী বলে?", opts:["Foxtail millet","Pearl millet","Proso millet","Finger millet"], a:0 },
  { qEn:"Which millet went out of cultivation in Bangladesh after 2018?", qBn:"২০১৮-র পর বাংলাদেশে কোন মিলেটের চাষ বন্ধ হয়ে যায়?", opts:["Cheena","Kaon","Bajra","Raghi"], a:2 },
  { qEn:"BARI Cheena-1 is also known as…", qBn:"বারি চিনা-১-এর আরেক নাম…", opts:["Titas","Tushar","Raghi-1","Kaon-4"], a:1 },
  { qEn:"How many kaon accessions does BARI conserve?", qBn:"বারিতে কতটি কাউন নমুনা সংরক্ষিত?", opts:["197","2","515","100"], a:2 },
  { qEn:"Cheena + kaon area in 2018–19 was about…", qBn:"২০১৮–১৯-এ চিনা+কাউনের জমি ছিল প্রায়…", opts:["810 ha","8,100 ha","81,000 ha","81 ha"], a:0 },
  { qEn:"Which variety won the 2025 Kotalipara trial at 2.79 t/ha?", qBn:"২০২৫-এর কোটালিপাড়া পরীক্ষায় ২.৭৯ টন/হেক্টরে জেতে কোন জাত?", opts:["BARI Kaon-4","Titas","BARI Kaon-3","BARI Kaon-2"], a:3 },
  { qEn:"The UN International Year of Millets was…", qBn:"জাতিসংঘের আন্তর্জাতিক মিলেট বর্ষ ছিল…", opts:["2020","2023","2016","2026"], a:1 },
  { qEn:"Millets in Bangladesh grow mainly on…", qBn:"বাংলাদেশে মিলেট মূলত হয়…", opts:["Irrigated boro land","Tea gardens","River chars and marginal land","Mangrove forest"], a:2 },
];
const DECIMAL_PER_HA = 247.105;
function bnDigits(s){ return String(s).replace(/[0-9]/g, d => "০১২৩৪৫৬৭৮৯"[+d]); }
function fmt(n, lang, dp=1){ const s = Number(n).toLocaleString("en-US",{minimumFractionDigits:dp,maximumFractionDigits:dp}); return lang==="bn" ? bnDigits(s) : s; }
function typeById(id){ return TYPES.find(t=>t.id===id) || null; }
function planMillet(id, decimal){
  const t = typeById(id);
  if(!t) return { ok:false, error:"unknown-type" };
  const d = Number(decimal);
  if(!Number.isFinite(d) || d<=0 || d>100000) return { ok:false, error:"bad-area" };
  const ha = d / DECIMAL_PER_HA;
  return { ok:true, ha, seedKg: ha*t.seedKgHa,
    yieldLowKg: ha*t.yieldTHa[0]*1000, yieldHighKg: ha*t.yieldTHa[1]*1000,
    farmLowKg: ha*400, farmHighKg: ha*1500, days:t.days };
}
function nutrition(id, grams){
  const t = typeById(id);
  if(!t) return { ok:false, error:"unknown-type" };
  const g = Number(grams);
  if(!Number.isFinite(g) || g<=0 || g>5000) return { ok:false, error:"bad-grams" };
  return { ok:true, kcal: t.kcal*g/100, protein: t.protein*g/100, fibre: t.fibre*g/100 };
}
function searchTypes(q){
  const s = String(q||"").trim().toLowerCase();
  if(!s) return TYPES.slice();
  return TYPES.filter(t => [t.en,t.bn,t.sci,t.variety,t.id].join(" ").toLowerCase().includes(s));
}
function validateLog(e, today){
  if(!e || !typeById(e.type)) return { ok:false, error:"bad-type" };
  const kg = Number(e.kg);
  if(!Number.isFinite(kg) || kg<=0 || kg>100000) return { ok:false, error:"bad-kg" };
  if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||"")) return { ok:false, error:"bad-date" };
  if(today && e.date > today) return { ok:false, error:"future-date" };
  return { ok:true, entry:{ type:e.type, kg, date:e.date, note:String(e.note||"").slice(0,120) } };
}
function quizScore(answers){
  if(!Array.isArray(answers) || answers.length!==QUIZ.length) return { ok:false, error:"bad-answers" };
  let score=0; answers.forEach((a,i)=>{ if(a===QUIZ[i].a) score++; });
  return { ok:true, score, total:QUIZ.length };
}
function validateImport(obj){
  if(!obj || typeof obj!=="object" || obj.app!=="millet-bd" || !Array.isArray(obj.log)) return { ok:false, error:"bad-file" };
  const log=[];
  for(const e of obj.log){ const v=validateLog(e); if(!v.ok) return { ok:false, error:"bad-entry" }; log.push(v.entry); }
  return { ok:true, log, favs:Array.isArray(obj.favs)?obj.favs.filter(id=>typeById(id)):[] };
}
if (typeof module!=="undefined") module.exports={TYPES,FACTS,USES,QUIZ,DECIMAL_PER_HA,bnDigits,fmt,typeById,planMillet,nutrition,searchTypes,validateLog,quizScore,validateImport};
