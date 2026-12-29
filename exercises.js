const exercises = {
  "a1": {
    "name": "Pull-ups",
    "en": "Pull-up",
    "time": "3–6 min.",
    "dose": "2 × 3–5 med hjælp · 90 sek.",
    "cue": "Tag overhåndsgreb lidt bredere end skuldrene med håndfladerne væk fra dig. Brug elastik eller maskine efter behov. Start med strakte albuer, træk hagen over stangen uden kip og sænk kontrolleret.",
    "alt": "Brug nedtræk med overhåndsgreb, eller lav enarmsroning, hvis begge stationer er optaget.",
    "home": "Enarmsroning med håndvægt. Støt hånden på bænken og træk albuen mod hoften. Hold 1 sek. i toppen.",
    "local": [
      "Enarmsroning",
      "One-arm dumbbell row",
      "2 × 8 pr. side"
    ]
  },
  "a2": {
    "name": "Squat",
    "en": "Goblet squat",
    "time": "4–8 min.",
    "dose": "2 × 8 · 2 min.",
    "cue": "Start med kropsvægt eller en let håndvægt foran brystet. Hold hele foden i gulvet, lad knæene følge tæerne, og vælg en kontrolleret dybde.",
    "alt": "Brug kropsvægt eller hold en let vægtskive tæt ved brystet.",
    "home": "Start med kropsvægt eller en let håndvægt foran brystet. Hold hele foden i gulvet, lad knæene følge tæerne, og vælg en kontrolleret dybde."
  },
  "a3": {
    "name": "Rumænsk dødløft",
    "en": "Romanian deadlift",
    "time": "3–5 min.",
    "dose": "2 × 8 · 90–120 sek.",
    "cue": "Hold stangen eller håndvægtene tæt ved benene. Skub hoften bagud med let bøjede knæ, og stop før ryggen begynder at runde.",
    "alt": "Brug to håndvægte, hvis stangen er optaget, eller vælg rygstræk.",
    "home": "Brug OL-stangen eller to håndvægte. Hold samme bevægebane."
  },
  "a4": {
    "name": "Sideliggende benløft",
    "en": "Side-lying hip abduction",
    "time": "3–4 min.",
    "dose": "2 × 8–12 pr. side · 45 sek.",
    "cue": "Lig på siden med hofterne lige over hinanden. Løft det øverste ben med strakt knæ og tæerne fremad. Stop før bækkenet ruller bagud. Sænk roligt, og skift side efter hvert sæt.",
    "alt": "Brug et håndklæde på et frit stykke gulv. Bøj det nederste ben, hvis du har brug for mere støtte.",
    "home": "Lig på siden på gulvet med hofterne over hinanden. Løft det øverste ben uden at dreje tæerne op. Sænk langsomt, og gentag på den anden side."
  },
  "a5": {
    "name": "Siddende hælløft",
    "en": "Seated calf raise",
    "time": "3–4 min.",
    "dose": "2 × 12 · 45 sek.",
    "cue": "Sid med bøjede knæ og en håndvægt på hvert lår lige bag knæet. Løft hælene kontrolleret, hold kort i toppen og sænk igen.",
    "alt": "Brug en stabil siddeplads og vægtskiver på lårene.",
    "home": "Brug en bænk og en håndvægt på hvert lår lige bag knæet."
  },
  "a6": {
    "name": "Nedtræk",
    "en": "Overhand lat pulldown",
    "time": "3–5 min.",
    "dose": "2 × 6–10 · 75 sek.",
    "cue": "Tag overhåndsgreb. Træk stangen mod øverste del af brystet, og lad armene strække roligt ud.",
    "alt": "Tag nedtræk som første øvelse ved kablet. Er den optaget, kan du lave enarmsroning ved bænken i stedet.",
    "home": "Enarmsroning med håndvægt og støtte på bænk. Træk kontrolleret uden at rotere overkroppen.",
    "local": [
      "Enarmsroning",
      "One-arm dumbbell row",
      "2 × 8–10 pr. side"
    ]
  },
  "a7": {
    "name": "Siddende kabelroning",
    "en": "Seated cable row",
    "time": "3–4 min.",
    "dose": "2 × 8–12 · 75 sek.",
    "cue": "Sid roligt, og før albuerne bagud mod de nederste ribben. Undgå at læne dig bagud for at flytte vægten.",
    "alt": "Lav enarmsroning med håndvægt, 2 × 8–12 pr. side. Har du allerede lavet enarmsroning, så brug pullover som beskrevet nedenfor.",
    "home": "Brug én let håndvægt. Lig på bænken og før vægten i en bue fra over brystet mod gulvet bag hovedet og tilbage. Hold ribbenene nede og stop før ubehag i skuldrene.",
    "local": [
      "Pullover",
      "Dumbbell pullover",
      "2 × 8–10"
    ]
  },
  "a8": {
    "name": "Udadrotation",
    "en": "Cable external rotation",
    "time": "3–5 min.",
    "dose": "2 × 10 pr. side · 30 sek.",
    "cue": "Hold albuen tæt ved siden i en ret vinkel. Før underarmen udad med let modstand uden at dreje kroppen.",
    "alt": "Tag den sideliggende variant på bænken med én let håndvægt efter de øvrige bænkøvelser.",
    "home": "Lig på siden. Hold en let håndvægt i øverste hånd, og løft underarmen med albuen ind til kroppen.",
    "local": [
      "Liggende udadrotation",
      "Side-lying external rotation"
    ]
  },
  "a9": {
    "name": "Rygstræk",
    "en": "Back extension",
    "time": "3–4 min.",
    "dose": "2 × 8–10 · 60 sek.",
    "cue": "Brug denne i stedet for rumænsk dødløft. Placér puden lige under hoftefolden. Bøj i hoften, og ret dig op til kroppen er lige.",
    "alt": "Lav rumænsk dødløft med to håndvægte.",
    "home": "Brug din lændebænk med kropsvægt. Stop i en lige linje uden at svaje bagud."
  },
  "a10": {
    "name": "Dead bug",
    "en": "Dead bug",
    "time": "3–4 min.",
    "dose": "2 × 6–8 pr. side · 45 sek.",
    "cue": "Lig på ryggen med knæene løftet. Pust ud, og stræk langsomt modsatte arm og ben, mens lænden bliver i ro.",
    "alt": "Lav øvelsen på et frit stykke gulv. Du behøver ingen maskine.",
    "home": "Samme øvelse på gulvet. Forkort bevægelsen, hvis lænden løfter sig."
  },
  "b3": {
    "name": "Face pulls",
    "en": "Cable face pull",
    "time": "3–4 min.",
    "dose": "2 × 10–12 · 60 sek.",
    "cue": "Brug en let vægt og et reb i ansigtshøjde. Før hænderne mod tindingerne. Hold nakken afslappet og kroppen i ro.",
    "alt": "Lav omvendt fly som hjemme, når du når til håndvægtene. Tag den inden hammer curls.",
    "home": "Foroverbøjet omvendt fly med lette håndvægte. Før armene skråt ud til siden med bløde albuer og stabil ryg.",
    "local": [
      "Omvendt fly",
      "Reverse fly"
    ]
  },
  "b5": {
    "name": "Baglæns udfald",
    "en": "Reverse lunge",
    "time": "4–6 min.",
    "dose": "2 × 6–8 pr. ben · 75 sek.",
    "cue": "Træd tilbage, sænk bagerste knæ roligt og pres op gennem forreste fod. Skift ben.",
    "alt": "Lav stationær split squat med samme antal pr. ben. Lad begge fødder blive i gulvet.",
    "home": "Brug kropsvægt eller hold to lette håndvægte langs siden. Tag den i stedet for split squat."
  },
  "b6": {
    "name": "Gang med vægt",
    "en": "Suitcase carry",
    "time": "3–5 min.",
    "dose": "2 × 20–30 sek. pr. side · 45 sek.",
    "cue": "Gå med en håndvægt i den ene hånd. Hold skuldrene i samme højde og gå med rolige skridt. Skift hånd efter hver tur.",
    "alt": "Brug en kettlebell, eller hold en vægtskive med håndtag og marchér på stedet.",
    "home": "Gå frem og tilbage i kælderen, eller marchér på stedet i samme tidsrum."
  },
  "b7": {
    "name": "Etbensdødløft",
    "en": "Supported single-leg deadlift",
    "time": "3–5 min.",
    "dose": "2 × 5 pr. ben · 45 sek.",
    "cue": "Støt med en hånd, skub hoften bagud, og før det frie ben bagud. Hold bækkenet lige. Start uden vægt.",
    "alt": "Støt med en hånd mod væggen, og brug kropsvægt.",
    "home": "Støt med en hånd på racket. Brug eventuelt en let håndvægt i den anden hånd."
  },
  "b8": {
    "name": "Hammer curls",
    "en": "Dumbbell hammer curl",
    "time": "3–4 min.",
    "dose": "2 × 8–10 · 60 sek.",
    "cue": "Hold tommelfingrene opad og albuerne ved kroppen. Bøj og stræk albuerne uden at svinge.",
    "alt": "Vil du bruge reb til curls, så tag dem ved kablet lige efter face pulls. Ellers kan du bruge én håndvægt og skifte arm.",
    "home": "Brug to håndvægte, eller træn én arm ad gangen, hvis du kun har én ledig."
  },
  "b9": {
    "name": "Omvendt mavebøjning",
    "en": "Reverse crunch",
    "time": "3–4 min.",
    "dose": "2 × 6–10 · 45 sek.",
    "cue": "Lig på ryggen med knæene over hofterne og underbenene vandrette. Pust ud, og rul bækkenet, så halebenet løfter sig lidt. Hold hoved og skuldre i gulvet. Sænk langsomt uden at svinge med benene.",
    "alt": "Brug et håndklæde på gulvet. Gør bevægelsen mindre, hvis du har svært ved at holde benene i ro.",
    "home": "Lig på ryggen med hofter og knæ bøjet 90 grader. Pust ud, og rul halebenet lidt fri af gulvet uden at tage tilløb med benene. Sænk langsomt."
  },
  "b10": {
    "name": "Dead bug",
    "en": "Dead bug",
    "time": "3–4 min.",
    "dose": "2 × 6–8 pr. side · 45 sek.",
    "cue": "Lig på ryggen med knæene løftet. Stræk modsatte arm og ben langsomt, mens du puster ud og holder lænden i ro.",
    "alt": "Lav øvelsen på et frit stykke gulv. Du behøver ingen maskine.",
    "home": "Samme øvelse på gulvet. Forkort bevægelsen, hvis lænden løfter sig."
  },
  "step": {
    "name": "Opstigning",
    "en": "Step-up",
    "dose": "2 × 6 pr. ben · 90 sek.",
    "cue": "Sæt hele foden på et stabilt trin. Pres dig op med forreste ben, hold bækkenet lige og sænk kontrolleret. Begynd uden vægt, og tilføj så håndvægte.",
    "home": "Stationær split squat med håndvægte. Stå i skridtstilling og sænk kroppen lodret. Begge fødder bliver i gulvet. Samme antal pr. ben.",
    "time": "4–6 min.",
    "alt": "Brug baglæns udfald i samme antal pr. ben, eller prøv split squat på gulvet.",
    "local": [
      "Split squat",
      "Stationary split squat"
    ]
  },
  "hip": {
    "name": "Hofteløft",
    "en": "Hip thrust",
    "dose": "2 × 8 · 90 sek.",
    "cue": "Støt øverste ryg på en fast bænk. Pres gennem fødderne og løft til en lige linje fra knæ til skuldre. Hold et sekund uden at svaje i lænden.",
    "home": "Glute bridge på gulvet med en håndvægt over hoften. Samme antal og pause.",
    "time": "3–5 min.",
    "alt": "Vælg glute bridge på gulvet.",
    "local": [
      "Glute bridge",
      "Glute bridge"
    ]
  },
  "carry": {
    "name": "Farmers carry",
    "en": "Kettlebell farmer’s carry",
    "time": "3–8 min.",
    "dose": "Efter ugeplanen · 60–90 sek.",
    "cue": "Stil dig mellem to lige tunge kettlebells. Bøj knæ og hofter, tag fat i begge håndtag og rejs dig roligt. Gå med korte skridt, rank krop og én vægt ved hver side. Sæt dem ned, før grebet svigter.",
    "alt": "Brug to lige tunge håndvægte og samme distance. Er der trangt, så gå korte længder og vend i små skridt.",
    "home": "Hold en håndvægt i hver hånd. Markér 5 m på det frie gulv. Fire længder giver 20 m. Vend roligt i flere små skridt, og hold vægtene fri af kroppen.",
    "local": [
      "Farmers carry",
      "Dumbbell farmer’s walk"
    ]
  },
  "sled": {
    "name": "Slædeskub",
    "en": "Sled push",
    "cue": "Læn dig frem mod stængerne med stabil ryg. Spænd op og skub med korte, kraftfulde skridt. Få hele slæden over linjen før vending."
  }
};
