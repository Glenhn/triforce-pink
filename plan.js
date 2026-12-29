// Programuger tælles i lokale kalenderdage uafhængigt af sommertid.
const WEEKS=26;
const DAY = 86400000, START = Date.UTC(2026,11,28);
const dateAt = (week, offset=0) => new Date(START + (7*(week-1)+offset)*DAY);
const today = () => {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
};
const currentWeek = (day=today()) => Math.min(WEEKS,Math.max(1,1+Math.floor((day-START)/(7*DAY))));
const inSeason = day => day>=START && day<START+WEEKS*7*DAY;
// Planen indekseres fra 1. ISO-ugen følger årets torsdage, også hen over nytår.
function calendarWeek(w){
 const thursday=dateAt(w,3);
 return 1+Math.floor((thursday-Date.UTC(thursday.getUTCFullYear(),0,1))/(7*DAY));
}
const phases=[
 [1,4,'Grundstyrke','Lær bevægelserne. Start let med to vægte på korte ture.'],
 [5,8,'Benstyrke og greb','Byg langsomt flere meter på farmers carry. Hold samme vægt, når turene bliver længere.'],
 [9,13,'Klar til HYROX','Saml turene i længere stræk. Skru ned inden stafetten.'],
 [14,22,'Styrke til 70.3','Start med restitution. Prioritér derefter trækstyrke, hofter og kontrol på ét ben.'],
 [23,26,'Friske ben til Helsingør','Kortere pas og gradvist færre sæt. Ingen tung styrke i løbsugen.']
];
const phase=w=>phases.findIndex(([a,b])=>w>=a&&w<=b);
const light=w=>[4,8,12,18,22].includes(w);
const isSpecial=w=>[13,14,25,26].includes(w);
const races=[[Date.UTC(2027,2,26),'HYROX Copenhagen'],[Date.UTC(2027,5,27),'IRONMAN 70.3 Helsingør']];
const defaultMinutes=w=>w>=23?30:45;
const formatDate = d=>d.toLocaleDateString('da-DK',{timeZone:'UTC',day:'numeric',month:'short'});
const weekDates = w=>formatDate(dateAt(w))+' – '+formatDate(dateAt(w,6));
const pad = n=>String(n).padStart(2,'0');

const carryPlan=['3 × 20 m','4 × 20 m','3 × 30 m','2 × 20 m','3 × 40 m','3 × 50 m','2 × 80 m','2 × 40 m','3 × 60 m','2 × 100 m','1 × 200 m','2 × 30 m'];
const purpose={
 a2:'Cykling og løb · Forlår og baller',a3:'Cykling og løb · Baglår og baller',
 a4:'Løb · Ydersiden af ballerne og stabilitet i hoften',a5:'Løb · Lægstyrke med bøjet knæ',a6:'Svømning · Trækstyrke',
 a7:'Svømning · Ryg og skulderblade',a8:'Svømning · Skulderkontrol',a9:'Cykling · Hofte og ryg',
 a10:'Triatlon · Mave og stabilitet',b3:'Svømning · Øvre ryg og skuldre',
 b5:'Løb · Styrke på ét ben',b6:'Triatlon · Stabilitet og greb',b7:'Løb · Balance og hoftekontrol',
 b8:'Svømning · Armstyrke',b9:'Triatlon · Mave og kontrol af bækkenet',b10:'Triatlon · Mave og stabilitet',
 step:'Løb og cykling · Forlår og baller',hip:'Løb og cykling · Baller og hoftestræk',carry:'HYROX · Greb og stabilitet'
};
function guidance(w){
 if(w===13)return 'HYROX fredag 26. marts. Kun let aktivering mandag. Hold fri fra styrke resten af ugen.';
 if(w===14)return 'Restitution efter HYROX. Mandag er fri. Tag kun det korte, lette pas, hvis benene føles friske.';
 if(w===26)return 'IRONMAN 70.3 Helsingør søndag 27. juni. Begge styrkepas er fri. Følg din triatlonplan.';
 if(w===25)return 'Nedtrapning til Helsingør. Ét kort, let pas mandag og derefter fri fra styrke.';
 if(light(w))return 'Let uge. Sættene er reduceret. Behold 3–4 gode gentagelser i reserve, og spring tilvalg over.';
 if(w>=23)return 'Vælg helst 30 minutter. Ét sæt pr. øvelse og mindst tre gentagelser i reserve frem mod Helsingør.';
 if(w<=2)return 'Start let. Stop med 3–4 gentagelser i reserve, og øv bevægelserne uden at presse tempoet.';
 return 'Behold 2–3 gentagelser i reserve. Skær et bensæt væk, hvis løb eller cykling føles tungere dagen efter.';
}
function presets({w,d,min}){
 if(w===26)return [];
 if(w===14)return d==='a'?[]:[3,10];
 if(w===13||w===25)return d==='a'?[2,6,10]:[];
 if(min===30)return d==='a'?[2,3,6,4,10]:w<=12?[1,6,4,2,9]:[1,6,2,9,10];
 const base=d==='a'?[2,3,4,6,7,10]:w<=12?[1,4,2,3,6,9]:[1,2,3,6,9,10];
 if(light(w)||w>=23)return base;
 return base.concat(d==='a'?(min===45?[5]:[5,8]):min===45?(w<=12?[10]:[7]):(w<=12?[7,10]:[7,4]));
}
const pairs=(w,d)=>d==='a'?[[3,9]]:[[1,5]];
const other = (s,n)=>pairs(s.w,s.d).find(p=>p.includes(n))?.find(k=>k!==n);
const routes={
 a:[['Stang eller håndvægte',2,3],['Håndvægte · gangareal',1],['Bænk og håndvægte',5],['Kabelstation',6,7,8],['Lændebænk',9],['Gulv',4,10]],
 ah:[['Rack og OL-stang',2,3],['Lændebænk',9],['Håndvægte · gangareal',1],['Bænk og håndvægte',6,5,7],['Gulv',8,4,10]],
 b:[['Kasse og bænk',1,6],['Kettlebells · gangareal',4],['Kabelstation',2,3],['Håndvægte',5,7,8],['Gulv',9,10]],
 bh:[['Håndvægte · gangareal',1,5,4],['Bænk og håndvægt',2],['Håndvægte · stående',7,3,8],['Gulv',6,9,10]],
 bs:[['Kasse og bænk',1,6],['Kabelstation',2,3],['Håndvægte',4,5,7,8],['Gulv',9,10]]
};
function itinerary(s){
 return routes[s.d+(s.d==='b'&&s.w>=14&&!s.home?'s':'')+(s.home?'h':'')];
}
function keyFor({w,d},n){
 if(d==='a')return n===1?'b6':'a'+n;
 return ({1:'step',2:'a6',4:w<13?'carry':'b6',6:'hip'})[n]||'b'+n;
}
function doseFor(s,n){
 const {w,home,min}=s,k=keyFor(s,n),c=exercises[k];
 let [qty,rest]=c.dose.split(' · '),note='';
 if(home&&c.local?.[2])qty=c.local[2];
 if(k==='carry'){
  qty=carryPlan[w-1];
  note=light(w)?'Brug lette vægte. Hold grebet afslappet mellem turene.':
   'Start med to ens vægte, du kan bære med stabil holdning. Øg enten vægt eller distance ad gangen. Gentag sidste uges ture, hvis grebet bliver usikkert.';
  if(w===11){rest='Efter behov';note='Prøv kun 200 m samlet ved sikkert greb. Ellers 2 × 100 m eller kortere ture med 60–90 sek. pause.'}
  note+=' Konkurrencemålet er 2 × 16 kg. Vælg lettere vægte efter behov.';
  return {qty,rest,note};
 }
 if(k==='a2'||k==='a3'){
  const sets=!light(w)&&min!==30&&w>=5&&w<=21&&k==='a2'?3:2;
  qty=sets+' × '+(w<=4||w>=15&&w<=17?8:6);
 }
 if(k==='step'){
  qty='2 × '+(w<3?5:w<=8?6:w<=12?8:6)+' pr. ben';
  note=w<=12?'Træner benenes afsæt til slædeskub. Start uden vægt. Pres op med forreste ben, og sænk dig roligt. Se slædeteknik under Stævner.':'Hold bækkenet stabilt og sænk dig roligt. Brug kun vægt, hvis balancen er god.';
 }
 if(k==='a2'&&w<=12)note='Pres med hele foden som forberedelse til slædeskub. Begynd uden ekstra vægt.';
 if(k==='a4')note='Begynd med 8 på hver side. Når hoften bliver liggende stabilt, kan du gradvist øge til 12.';
 if(k==='b9')note='Start med 6 rolige gentagelser. Øg op til 10, når du kan sænke bækkenet uden at bruge fart.';
 if(light(w)||w>=23||isSpecial(w)){
  qty=qty.replace(/^[23] ×/,'1 ×');rest='Ét sæt';
 }
 if(isSpecial(w)){
  qty=k==='a10'||k==='b10'?'1 × 5 pr. side':k==='a6'&&home?'1 × 6 pr. side':k==='a2'?'1 × 5 uden vægt':'1 × 6 lette';
  note=guidance(w);
 }
 return {qty,rest,note};
}
function workout(s){
 const selected=s.selected||presets(s);
 return itinerary(s).flatMap(([station,...nums])=>nums.filter(n=>!isSpecial(s.w,s.d)||selected.includes(n)).map(n=>{
  const k=keyFor(s,n),e=exercises[k],local=s.home&&e.local;
  return {...e,...doseFor(s,n),n,k,station,name:local?local[0]:e.name,en:local?local[1]:e.en,active:selected.includes(n)};
 }));
}
