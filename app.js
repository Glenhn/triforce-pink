const app=document.querySelector('#app'),sheet=document.querySelector('#sheet');
const icons={
 down:'M6 9l6 6 6-6',right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',arrow:'M3 12h17m-7-7 7 7-7 7',
 check:'M5 12l5 5L20 6',plus:'M4 12h16M12 4v16',close:'M5 5l14 14M19 5L5 19',
 home:'M3 10l9-7 9 7v11h-7v-7h-4v7H3z',gym:'M2 9v6M5 6v12M8 8v8M16 8v8M19 6v12M22 9v6M8 12h8',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M7 14h2m4 0h3m-9 3h2',
 flag:'M5 22V3m0 1q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1',
 more:'M3 6h18M3 12h18M3 18h18',
 swap:'M3 8h17l-4-4M21 16H4l4 4',sun:'M12 8a4 4 0 1 0 .1 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 play:'M6 4l13 8-13 8z'
};
const ico=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
const action=(a,html,cl='',attrs='')=>'<button type="button" class="'+cl+'" data-act="'+a+'" '+attrs+'>'+html+'</button>';
const iconBtn=(a,k,title)=>action(a,ico(k),'icon','aria-label="'+title+'"');
const tabs=(items,value,verb,cl='')=>'<div class="tabs '+cl+'">'+items.map(([id,label])=>action(verb+':'+id,label,'','aria-pressed="'+(value===id)+'"')).join('')+'</div>';
const brand='<div class="brand"><svg width="38" height="32" viewBox="14 17 64 59" aria-hidden="true"><path fill="var(--pink)" d="M15 73 46 20H57L26 73Z"/><path fill="var(--hot)" d="M34 73 54 39 60 49 46 73Z"/><path fill="var(--lilac)" d="M54 73 64 56 74 73Z"/></svg>TRIFORCE <em>Pink</em></div>';
let displayedDay=today();
const initialWeek=currentWeek(displayedDay);
const S={w:initialWeek,d:'a',min:defaultMinutes(initialWeek),home:false,second:null,selected:null,mode:'home',n:0};
let sessionLock=null,keepOn=false;
// Ugens andet pas kan flyttes uden at nulstille valgte øvelser.
const secondDay=()=>S.second??(+dateAt(S.w,3)===displayedDay?3:2);
const days={a:'Mandag',get b(){return secondDay()===3?'Torsdag':'Onsdag'}};
const dayPicker=()=>'<div class="dayChoice"><span class="eyebrow">Andet pas</span>'+tabs([[2,'Onsdag'],[3,'Torsdag']],secondDay(),'second')+'</div>';
const title=d=>d==='a'?'Styrke & stabilitet':S.w>=14?'Triatlon & styrke':'HYROX & greb';
const weekButton=()=>action('weeks',ico('calendar')+'Uge '+calendarWeek(S.w)+ico('down'),'weekButton','aria-haspopup="dialog"');
const quick=()=>'<div class="quick">'+tabs([[0,ico('gym')+'Center'],[1,ico('home')+'Kælder']],+S.home,'venue','place')+tabs([30,45,60].map(n=>[n,n+'<span class="sr"> minutter</span>']),S.min,'duration','minutes')+'</div>';
const note=t=>'<div class="notice">'+t+'</div>';
const titlebar=(t,a='home')=>'<header class="sub">'+iconBtn(a,'left','Tilbage')+'<strong>'+t+'</strong>'+weekButton()+'</header>';
const current=()=>workout(S);
const chosen=()=>current().filter(c=>c.active);
function bottom(){
 return '<nav aria-label="Hovedmenu"><div>'+[['home','gym','Træning'],['season','calendar','Sæson'],['events','flag','Stævner'],['more','more','Mere']].map(([page,icon,label])=>action(page,ico(icon)+label,'','aria-current="'+(page===S.mode?'page':'false')+'"')).join('')+'</div></nav>';
}
function nextRace(){
 const [when,name]=races.find(r=>r[0]>=today())||races[1];
 const daysLeft=Math.round((when-today())/DAY);
 return '<div class="race">'+ico('flag')+'<div><b>'+name+'</b><small>'+formatDate(new Date(when))+' 2027</small></div><strong>'+(daysLeft>0?daysLeft+(daysLeft===1?' dag':' dage'):daysLeft===0?'I dag':'Afholdt')+'</strong></div>';
}
function dayCard(d){
 const w=S.w,s={...S,d,selected:null},count=presets(s).length;
 const stats=count?ico('list')+count+' øvelser'+(isSpecial(w,d)?'':ico('clock')+S.min+' min.'):'Fri fra styrke';
 return action('day:'+d,'<div class="cardtext"><div class="eyebrow">'+days[d]+' <i></i> '+formatDate(dateAt(w,d==='a'?0:secondDay()))+'</div><h2>'+title(d)+'</h2><div class="stats">'+stats+'</div></div><span class="go">'+ico('arrow')+'</span>','photo '+d);
}
function homeScreen(){
 const w=S.w,p=phase(w);
 return '<header>'+brand+weekButton()+'</header><main><div class="headline"><div><div class="eyebrow">'+weekDates(w)+'</div><h1>Ugens træning</h1></div><div class="arrows">'+iconBtn('prevWeek','left','Forrige uge')+iconBtn('nextWeek','right','Næste uge')+'</div></div>'+
 (w!==currentWeek()?action('auto','Tilbage til uge '+calendarWeek(currentWeek()),'link'):
  inSeason(displayedDay)?'':note(displayedDay<START?'Sæsonen starter 28. december 2026. Du ser den første uge.':'Sæsonen sluttede 27. juni 2027. Du ser den sidste uge.'))+
 (isSpecial(w)?'':quick())+
 (presets({...S,d:'b'}).length?dayPicker():'')+
 (isSpecial(w,'a')||isSpecial(w,'b')||light(w)?note(guidance(w)):'')+
 '<div class="photos'+(w>=14?' tri':'')+'">'+dayCard('a')+dayCard('b')+'</div>'+
 action('season','<div class="eyebrow">Fase '+pad(p+1)+' / 05</div><div class="row"><strong>'+phases[p][2]+'</strong>'+ico('right')+'</div><div class="tracks">'+phases.map((tr,i)=>'<i class="'+(p>=i?'lit':'')+'" style="flex:'+(tr[1]-tr[0]+1)+'"></i>').join('')+'</div>','phase')+nextRace()+'</main>'+bottom();
}
function trainingList(){
 const items=current(),active=items.filter(c=>c.active),special=isSpecial(S.w,S.d);
 let station='';
 let out=items.map(c=>{
  const head=c.station===station?'':'<h3 class="equipment">'+(station=c.station)+'</h3>';
  let alt=other(S,c.n),partner=items.find(i=>i.n===alt);
  let caption=!c.active&&partner?.active?'I stedet for '+partner.name.toLowerCase():c.qty;
  return head+'<div class="exercise '+(c.active?'chosen':'')+'">'+
   (special?'':action('toggle:'+c.n,ico(c.active?'check':partner?.active?'swap':'plus'),'toggle','aria-label="'+(c.active?'Fravælg ':'Vælg ')+c.name+'" aria-pressed="'+c.active+'"'))+
   action('info:'+c.n,'<div><strong>'+c.name+'</strong><small>'+caption+'</small></div><span>'+c.time+'</span>'+ico('right'),'open')+'</div>';
 }).join('');
 const hint=special||light(S.w)?guidance(S.w):S.d==='b'&&S.w<=12?'Benstyrke til slædeskub og greb til farmers carry. Du behøver ingen slæde. Tryk på en øvelse for at se teknikken.':'Vælg med + eller byt med ⇄. Tryk på navnet for at se teknikken.';
 return titlebar(days[S.d])+'<main><div class="eyebrow">'+formatDate(dateAt(S.w,S.d==='a'?0:secondDay()))+' · Uge '+calendarWeek(S.w)+'</div><h1>'+title(S.d)+'</h1>'+
 (S.d==='b'&&items.length?dayPicker():'')+
 (items.length?(special?tabs([[0,'Center'],[1,'Kælder']],+S.home,'venue'):quick()):'')+
 note(hint)+(items.length&&!special?'<div class="row"><b>'+active.length+' af '+items.length+' valgt</b>'+action('reset','Nulstil valg','link')+'</div>':'')+out+
 (!items.length?action('home','Tilbage til træning','primary'):'')+'</main>'+
 (items.length?'<div class="dock">'+action('start',active.length?'Start træning '+ico('arrow'):'Vælg en øvelse','primary',active.length?'':'disabled')+'</div>':'');
}
function detail(){
 const preview=S.mode==='info',items=preview?current():chosen();
 const i=items.findIndex(c=>c.n===S.n),c=items[i];
 if(!c)return trainingList();
 const alt=other(S,c.n),swap=items.find(e=>e.n===alt);
 const icon=iconBtn('list','left','Til øvelserne');
 const local=S.home&&c.local;
 const cue=local?c.home:c.cue+(S.home?' '+c.home:'');
 let tips=cue.split(/(?<=\.) (?=[A-ZÆØÅ])/);
 return '<header class="sub">'+icon+'<strong>'+days[S.d]+' · '+(S.home?'Kælder':'Center')+'</strong>'+action('wake',ico('sun'),'icon '+(keepOn?'on':''),'aria-label="Hold skærmen tændt" aria-pressed="'+keepOn+'"')+'</header>'+
 '<main class="details">'+(preview?'':'<div class="steps">'+items.map((e,j)=>'<i class="'+(j<=i?'lit':'')+'"></i>').join('')+'</div>')+
 '<div class="eyebrow">'+(preview?'Øvelse '+pad(c.n):pad(i+1)+' / '+pad(items.length))+' · '+c.station+'</div><h1>'+c.name+'</h1><p>'+c.en+'</p>'+
 illustrations(c.k,S.home)+
 '<div class="metrics"><div><small>'+(c.k==='carry'?'Distance':'Sæt × gentagelser')+'</small><b>'+c.qty+'</b></div><div><small>Pause</small><b>'+c.rest+'</b></div></div>'+
 (c.note?note(c.note):'')+
 '<h3>Teknik</h3><ul>'+tips.map(t=>'<li>'+t+'</li>').join('')+'</ul>'+
 '<p class="purpose">'+(S.w<=12&&c.k==='step'?'HYROX · Afsæt til slædeskub':purpose[c.k])+'</p>'+
 (!S.home?'<details><summary>Optaget udstyr</summary><p>'+c.alt+'</p></details>':'')+
 '<details><summary>'+(S.home?'I centeret':'Hjemme i kælderen')+'</summary><p>'+(S.home?c.cue:c.home)+'</p>'+illustrations(c.k,!S.home)+'</details>'+
 '<details><summary>Belastning</summary><p>'+guidance(S.w)+'</p></details></main>'+
 '<div class="dock">'+(preview?(isSpecial(S.w,S.d)?action('list','Tilbage til passet','primary'):action('choose:'+c.n,c.active?'Fjern fra passet':swap?.active?'Erstat '+swap.name.toLowerCase():'Føj til passet','primary')):action('backEx',ico('left'),'icon','aria-label="Forrige øvelse" '+(i===0?'disabled':''))+action('nextEx',(i===items.length-1?'Afslut pas':'Næste øvelse')+ico('arrow'),'primary'))+'</div>';
}
function season(){
 return titlebar('Sæson')+'<main><div class="eyebrow">28. dec. 2026 – 22. aug. 2027</div><h1>Min sæson</h1>'+nextRace()+
 phases.map(([a,b,name,description],i)=>'<section class="panel '+(phase(S.w)===i?'focus':'')+'"><div class="eyebrow">Fase '+pad(i+1)+' · '+formatDate(dateAt(a))+' – '+formatDate(dateAt(b,6))+'</div><h2>'+name+'</h2><p>'+description+'</p><div class="weeks">'+weekPills(a,b)+'</div></section>').join('')+
 action('events','Se stævner og HYROX-teknik '+ico('right'),'fastLink')+'</main>'+bottom();
}
function events(){
 return titlebar('Stævner')+'<main><div class="eyebrow">Sæson 2027</div><h1>Mine stævner</h1>'+
 '<section class="panel meet"><div class="eyebrow">26. marts · København</div><h2>HYROX Mixed Relay</h2><p>Du løber 1 km før hver af dine to stationer. Dine holdkammerater tager station 3, 4 og 5 imellem dine ture.</p>'+
 '<h3>02 · Slædeskub</h3><div class="eyebrow">4 × 12,5 m · 102 kg inkl. slæde</div><p>'+exercises.sled.cue+'</p>'+illustrations('sled',false)+
 '<p>Uden slæde træner du benstyrke med squat og opstigning eller split squat. Hvis du besøger et center med slæde, kan du bytte opstigning ud med 2–3 korte skub på 10 m med let slæde og god pause. Øv vendinger. Friktionen varierer fra gulv til gulv.</p>'+
 '<h3>06 · Farmers carry</h3><div class="eyebrow">200 m · 2 × 16 kg</div><p>Gå med en kettlebell i hver hånd. Sæt dem ned, hvis du har brug for en pause. Stil begge oprejst i det markerede område efter sidste meter.</p>'+illustrations('carry',false)+
 '<p>Til træning vælger du vægt efter dit greb. Brug håndvægte, hvis der ikke er kettlebells. Prøv begge håndtagstyper inden løbet, hvis du kan.</p>'+
 '<a class="fastLink" href="https://maintain.hyrox.com/rulebooks/HYROX_RulebookRelay_EN.pdf" target="_blank" rel="noopener noreferrer">HYROX · Regler for stafetten ↗</a></section>'+
 '<section class="panel meet"><div class="eyebrow">27. juni · Helsingør</div><h2>IRONMAN 70.3</h2><p>1,9 km svømning · 90 km cykling · 21,1 km løb</p><p>Efter stafetten starter du med en rolig uge. Derefter træner du ryg og skuldre til svømning og styrke på ét ben til cykling og løb.</p><p>Fra 31. maj bliver passene kortere. I stævneugen er begge styrkepas fri.</p>'+
 '<a class="fastLink" href="https://www.ironman.com/races/im703-elsinore" target="_blank" rel="noopener noreferrer">IRONMAN 70.3 Helsingør ↗</a></section></main>'+bottom();
}
function settings(){
 return titlebar('Mere')+'<main><h1>Om træningen</h1><section class="panel"><h3>Hold skærmen tændt</h3><p>Gælder mens en øvelse er åben, og enheden understøtter funktionen.</p>'+action('wake',ico('sun')+(keepOn?'Slå fra':'Slå til'),'weekButton '+(keepOn?'on':''))+'</section>'+
 '<section class="panel"><h3>Brug TRIFORCE offline</h3><p id="offline">'+offlineText()+'</p><p>Åbn HTTPS-adressen i Chrome på Android. Vælg ⋮ og derefter Føj til startskærm → Installer. Åbn appen én gang med forbindelse.</p><p>Programmet og billederne virker offline. Teknikvideoerne på YouTube kræver internet.</p></section>'+
 '<h3>Justér belastningen</h3><p>'+guidance(S.w)+'</p><p>Øg først antallet af gentagelser. Når du to gange har klaret det højeste antal med to i reserve og normal kvalitet dagen efter, kan du hæve vægten ét lille trin. Behold vægten, når antallet af sæt stiger.</p>'+
 '<h3>Travl eller træt?</h3><p>Hvis løb eller cykling bliver tungt, så fjern ét bensæt eller forkort turene med vægte. Vælg onsdag eller torsdag efter resten af ugens træning. Drop et tilvalg før du forkorter pauserne. Ved tunge skuldre i vandet kan du fjerne et sæt træk og pres.</p><p>Genoptag seneste vellykkede dosis efter en pause. Hold fast i nedtrapningen. Stop ved smerter, der ændrer bevægelsen, og få vedvarende gener vurderet.</p><h3>Privatliv</h3><p>Valgene lever kun i den åbne app. Ingen konto, træningslog, analyseværktøjer eller Garmin-forbindelse. Offlinefunktionen gemmer appens filer på enheden.</p><p>TRIFORCE Pink · 2027 · <a href="assets/OFL.txt">Skrifttypelicens</a></p></main>'+bottom();
}
function weekPills(a,b){
 const active=inSeason(displayedDay)?currentWeek(displayedDay):null;
 return Array.from({length:b-a+1},(_,i)=>{
  const w=a+i,label=calendarWeek(w);
  return action('week:'+w,label,'','aria-label="Uge '+label+'" aria-pressed="'+(w===S.w)+'"'+(w===active?' aria-current="date"':''));
 }).join('');
}
function chooseWeek(){
 sheet.innerHTML='<div class="row"><h2>Vælg uge</h2>'+iconBtn('close','close','Luk')+'</div>'+action('auto',(inSeason(displayedDay)?'Følg datoen · uge ':'Gå til uge ')+calendarWeek(currentWeek()),'link')+
 phases.map(([a,b,title])=>'<h3>'+title+'</h3><small>'+formatDate(dateAt(a))+' – '+formatDate(dateAt(b,6))+'</small><div class="weeks">'+weekPills(a,b)+'</div>').join('');
 if(!sheet.open)sheet.showModal();
 sheet.querySelector('[aria-pressed=true]').scrollIntoView({block:'center'});
}
let offline=false;
function offlineText(){
 if(!['http:','https:'].includes(location.protocol))return 'Lokal forhåndsvisning. Installation og offlinekopi kræver HTTPS eller localhost.';
 return offline?'Klar til offlinebrug på denne enhed.':'Offlinekopien er endnu ikke klar. Vent et øjeblik med netforbindelse, eller genindlæs siden.';
}
function notify(text){
 const msg=document.createElement('div');msg.className='toast';msg.role='status';msg.textContent=text;
 document.body.appendChild(msg);setTimeout(()=>msg.remove(),3200);
}
async function wake(){
 if(!keepOn||!['exercise','info'].includes(S.mode)||document.hidden){
  if(sessionLock){const prev=sessionLock;sessionLock=null;await prev.release().catch(()=>{});}
  return;
 }
 if(sessionLock&&!sessionLock.released)return;
 try{sessionLock=await navigator.wakeLock.request('screen')}catch{keepOn=false;notify('Skærmen kunne ikke holdes tændt.');render(true)}
}
function render(stay=false){
 // Behold et igangværende pas, indtil brugeren vender tilbage til oversigten.
 const day=today();
 if(day!==displayedDay&&!['exercise','info'].includes(S.mode)){
  displayedDay=day;
  if(S.w!==currentWeek(day))setWeek(currentWeek(day));
  if(sheet.open)chooseWeek();
 }
 const views={home:homeScreen,list:trainingList,info:detail,exercise:detail,season,events,more:settings};
 app.innerHTML=views[S.mode]();
 const edge=app.querySelector('[data-act="'+(S.w===1?'prevWeek':S.w===WEEKS?'nextWeek':'')+'"]');
 if(edge)edge.disabled=true;
 if(!stay)window.scrollTo(0,0);
 wake();
}
function setWeek(w){
 S.w=Math.min(WEEKS,Math.max(1,w));S.min=defaultMinutes(S.w);S.second=null;S.selected=null;
}
function toggle(n){
 let set=new Set(S.selected||presets(S));
 if(set.has(n))set.delete(n);else{set.delete(other(S,n));set.add(n)}
 S.selected=[...set];
}
let listScroll=0;
function go(mode,replace=false){
 S.mode=mode;
 if(replace)history.replaceState(mode,'');else history.pushState(mode,'');
 render();
}
function returnList(){
 S.mode='list';render();window.scrollTo(0,listScroll);
}
history.replaceState('home','');
history.scrollRestoration='manual';
window.addEventListener('popstate',e=>{
 if(e.state==='list')return returnList();
 S.mode=['home','season','events','more'].includes(e.state)?e.state:'home';render();
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-act]');if(!btn)return;
 const [a,v]=btn.dataset.act.split(':'),n=Number(v);
 if(sheet.open)sheet.close();
 switch(a){
  case 'enlarge':return enlarge(btn.closest('.demo'),n);
  case 'weeks':return chooseWeek();
  case 'close':return;
  case 'week':case 'auto':case 'prevWeek':case 'nextWeek':
   setWeek(a==='auto'?currentWeek():a==='week'?n:S.w+(a==='nextWeek'?1:-1));
   if(S.mode==='season')return go('home',true);
   break;
  case 'venue':S.home=!!n;break;
  case 'duration':S.min=n;S.selected=null;break;
  case 'second':S.second=n;return render(true);
  case 'day':S.d=v;S.selected=null;listScroll=0;return go('list');
  case 'toggle':toggle(n);return render(true);
  case 'reset':S.selected=null;break;
  case 'choose':toggle(n);history.back();return;
  case 'list':history.back();return;
  case 'info':case 'start':
   listScroll=scrollY;S.n=a==='start'?chosen()[0].n:n;
   return go(a==='start'?'exercise':'info');
  case 'nextEx':case 'backEx':{
   const seq=chosen(),j=seq.findIndex(c=>c.n===S.n)+(a==='nextEx'?1:-1);
   if(j===seq.length){notify('Passet er slut');history.back();return}
   S.n=seq[Math.max(0,j)].n;break;
  }
  case 'wake':
   if(!navigator.wakeLock)return notify('Skærmlås kræver en understøttet browser og en sikker forbindelse.');
   keepOn=!keepOn;return render(true);
  default:return go(a,S.mode!=='home');
 }
 render();
});
function resume(){
 if(!document.hidden&&today()!==displayedDay&&!['exercise','info'].includes(S.mode))render();
 else wake();
}
document.addEventListener('visibilitychange',resume);
window.addEventListener('pageshow',resume);
render();
if('serviceWorker' in navigator&&['http:','https:'].includes(location.protocol)){
 let retry,revision=0;
 function verifyOffline(){
  clearTimeout(retry);
  const check=++revision;
  const channel=new MessageChannel();
  channel.port1.onmessage=async e=>{
   channel.port1.close();
   if(check!==revision)return;
   const url=new URL('./',location.href);
   // Verify that the copy survives installation and any browser cache cleanup.
   await new Promise(done=>setTimeout(done,1200));
   if(check!==revision)return;
   offline=e.data===true&&!!await caches.match(url.href).catch(()=>false);
   const el=document.querySelector('#offline');if(el)el.textContent=offlineText();
   if(!offline&&navigator.onLine&&check<5)retry=setTimeout(verifyOffline,250);
  };
  const worker=navigator.serviceWorker.controller;
  if(worker?.scriptURL===new URL('./sw.js',location.href).href)worker.postMessage('verify-offline',[channel.port2]);
 }
 window.addEventListener('online',verifyOffline);
 navigator.serviceWorker.addEventListener('controllerchange',verifyOffline);
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
  verifyOffline();
 }).catch(()=>notify('Offlinekopi kunne ikke gemmes.'));
}
