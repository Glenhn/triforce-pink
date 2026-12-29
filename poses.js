// Each sheet contains three pairs. Keep the two positions and their cues together.
const movements={
 sled:[10,0,'Hold på begge stolper. Læn dig frem med stabil ryg og den ene fod foran den anden.','Pres gulvet bagud med korte skridt. Hold skuldre og hofter stabile, mens slæden flytter sig.'],
 carry:[10,1,'Løft begge kettlebells med benene og ret dig op med lige skuldre.','Gå med korte, hurtige skridt. Hold armene lange og vægtene tæt ved siden.'],
 carryDB:[12,1,'Stå rank med en håndvægt i hver hånd. Hold skuldrene i samme højde.','Gå roligt med vægtene langs siden. Vend med små skridt.'],
 a2:[12,0,'Hold håndvægten tæt foran brystet. Fordel vægten på hele foden.','Sæt dig ned mellem knæene. Lad knæene følge tæerne, og pres op igen.'],
 a3:[1,1,'Stå med stangen tæt ved lårene og et lille knæk i knæene.','Skub hoften bagud. Lad stangen følge benene, og vend før ryggen runder.'],
 a4:[13,0,'Lig på siden, hvil hovedet på armen og hold hofterne lige over hinanden.','Løft det øverste ben med tæerne fremad. Hold bækkenet i ro, og sænk langsomt.'],
 a1:[2,0,'Tag fat lidt bredere end skuldrene med håndfladerne væk fra dig. Stræk albuerne. Brug den hjælp, dit niveau kræver.','Træk albuerne ned, til hagen er over stangen. Sænk dig roligt uden at svinge.'],
 a6:[2,1,'Sæt lårene under puden. Tag overhåndsgreb, og stræk armene op mod stangen.','Før albuerne ned langs kroppen, til stangen er ved øverste del af brystet.'],
 a7:[2,2,'Sid med let bøjede knæ. Ræk armene frem, og hold overkroppen oprejst.','Træk grebet mod de nederste ribben. Før albuerne bagud uden at læne dig tilbage.'],
 a8:[3,0,'Stå med siden til kablet. Hold albuen ind til kroppen, bøjet 90 grader.','Drej underarmen udad. Lad albuen blive ved siden, og hold brystet i ro.'],
 rotate:[3,1,'Lig på siden med en let vægt i øverste hånd. Hold albuen ind til siden.','Drej underarmen opad, mens albuen bliver ved kroppen. Undgå at rulle bagud.'],
 b3:[3,2,'Indstil rebet i ansigtshøjde. Hold armene strakt frem og kroppen i ro.','Træk rebets ender ud mod tindingerne med albuerne ud til siden.'],
 split:[11,1,'Stå i skridtstilling med bageste hæl løftet. Hold håndvægtene langs siden, når du bruger vægt.','Sænk dig lodret. Pres op gennem forreste fod uden at flytte fødderne.'],
 b6:[4,2,'Tag én vægt i den ene hånd. Ret dig op med skuldrene i samme højde.','Gå uden at læne dig mod vægten. Skift hånd efter hver tur.'],
 a10:[5,0,'Lig på ryggen med hænderne over skuldrene. Bøj hofter og knæ 90 grader.','Pust ud, og stræk modsatte arm og ben. Stop før lænden løfter sig, og skift side.'],
 hip:[5,1,'Støt øverste del af ryggen på en fast bænk. Hold fødderne i gulvet.','Pres hoften op, til knæ, hofter og skuldre er på linje. Hold et sekund.'],
 bridge:[5,2,'Lig på ryggen med bøjede knæ og fødderne i gulvet. Hold håndvægten stabilt over hoften.','Løft hoften, til kroppen er lige fra skuldre til knæ. Undgå at svaje.'],
 step:[11,0,'Sæt hele foden på trinnet. Fordel vægten over den forreste fod.','Pres dig op med benet på trinnet. Ret dig op, og træd roligt ned igen.'],
 one:[7,0,'Støt på bænken med den ene hånd. Lad vægten hænge under modsatte skulder.','Træk albuen mod hoften. Hold ryggen i ro uden at dreje overkroppen.'],
 pullover:[7,1,'Hold én let håndvægt med begge hænder over brystet. Bøj albuerne en anelse.','Før vægten i en bue bag hovedet. Hold ribbenene nede, og vend før det strammer ubehageligt.'],
 fly:[7,2,'Bøj i hoften med stabil ryg. Lad vægtene hænge under skuldrene.','Løft armene ud til siderne med let bøjede albuer. Hold nakken afslappet.'],
 a5:[8,0,'Sid med begge fødder i gulvet. Placér en håndvægt på hvert lår lige bag knæet.','Løft hælene, mens forfødderne bliver i gulvet. Hold kort, og sænk langsomt.'],
 a9:[8,1,'Placér puden lige under hoftefolden. Bøj frem i hoften med rolig ryg.','Stræk hoften, til kroppen er på linje med benene. Stop her uden at svaje bagud.'],
 b7:[8,2,'Stå på ét ben med let bøjet knæ. Brug den ene hånd som støtte.','Skub hoften bagud, mens det frie ben føres bagud. Hold hofterne i samme højde.'],
 b8:[9,0,'Hold vægtene langs siden med håndfladerne ind mod lårene.','Bøj albuerne med tommelfingrene opad. Hold overarmene i ro.'],
 b9:[13,1,'Læg armene langs kroppen. Start med knæene over hofterne og underbenene vandrette.','Pust ud, og rul halebenet lidt op fra gulvet. Sænk roligt, og undgå at svinge med benene.'],
 b5:[9,2,'Stå oprejst med fødderne i hoftebredde. Tag et skridt bagud med én fod.','Sænk bageste knæ. Pres op gennem forreste fod, og træd frem til udgangspunktet.']
};

// The row boundaries are measured on the 1024 × 1536 sheets.
// Keep the original proportions, including for the wider floor exercises.
const frames={
 13:[[136,418],[575,930]],
 10:[[0,512],[512,1024]],11:[[0,512],[512,1024]],12:[[0,512],[512,1024]],
 1:[[0,512],[512,1024],[1024,1536]],
 2:[[0,507],[510,1050],[1070,1536]],
 3:[[0,590],[659,1000],[1000,1536]],
 4:[[0,500],[500,1009],[1009,1536]],
 5:[[70,459,484],[590,982],[1140,1460]],
 6:[[60,486],[510,1012],[1012,1536]],
 7:[[0,515],[515,980],[1006,1536,470]],
 8:[[0,529],[529,1012],[1012,1536,500]],
 9:[[0,526],[573,975],[1012,1536]]
};
const localMovement={a1:'one',a6:'one',a7:'pullover',a8:'rotate',carry:'carryDB',b3:'fly',step:'split',hip:'bridge'};
function movementFrame(key,phase){
 const [id,row]=movements[key], [y,end,split=512]=frames[id][row],h=end-y;
 const width=phase?1024-split:split;
 const style='aspect-ratio:'+width+'/'+h+';background-size:'+(102400/width)+'% auto;background-position:'+phase*100+'% '+(100*y/((id>=10?1024:1536)-h))+'%';
 return '<span class="pose plate'+id+'" style="'+style+'" aria-hidden="true"></span>';
}
// Shared with the close-up view. Use the actual movement key after home substitutions.
// Each entry contains the YouTube ID, channel and optional variation.
const techniqueVideos={
 sled:[['yKAxMSmHrd0','Rox Lyfe']],
 carry:[['o8bdBfBvWdc','HYBRID Fit 101']],
 carryDB:[['PV5cqXK_Lgo','HASfit']],
 a1:[['B_VkNQS5YLs','NASM','Med elastik'],['HRV5YKKaeVw','CrossFit','Uden hjælp']],
 a2:[['CkFzgR55gho','Physique Development']],
 a3:[['sNOfE5t66PI','Maxer','Vægtstang'],['aa57T45iFSE','NASM','Håndvægte']],
 a4:[['9dJVwNzbH7s','Elite Performance Institute']],
 a5:[['FjVKNpemnEg','TruestarHealth']],
 a6:[['7JnP8dFbS14','PureGym']],
 a7:[['9YKOeV6bL4Y','Maxer']],
 a8:[['4npiuPrneHE','Optimal Movement']],
 a9:[['osj4gCzJuVI','Fitonomy']],
 a10:[['31MyQr0zSwU','Prehabtrening']],
 b3:[['sVqNwq2w28o','Bodylab']],
 b5:[['xrPteyQLGAo','PureGym']],
 b6:[['TRfKUA6JCmo','Bulletproof Mindset']],
 b7:[['Iok3nSFXLUU','The Barbell Physio']],
 b8:[['B4RznoFvTl4','PureGym']],
 b9:[['TJO19eOmax0','PrayFit']],
 step:[['3M44CS_O00U','Live Lean TV']],
 hip:[['7XuNzi5rcj4','PureGym']],
 one:[['CG5mo-UAz8Q','Prehabtrening']],
 pullover:[['KMHZQBfMGS8','Fitway']],
 rotate:[['OeYz3YXDQps','DNA Physical Therapy']],
 fly:[['4Xr7bKE_fxE','Buff Dudes']],
 split:[['yAsy-VHC9VM','Live Lean TV']],
 bridge:[['cruqsnAyU6A','PureGym']]
};
function videoLinks(key,title){
 const icon='<svg aria-hidden="true" width="23" height="17" viewBox="0 0 24 17"><rect width="24" height="17" rx="5" fill="#ed2026"/><path d="M10 4.5L17 8.5 10 12.5Z" fill="#fff"/></svg>';
 return '<div class="videos">'+techniqueVideos[key].map(([id,channel,variant])=>{
  const label=variant||'Se teknik på YouTube';
  const accessible=title+(variant?' · '+variant:'')+' · Se teknik på YouTube · '+channel+' (åbner separat)';
  return '<a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener noreferrer" aria-label="'+accessible+'">'+
   icon+'<span>'+label+'<small>'+channel+'</small></span></a>';
 }).join('')+'</div>';
}
function illustrations(k,home){
 const key=(home&&localMovement[k])||({b10:'a10'})[k]||k;
 const title=home&&exercises[k].local?exercises[k].local[0]:exercises[k].name;
 const labels=key.startsWith('carry')?['Løft','Gang']:key==='sled'?['Start','Afsæt']:['Start','Slut'];
 const zoom='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6m-3-3v6"/></svg>';
 return '<figure class="demo" data-move="'+key+'" aria-label="'+title+'">'+labels.map((label,i)=>
  '<button type="button" data-act="enlarge:'+i+'" aria-haspopup="dialog" aria-label="Forstør '+title+' · '+label+'. '+movements[key][2+i]+'">'+
  movementFrame(key,i)+'<span class="caption">'+label+zoom+'</span></button>').join('')+'</figure>'+videoLinks(key,title);
}
function enlarge(figure,phase){
 const key=figure.dataset.move;
 const labels=Array.from(figure.querySelectorAll('.caption'),el=>el.textContent);
 const dialog=document.createElement('dialog');
 dialog.className='movement';
 dialog.setAttribute('aria-labelledby','move-title');
 dialog.innerHTML='<div class="row"><h2 id="move-title">'+figure.getAttribute('aria-label')+'</h2><form method="dialog"><button class="icon" aria-label="Luk">'+ico('close')+'</button></form></div>'+
  '<div class="largePose"></div><div class="tabs">'+labels.map(label=>'<button type="button">'+label+'</button>').join('')+'</div><p aria-live="polite"></p>'+videoLinks(key,figure.getAttribute('aria-label'));
 const buttons=dialog.querySelectorAll('.tabs button');
 function show(i){
  dialog.querySelector('.largePose').innerHTML=movementFrame(key,i);
  dialog.querySelector('p').textContent=movements[key][2+i];
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i));
 dialog.onclose=()=>dialog.remove();
 dialog.onclick=e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
 };
 document.body.append(dialog);
 show(phase);
 dialog.showModal();
}
