// ============================================================
//  HISTORIEN – Nordlyspiloten
//  Samme format som Ravnetårnets Hemmelighed (se kommentaren øverst i
//  sværd&trolddom/story.js for alle felter). Kort udgave: hvert afsnit har
//  tekst, valg og evt. effekter, kamp, ekstra, billede, billedtekst, stemning.
//
//  Stemninger (baggrundsfarve, se style.css):
//    cockpit, ruin, signal, elevator, by, rum, fare, sejr, død
// ============================================================

window.STORY = {
  titel: "Nordlyspiloten",
  undertitel: "Et rumeventyr hvor DU bestemmer",
  start: 1,
  startGuld: 0,
  startInventar: ["Signalpistol", "Flyverjakke", "Lommelygte"],
  forsidebillede: "assets/art/egne/forside.jpg",
  forsidestemning: "rum",

  kapitler: [
    { titel: "Kapitel 1 · Fem hundrede år for sent", start: 1 },
    {
      titel: "Kapitel 2 · Tycho-stationen", start: 101,
      udstyr: { inventar: ["Signalpistol", "Flyverjakke", "Lommelygte", "Nordlyskrystallen", "Strålepistol"], guld: 0, loeft: { evne: 1, udholdenhed: 2 } },
    },
    {
      titel: "Kapitel 3 · Kometen Hel", start: 201,
      udstyr: { inventar: ["Signalpistol", "Flyverjakke", "Nordlyskrystallen", "Strålepistol", "Kometens kurs"], guld: 4, loeft: { evne: 2, udholdenhed: 4, held: 1 } },
    },
    {
      titel: "Kapitel 4 · Den røde planet", start: 301,
      udstyr: { inventar: ["Signalpistol", "Flyverjakke", "Strålepistol", "Korpsets mærke"], guld: 6, loeft: { evne: 3, udholdenhed: 6, held: 1 } },
    },
    {
      titel: "Kapitel 5 · Titans hemmelighed", start: 401,
      udstyr: { inventar: ["Signalpistol", "Flyverjakke", "Strålepistol", "Korpsets mærke", "Skårsporeren", "Marsskåret", "Brevet hjem"], guld: 8, loeft: { evne: 3, udholdenhed: 8, held: 2 } },
    },
  ],

  genstande: {
    "Signalpistol": { ikon: "🔫", tekst: "En orange nødpistol fra 1958 med tre skud. Den er ikke meget værd mod strålevåben, men den larmer godt." },
    "Flyverjakke": { ikon: "🧥", tekst: "Din gamle læderjakke med Flyvevåbnets mærke. Fem hundrede år gammel og stadig varm." },
    "Lommelygte": { ikon: "🔦", tekst: "En tung metallygte med friske batterier – i hvert fald friske i 1958." },
    "Nordlyskrystallen": { ikon: "💠", tekst: "En grønlig krystal fra Nordlys' motor. Den summer svagt og bliver varm, når du holder den." },
    "Strålepistol": { ikon: "🔫", tekst: "En blank pistol med en lille glasspole i løbet. Den skyder et rødt lyn i stedet for kugler." },
    "Piratsignalet": { ikon: "📻", tekst: "Du har hørt Den Sorte Komets kaldesignal: »Komet til alle skibe«. Nu ved du, hvilken frekvens de bruger." },
    "Flyvejournalen": { ikon: "📓", tekst: "Din egen logbog fra testflyvningen. Den sidste side slutter midt i en sætning." },
    "Korpsets mærke": { ikon: "🎖️", tekst: "Et lille sølvmærke med en raket og en stjerne. Du er officielt medlem af Forsvarskorpset." },
    "Blochs advarsel": { ikon: "💬", tekst: "Professor Bloch: »Krystallen kan åbne en port gennem tiden. Kommer den ind i Vex' maskine, kan han rejse hvorhen han vil.«" },
    "Navigationschippen": { ikon: "💾", tekst: "En lille chip fra en piratrobot. Den kender en hemmelig vej ind gennem isen på kometen Hel." },
    "Kometens kurs": { ikon: "☄️", tekst: "Rask tilstod det: Den Sorte Komets base ligger inde i kometen Hel, som lige nu suser forbi Jupiter." },
    "Miras gæld": { ikon: "🃏", tekst: "Smugleren Mira Kask skylder dig en tjeneste. Det siger hun i hvert fald." },
    "Fangernes hjælp": { ikon: "✊", tekst: "De befriede fanger venter på dit signal. Når du giver det, stormer de ind." },
    "Saboteret reaktor": { ikon: "⚡", tekst: "Du har vendt tre kabler i Vex' reaktor. Hans maskine får kun halv kraft." },
    "Skårsporeren": { ikon: "📡", tekst: "Professor Blochs lille apparat med en nål, der peger mod krystalskår. Den bipper hurtigere, jo tættere du kommer." },
    "Brevet hjem": { ikon: "✉️", tekst: "Et brev til dine forældre i 1958. Du ved ikke, om det nogensinde kommer frem. Men det hjalp at skrive det." },
    "Fotografiet af Karen": { ikon: "🖼️", tekst: "Et gammelt fotografi fra 1958: Løjtnant Karen Lund, din bedste ven og makker, foran sit fly Ravn 2." },
    "Billedet på muren": { ikon: "🗿", tekst: "Et ældgammelt marsmaleri af en kvinde i flyverjakke foran et fly med tallet 2 på halen." },
    "Sandkortet": { ikon: "🗺️", tekst: "Tolos kort over Sandhavet, tegnet på et stykke skind. Det viser, hvor stormene kommer fra." },
    "Marsskåret": { ikon: "💚", tekst: "Et skår af Nordlyskrystallen, stort som en tommelfinger. Det gløder og vil hele tiden den samme vej: mod Saturn." },
    "Karens krystal": { ikon: "💎", tekst: "Krystallen fra Karens fly, Ravn 2. Den har sovet i 48 år, men nu summer den igen." },

    // Brugbare ting
    "Nødration": { ikon: "🥫", tekst: "En dåse fra Nordlys' nødkasse. Corned beef fra 1958 – mod alle odds stadig spiselig.", brug: { udholdenhed: 4 } },
    "Medipen": { ikon: "💉", tekst: "En lille sølvpen fra fremtiden. Tryk den mod huden, så lukker sårene sig.", brug: { udholdenhed: 8 } },
    "Skjoldbælte": { ikon: "🛡️", tekst: "Et bælte, der kan lave et skjold af blåt lys. Batteriet holder til ét skud.", brug: { udholdenhed: 5, held: 1 } },
    "Månekaffe": { ikon: "☕", tekst: "En termokande med stærk, sort kaffe fra Tycho-stationen. Den smager af jern.", brug: { udholdenhed: 3, held: 1 } },
    "Kanalfrugt": { ikon: "🍐", tekst: "En lilla frugt fra Mars' kanaler. Den smager af pære og peber.", brug: { udholdenhed: 5 } },
  },

  foelgesvende: {
    "OTTO": { ikon: "🤖", tekst: "En svævende robot af messing, rund som en bowlingkugle, med ét blåt øje. Bygget til at samle skrot. Taler alt for meget.", chance: 0.4, skade: 1, handling: "OTTO sender et lille blåt lyn mod fjenden" },
    "Strand": { ikon: "👩‍✈️", tekst: "Kaptajn Ilya Strand fra Forsvarskorpset. Hun skyder hurtigere, end hun taler.", chance: 0.45, skade: 2, handling: "Strand skyder et rødt lyn" },
    "Mira": { ikon: "🃏", tekst: "Smugleren Mira Kask. Hun snyder i kort og slås med en elektrisk stav.", chance: 0.35, skade: 2, handling: "Mira slår med sin elektriske stav" },
    "Tolo": { ikon: "🏜️", tekst: "En høj marsboer med kobberfarvet hud og en lang kappe. Han kender Sandhavet bedre end nogen anden.", chance: 0.4, skade: 2, handling: "Tolo svinger sin lange ørkenstav" },
  },

  praestationer: [
    { id: "otto", titel: "En ven af messing", tekst: "Lod OTTO følge med dig.", afsnit: 2 },
    { id: "krystal", titel: "Motorens hjerte", tekst: "Fandt Nordlyskrystallen i vraget.", ting: "Nordlyskrystallen" },
    { id: "luftkamp", titel: "Stadig pilot", tekst: "Vandt din første luftkamp i år 2458.", afsnit: 10 },
    { id: "antik", titel: "Ægte antik", tekst: "Solgte din lommelygte fra 1958 som museumsgenstand.", afsnit: 108 },
    { id: "forraeder", titel: "Forræderen", tekst: "Afslørede forræderen i Forsvarskorpset.", afsnit: 122 },
    { id: "befrier", titel: "Fangernes helt", tekst: "Befriede fangerne inde i kometen.", ting: "Fangernes hjælp" },
    { id: "sabotoer", titel: "Sabotør", tekst: "Saboterede Vex' reaktor.", ting: "Saboteret reaktor" },
    { id: "vex", titel: "Admiralens fald", tekst: "Besejrede Admiral Vex.", afsnit: 216 },
    { id: "hjem", titel: "Hjem til 1958", tekst: "Fløj gennem tidsporten og kom hjem.", afsnit: 219 },
    { id: "bliv", titel: "Fremtidens pilot", tekst: "Lukkede tidsporten for altid og blev i år 2458.", afsnit: 218 },
    { id: "tolo", titel: "Ørkenens ven", tekst: "Fik marsboeren Tolo som guide gennem Sandhavet.", afsnit: 306 },
    { id: "muren", titel: "Billedet på muren", tekst: "Fandt spor efter Ravn 2 i Mars' ruiner.", ting: "Billedet på muren" },
    { id: "skaar", titel: "Det første skår", tekst: "Fandt krystalskåret på Mars.", ting: "Marsskåret" },
    { id: "karen", titel: "Gamle venner", tekst: "Fandt din makker Karen Lund efter 500 år – eller 48.", nogenAfsnit: [405, 407] },
    { id: "barnebarn", titel: "Bedstemors dreng", tekst: "Lod Karen tale sin barnebarn til fornuft.", afsnit: 411 },
    { id: "ringene", titel: "Ringenes løfte", tekst: "Knuste begge krystaller i Saturns ringe.", afsnit: 417 },
    { id: "brevet", titel: "Et brev til 1958", tekst: "Sendte et brev hjem med Karen.", afsnit: 418 },
  ],

  intro:
    "Grønland, den 3. marts 1958. Du er testpilot i Flyvevåbnet og sidder i cockpittet på Nordlys, et hemmeligt raketfly, der skal flyve højere end noget fly før det.\n\n" +
    "Højt over isen ser du et nordlys, der ikke ligner noget, du har set før. Det er grønt som glas og drejer rundt som en hvirvelvind. Instrumenterne går amok, og så bliver alting hvidt.\n\n" +
    "Slå dine evner med terningerne, og find ud af, hvor (og hvornår) du er landet.",

  afsnit: {
    1: {
      kapitel: "Kapitel 1 · Fem hundrede år for sent",
      stemning: "cockpit",
      billede: "assets/art/egne/vraget.jpg",
      billedtekst: "Nordlys ligger knust mellem ruinerne",
      tekst:
        "Du vågner med smag af blod i munden. Cockpittets glas er revnet, og udenfor er himlen orange. Nordlys ligger på maven i et krater, og rundt om dig rejser sig ruiner af huse, dækket af slyngplanter, der lyser svagt i skumringen.\n\n" +
        "Uret på instrumentbrættet er gået i stå. Radioen knitrer. Og på den anden side af glasset svæver noget rundt og blankt, med ét blåt øje, der kigger direkte på dig. Det banker på glasset. Høfligt.",
      valg: [
        { tekst: "Åbn cockpittet og se, hvad det er", til: 2 },
        { tekst: "Bliv siddende og lyt til radioen", til: 3 },
      ],
    },

    2: {
      stemning: "ruin",
      billede: "assets/art/egne/otto.jpg",
      billedtekst: "Skrotrobotten OTTO",
      tekst:
        "Cockpittet går op med et hvæs. Den runde ting svæver tilbage og bukker i luften. \"God aften! Jeg er OTTO, skrotsamler af tredje klasse. Undskyld, at jeg banker, men De sidder i mit skrot.\"\n\n" +
        "Den kigger på din jakke og blinker. \"Flyvevåbnet? Det har jeg kun læst om på museet. De er vist en anelse forsinket. Det er år 2458, og De befinder Dem i ruinerne af det gamle København.\"\n\n" +
        "Den peger med en lille tang op mod himlen. Højt over ruinerne svæver en hel by af glas og guld mellem skyerne. \"Nova Hafnia. Derop skal folk som Dem. Hernede er der skrotgribbe, og de er ikke høflige.\"",
      effekter: { foelge: "OTTO", husk: "OTTO fulgte med" },
      ekstra: [
        { kraever: "Piratsignalet", tekst: "Da du fortæller om stemmen i radioen, falder OTTOs øje sammen til en lille prik. \"Den Sorte Komet? Her? Så skal vi skynde os.\"" },
      ],
      valg: [
        { tekst: "Bed OTTO om at vise vej til byen i skyerne", til: 4 },
        { tekst: "Gennemsøg vraget af Nordlys først", til: 5 },
      ],
    },

    3: {
      stemning: "signal",
      tekst:
        "Du drejer på radioens knap. Mellem hylen og knitren dukker en stemme op, kold og glat som is.\n\n" +
        "\"Komet til alle skibe. Et fartøj af ukendt type er faldet ned i ruinzone syv. Motoren udsender nordlysstråling. Find det, før Forsvarskorpset gør det. Admiral Vex vil have det helt.\"\n\n" +
        "Stemmen forsvinder. Ude på den anden side af glasset banker den runde ting igen, lidt mere utålmodigt.",
      effekter: { giv: "Piratsignalet" },
      valg: [
        { tekst: "Åbn cockpittet", til: 2 },
      ],
    },

    4: {
      stemning: "ruin",
      billede: "assets/art/egne/rundetaarn.jpg",
      billedtekst: "Rundetårn og lyselevatoren",
      tekst:
        "Du følger gennem gader, hvor træerne vokser ud af gamle sporvogne. Så står du pludselig foran et tårn, du kender: Rundetårn. Det er sort af ælde, men det står endnu, og fra toppen skyder en søjle af blåt lys op mod byen i skyerne.\n\n" +
        "Ved foden af tårnet står en vagt i sølvfarvet rustning med en strålepistol i hånden. \"Stop,\" siger hun. \"Lyselevatoren er kun for borgere af Nova Hafnia. Hvor er dit adgangskort?\"",
      ekstra: [
        { husker: "OTTO fulgte med", tekst: "OTTO gemmer sig bag din skulder. \"Hun kan ikke lide skrotsamlere,\" hvisker den." },
      ],
      valg: [
        { tekst: "Forklar, hvem du er, og hvor du kommer fra", test: "karisma", til: 7, ellers: 6 },
        { tekst: "Vis hende Nordlyskrystallen", til: 7, kraever: "Nordlyskrystallen" },
        { tekst: "Bed OTTO om at snyde elevatorens lås", husker: "OTTO fulgte med", test: "held", til: 7, ellers: 6 },
      ],
    },

    5: {
      stemning: "fare",
      billede: "assets/art/egne/skrotgrib.jpg",
      billedtekst: "En skrotgrib angriber",
      tekst:
        "Du kravler ned i vraget. Nødkassen er der endnu, og bag motorens knuste skærm sidder en grøn krystal, der aldrig var med på tegningerne. Den summer, når du rører den, og den er varm som en kop kaffe.\n\n" +
        "Du har lige stukket den i lommen, da en skygge falder over krateret. En kæmpestor fugl af rustent metal lander på Nordlys' hale. Den har knive i stedet for fjer, og den skriger som en motorsav.",
      effekter: { giv: ["Nordlyskrystallen", "Nødration", "Flyvejournalen"], husk: "Fandt krystallen" },
      kamp: { navn: "Skrotgrib", evne: 7, udholdenhed: 7 },
      flygt: { tekst: "Løb væk fra vraget", til: 4 },
      valg: [
        { tekst: "Skynd dig væk fra krateret, før der kommer flere", til: 4 },
      ],
    },

    6: {
      stemning: "fare",
      billede: "assets/art/egne/kometpirat.jpg",
      billedtekst: "Pirater fra Den Sorte Komet",
      tekst:
        "Vagten løfter sin pistol. Men før hun kan sige mere, flænges himlen af en hylende lyd. Et sort rumskib med en hale af røde flammer suser hen over ruinerne, og to skikkelser springer ned fra det på raketstøvler.\n\n" +
        "\"Pirater!\" råber vagten og kaster sig i dækning. Den ene pirat lander lige foran dig, med et sort kometmærke på hjelmen og en strålepistol, der allerede gløder.",
      kamp: { navn: "Kometpirat", evne: 8, udholdenhed: 8 },
      valg: [
        { tekst: "Tag piratens strålepistol og løb ind i lyset", til: 7 },
      ],
    },

    7: {
      stemning: "elevator",
      billede: "assets/art/egne/nova-hafnia.jpg",
      billedtekst: "Nova Hafnia mellem skyerne",
      tekst:
        "Du træder ind i den blå søjle, og jorden forsvinder under dig. Du svæver opad som en fjer, forbi Rundetårns sorte top, forbi skyerne, og så breder byen sig ud foran dig.\n\n" +
        "Nova Hafnia er bygget af glas og guld. Spir og kupler hænger i luften, forbundet af broer, der ser ud til at være lavet af lys. Små raketskibe suser mellem tårnene som bier, og et sted spiller et orkester musik, du aldrig har hørt før.",
      varianter: [
        { kraever: "Strålepistol", tekst:
          "Du griber piratens pistol fra jorden og springer ind i den blå søjle, mens vagten skyder efter den anden pirat. Jorden forsvinder under dig, og du svæver op forbi Rundetårns sorte top og gennem skyerne.\n\n" +
          "Nova Hafnia er bygget af glas og guld. Spir og kupler hænger i luften, forbundet af broer, der ser ud til at være lavet af lys. Små raketskibe suser mellem tårnene som bier. Men nede under dig stiger der røg op fra ruinerne." },
      ],
      valg: [
        { tekst: "Træd ud på landingsplatformen", til: 8 },
      ],
    },

    8: {
      stemning: "by",
      billede: "assets/art/egne/kaptajn-strand.jpg",
      billedtekst: "Kaptajn Ilya Strand",
      tekst:
        "På landingsplatformen venter en kvinde i hvid uniform med en rød stribe ned ad ærmet. Hun har kort, sølvgråt hår og et ar over øjenbrynet. \"Kaptajn Ilya Strand, Forsvarskorpset,\" siger hun. \"Vi så dit fartøj falde ned. Og jeg har set det før – i historiebøgerne.\"\n\n" +
        "Hun ser på dig, som om du er et spøgelse. \"Nordlys. Forsvandt over Grønland i 1958. Du skulle have været død i fem hundrede år.\"\n\n" +
        "Så begynder sirenerne at hyle. Over byens kant dukker tre sorte skibe op med røde flammehaler. \"Den Sorte Komet,\" siger Strand mellem tænderne. \"De er kommet efter dig.\" Hun peger på en lille sølvfarvet jager. \"Kan du stadig flyve, pilot?\"",
      effekter: { giv: "Medipen" },
      ekstra: [
        { kraever: "Nordlyskrystallen", tekst: "Krystallen i din lomme bliver pludselig brændende varm. Strand ser den gløde gennem stoffet, og hendes øjne bliver store. \"Så det er derfor, de vil have dig.\"" },
        { kraever: "Piratsignalet", tekst: "\"Jeg kender deres frekvens,\" siger du. Strand nikker langsomt. \"Så kan vi høre, hvad de siger til hinanden. Godt.\"" },
      ],
      valg: [
        { tekst: "»Om jeg kan flyve?« Spring ind i jageren", til: 9 },
      ],
    },

    9: {
      stemning: "rum",
      billede: "assets/art/egne/luftkamp.jpg",
      billedtekst: "Luftkamp over Nova Hafnia",
      tekst:
        "Jageren er lettere end noget, du har fløjet. Den adlyder, før du næsten har tænkt tanken. Du suser ud mellem tårnene med Strand i højttaleren og en pirat lige i hælene.\n\n" +
        "Han skyder røde lyn efter dig. Du trækker op, ruller rundt og ender bag ham. Gamle vaner sidder i fingrene. Nu er det dig, der jager.",
      ekstra: [
        { kraever: "Piratsignalet", tekst: "I højttaleren hører du piraterne råbe til hinanden på deres egen frekvens. Du ved præcis, hvilken vej han vil dreje." },
      ],
      kamp: { navn: "Kometjager", evne: 8, udholdenhed: 10 },
      valg: [
        { tekst: "Vend tilbage til landingsplatformen", til: 10 },
      ],
    },

    10: {
      stemning: "sejr",
      billede: "assets/art/egne/admiral-vex.jpg",
      billedtekst: "Admiral Vex på skærmen",
      tekst:
        "Piratjageren spinder ned mod ruinerne i en sky af røg, og de to andre skibe vender om og flygter. Da du lander, står halvdelen af Nova Hafnia på platformen og klapper.\n\n" +
        "Strand giver dig hånden. \"Ikke dårligt for en pilot på fem hundrede år.\" Men så blinker alle skærme i byen på én gang, og et ansigt dukker op: en mand med sort kappe, sølvhvidt hår og et smil uden varme. \"Admiral Vex af Den Sorte Komet,\" siger han. \"Velkommen til fremtiden, pilot. Du har noget, der tilhører mig. Jeg kommer og henter det.\"\n\n" +
        "Skærmene bliver sorte. Strand ser på dig. \"Velkommen til Forsvarskorpset,\" siger hun stille. \"Det ser ud til, at du får brug for os. Og vi for dig.\"",
      ekstra: [
        { husker: "OTTO fulgte med", tekst: "OTTO svæver ned på din skulder. \"Jeg har besluttet, at jeg ikke er skrotsamler længere,\" siger den. \"Jeg er nu pilotassistent. Det lyder bedre.\"" },
      ],
      slut: "sejr",
      slutnavn: "Velkommen til fremtiden",
      fortsaet: { til: 101, tekst: "Fortsæt til kapitel 2: Tycho-stationen" },
    },

    // ==========================================================
    //  KAPITEL 2 · TYCHO-STATIONEN
    // ==========================================================

    101: {
      kapitel: "Kapitel 2 · Tycho-stationen",
      stemning: "by",
      billede: "assets/art/egne/bloch-laboratoriet.jpg",
      billedtekst: "Professor Bloch og krystallen",
      tekst:
        "Tre uger er gået. Du har lært at flyve Korpsets jagere, spise mad, der kommer ud af en væg, og ikke falde ned fra broerne af lys. Strand har sat et lille sølvmærke på din jakke. \"Så er det officielt,\" sagde hun. \"Du er en af os.\"\n\n" +
        "I dag står I i Professor Halvard Blochs laboratorium. Den gamle videnskabsmand har hvidt hår, der stritter til alle sider, og briller med fire linser. Midt i rummet svæver Nordlyskrystallen i en kegle af lys.\n\n" +
        "\"Den er ikke fra din motor,\" siger Bloch. \"Den blev skabt i det øjeblik, du fløj ind i nordlyset. Den er et stykke af selve tiden. Og Admiral Vex' skibe er set omkring Månen, hvor de køber dele til en maskine. En meget stor maskine.\"\n\n" +
        "Strand slår en mappe op. \"På Tycho-stationen på Månen sidder en smugler, Mira Kask. Hun har solgt dele til Vex. Vi flyver derop i forklædning og finder ud af, hvor hans base ligger.\"",
      effekter: { udholdenhed: 30, held: 6, guld: 5, giv: ["Korpsets mærke", "Nordlyskrystallen"] },
      ekstra: [
        { glemt: "Fandt krystallen", tekst: "\"Vi hentede vraget af dit fly,\" tilføjer Bloch. \"Krystallen sad bag motorskærmen. Du må hellere passe på den. Den vil gerne være hos dig.\"" },
        { husker: "OTTO fulgte med", tekst: "OTTO svæver rundt om krystallen og spejler sig i den. \"Jeg har pudset mig selv til lejligheden,\" siger den." },
      ],
      valg: [
        { tekst: "Spørg professoren, hvad krystallen kan", til: 103, mangler: "Blochs advarsel" },
        { tekst: "Gå om bord på fragtskibet Gråspurven", til: 102 },
      ],
    },

    103: {
      stemning: "by",
      tekst:
        "Bloch tager brillerne af og gnider øjnene. \"Krystallen kan åbne en port gennem tiden. Den åbnede en, da du fløj ind i nordlyset, og den lukkede sig bag dig.\"\n\n" +
        "Han ser alvorligt på dig. \"Kommer den ind i den rigtige maskine, kan den åbne porten igen, når som helst og hvor som helst. Måske tilbage til 1958.\" Han tøver. \"Måske kunne du komme hjem. Men hvis Vex får den, kan han rejse tilbage til en tid, hvor ingen har strålevåben. Han kunne erobre hele fortiden.\"\n\n" +
        "Han rækker dig en lille termokande. \"Kaffe. Du får brug for den.\"",
      effekter: { giv: ["Blochs advarsel", "Månekaffe"] },
      valg: [
        { tekst: "Gå om bord på fragtskibet Gråspurven", til: 102 },
      ],
    },

    102: {
      stemning: "rum",
      billede: "assets/art/egne/graaspurven.jpg",
      billedtekst: "Gråspurven på vej mod Månen",
      tekst:
        "Gråspurven er et gammelt fragtskib med buler i skroget og en kaffemaskine, der lyder som en ko. Strand har taget en skindjakke på og bundet et rødt tørklæde om håret, så hun ligner en smugler. Du sidder ved roret.\n\n" +
        "Halvvejs mod Månen hyler alarmen. Et regn af sten kommer imod jer, nogle små som ærter, andre store som huse. \"Meteorer!\" råber Strand. \"Du er piloten!\"",
      effekter: { foelge: "Strand" },
      valg: [
        { tekst: "Styr igennem meteorregnen", test: "held", til: 104, ellers: 105 },
      ],
    },

    105: {
      stemning: "fare",
      tekst:
        "Du drejer, ruller og drejer igen, men en sten på størrelse med et køleskab rammer skroget. Gråspurven ryster, og du slår hovedet mod instrumentbrættet. Strand slukker en lille brand med sin jakke.\n\n" +
        "\"Ikke dårligt,\" siger hun og hoster. \"Vi lever da.\"",
      effekter: { udholdenhed: -3 },
      valg: [
        { tekst: "Land på Månen", til: 104 },
      ],
    },

    104: {
      stemning: "signal",
      billede: "assets/art/egne/tycho-stationen.jpg",
      billedtekst: "Tycho-stationen i månekrateret",
      tekst:
        "Tycho-stationen ligger nede i et stort krater under en kuppel af glas. Indenfor er der larm og lys over det hele: neonskilte, boder, robotter, der sælger stegte rumsnegle, og mennesker fra hele solsystemet med hjelme under armen.\n\n" +
        "\"Mira Kask sidder altid i kantinen Den Røde Planet,\" siger Strand lavt. \"Men vi har god tid, til hun er færdig med sit kortspil. Hold øjnene åbne. Vex har ører overalt her.\"",
      ekstra: [
        { husker: "OTTO fulgte med", tekst: "OTTO er allerede halvvejs inde i en butik med et skilt, hvor der står ROBOTDELE – BRUGTE OG NÆSTEN BRUGTE." },
      ],
      valg: [
        { tekst: "Gå direkte til kantinen Den Røde Planet", til: 106 },
        { tekst: "Kig på markedet", til: 107 },
        { tekst: "Følg efter OTTO ind i robotbutikken", til: 109, husker: "OTTO fulgte med", mangler: "Navigationschippen" },
      ],
    },

    107: {
      stemning: "signal",
      tekst:
        "Markedet er et virvar af boder. En mand med tre øjenklapper sælger medipens. En robot med seks arme sælger skjoldbælter, der \"næsten aldrig eksploderer\". Og bag en disk med glasmontrer sidder en lille, tyk antikhandler og stirrer på din lommelygte.\n\n" +
        "\"Er det …\" Han rækker ud med rystende fingre. \"Er det en ægte lommelygte fra det tyvende århundrede? Med batterier? Jeg giver otte kreditter for den!\"",
      valg: [
        { tekst: "Sælg lommelygten til antikhandleren", til: 108, kraever: "Lommelygte" },
        { tekst: "Køb en medipen (3 kreditter)", til: 110, kraeverGuld: 3, mangler: "Medipen" },
        { tekst: "Køb et skjoldbælte (5 kreditter)", til: 111, kraeverGuld: 5, mangler: "Skjoldbælte" },
        { tekst: "Gå videre til kantinen Den Røde Planet", til: 106 },
      ],
    },

    108: {
      stemning: "signal",
      tekst:
        "Antikhandleren tager lommelygten med begge hænder, som om den var lavet af guld. Han tænder og slukker den tre gange og klapper i hænderne. \"Det skal på museum!\"\n\n" +
        "Han tæller otte kreditter op på disken. Du har aldrig solgt noget så let.",
      effekter: { guld: 8, tag: "Lommelygte" },
      valg: [
        { tekst: "Se dig om på markedet igen", til: 107 },
      ],
    },

    110: {
      stemning: "signal",
      tekst: "Manden med de tre øjenklapper lægger en sølvpen i din hånd. \"Tryk den mod huden, når det gør ondt,\" siger han. \"Og det kommer det til at gøre her.\"",
      effekter: { guld: -3, giv: "Medipen" },
      valg: [{ tekst: "Se dig om på markedet igen", til: 107 }],
    },

    111: {
      stemning: "signal",
      tekst: "Robotten med de seks arme spænder bæltet om livet på dig. \"Tryk på spændet, så kommer skjoldet,\" siger den. \"Det holder til ét skud. Måske to. Ingen garanti.\"",
      effekter: { guld: -5, giv: "Skjoldbælte" },
      valg: [{ tekst: "Se dig om på markedet igen", til: 107 }],
    },

    109: {
      stemning: "signal",
      billede: "assets/art/egne/robotbutikken.jpg",
      billedtekst: "Den gamle robot i butikken",
      tekst:
        "Butikken er fuld af arme, ben, hoveder og hjul i store bunker. Bag disken sidder en gammel robot, lige så rusten som en gammel cykel. Den og OTTO blinker til hinanden med deres øjne i lang tid. Det er vist sådan, robotter sladrer.\n\n" +
        "Til sidst svæver OTTO tilbage til dig med en lille chip i tangen. \"Min nye ven siger, at en piratrobot solgte denne her i sidste uge for at købe olie. Den har en kort over en hemmelig vej ind gennem isen på en komet. Hvilken komet, vidste den ikke.\"",
      effekter: { giv: "Navigationschippen" },
      valg: [
        { tekst: "Gå til kantinen Den Røde Planet", til: 106 },
        { tekst: "Kig på markedet", til: 107 },
      ],
    },

    106: {
      stemning: "signal",
      billede: "assets/art/egne/den-roede-planet.jpg",
      billedtekst: "Kantinen Den Røde Planet",
      tekst:
        "Den Røde Planet er mørk og røget. En robot spiller jazz på et klaver uden tangenter, og bag baren står en bartender med grøn hud og fire arme. I et hjørne sidder en kvinde med kort, sort hår, en guldring i øret og en elektrisk stav lænet op ad stolen. Hun spiller kort med tre minearbejdere og vinder.\n\n" +
        "\"Mira Kask,\" hvisker Strand. \"Lad mig snakke – nej, vent. Hun kender mit ansigt. Du må gøre det.\"\n\n" +
        "Mira ser op, da du sætter dig. \"Nyt ansigt,\" siger hun. \"Og en jakke fra et museum. Hvad vil du?\"",
      valg: [
        { tekst: "Betal hende for oplysninger om Vex (5 kreditter)", til: 113, kraeverGuld: 5 },
        { tekst: "Snak med hende og vind hendes tillid", test: "karisma", til: 113, ellers: 112 },
        { tekst: "Udfordr hende til et spil kort om oplysningerne", test: "held", til: 114, ellers: 112 },
      ],
    },

    114: {
      stemning: "signal",
      tekst:
        "Kortene glider over bordet. Mira snyder – du ser et es forsvinde op i hendes ærme – men du snyder bedre. Det lærte du i kasernen i 1958, hvor ingen havde andet at lave om vinteren.\n\n" +
        "Mira ser på dine kort og griner højt. \"Ingen har slået mig i to år. Fint. Du får hvad du vil have. Og jeg skylder dig én.\"",
      effekter: { giv: "Miras gæld", husk: "Mira er din ven", foelge: "Mira" },
      valg: [{ tekst: "Hør, hvad hun ved om Vex", til: 113 }],
    },

    112: {
      stemning: "fare",
      billede: "assets/art/egne/kantineslagsmaal.jpg",
      billedtekst: "Slagsmål i kantinen",
      tekst:
        "Mira trækker på skuldrene. \"Jeg sælger ikke til folk, jeg ikke kender.\" Men to mænd ved baren har vendt sig om. De har sorte kometmærker på jakkerne. \"Det er ham,\" siger den ene. \"Ham fra 1958. Admiralen betaler godt for ham.\"\n\n" +
        "Stole vælter. Strand er allerede oppe med pistolen. Mira griber sin elektriske stav. \"Ikke i MIN kantine!\" råber hun.",
      kamp: [
        { navn: "Kometpirat", evne: 7, udholdenhed: 6 },
        { navn: "Kometpirat med kniv", evne: 8, udholdenhed: 7 },
      ],
      valg: [{ tekst: "Se på Mira, mens røgen letter", til: 113 }],
    },

    113: {
      stemning: "signal",
      tekst:
        "Mira lægger sine kort fra sig. \"Vex har købt dele fra mig i et halvt år. Magneter. Kølerør. En ring af metal, der er tredive meter bred. Han sagde, det var til en port.\" Hun ser på dig. \"Og så ville han vide alt om et nordlys over Grønland for fem hundrede år siden. Jeg troede, han var skør.\"\n\n" +
        "\"Hvor er hans base?\" spørger Strand. Mira ryster på hovedet. \"Det fortæller han ikke. Men hans folk kommer altid tilbage med is på støvlerne. Og nogen i jeres Korps fortæller ham alt, hvad I gør. Hvordan tror du ellers, han vidste, I kom?\"\n\n" +
        "I det samme slukker alt lyset i kantinen. Gennem vinduet ser du sorte skikkelser med raketstøvler lande på taget af markedet.",
      ekstra: [
        { husker: "Mira er din ven", tekst: "\"Jeg kender en vej ud,\" hvisker Mira. \"Følg mig.\" Hun griber sin stav og går med dig." },
      ],
      valg: [
        { tekst: "Flygt gennem de gamle isminer under stationen", til: 115 },
        { tekst: "Løb direkte mod havnen og Gråspurven", til: 116 },
      ],
    },

    115: {
      stemning: "ruin",
      billede: "assets/art/egne/isminerne.jpg",
      billedtekst: "Isminerne under Månen",
      tekst:
        "Under stationen ligger de gamle miner, hvor man engang huggede is ud af Månen til drikkevand. Tunnelerne er kolde, stille og helt mørke, og på væggene glimter isen som glas.\n\n" +
        "Strand tænder sin hjelmlampe, men den flimrer og går ud. \"Kulden,\" mumler hun. Et sted foran jer hører du vand dryppe ned i en kløft, som du ikke kan se.",
      valg: [
        { tekst: "Tænd din gamle lommelygte", til: 117, kraever: "Lommelygte" },
        { tekst: "Lad OTTO lyse vejen med sit blå øje", til: 117, husker: "OTTO fulgte med" },
        { tekst: "Gå videre i mørket og håb det bedste", test: "held", til: 117, ellers: 118 },
      ],
    },

    118: {
      stemning: "fare",
      tekst:
        "Gulvet forsvinder under dig. Du glider ned ad en isvæg og lander hårdt på en kant langt nede. Det gør ondt alle steder.\n\n" +
        "Strand kaster et reb ned. Det tager lang tid at kravle op igen, og da du endelig står ved siden af hende, ryster du af kulde.",
      effekter: { udholdenhed: -4 },
      valg: [{ tekst: "Fortsæt mod havnen", til: 117 }],
    },

    116: {
      stemning: "fare",
      tekst:
        "Du løber gennem markedet med Strand lige bag dig. Boder vælter, og en robot råber efter dig, fordi du trådte på dens fod. Ved havnen står Gråspurven, men foran den står en vagtrobot på tre meter med en kanon i stedet for arme. Den er malet sort med et rødt kometmærke.\n\n" +
        "\"Adgang nægtet,\" siger den med en stemme som en tom tønde.",
      kamp: { navn: "Piraternes vagtrobot", evne: 9, udholdenhed: 10 },
      flygt: { tekst: "Løb tilbage og tag vejen gennem isminerne", til: 115 },
      valg: [{ tekst: "Løb hen til Gråspurven", til: 117 }],
    },

    117: {
      stemning: "fare",
      billede: "assets/art/egne/forraederen.jpg",
      billedtekst: "Løjtnant Rask og forræderiet",
      tekst:
        "Ved Gråspurvens rampe står en ung mand i Korpsets hvide uniform: Løjtnant Rask, Strands egen næstkommanderende. Du har spist morgenmad med ham hver dag i tre uger.\n\n" +
        "Han har en pistol i hånden, og den peger på Strand. \"Undskyld, kaptajn,\" siger han. \"Men Admiral Vex betaler bedre end Korpset. Og han lovede mig et helt land i fortiden.\" Han rækker den anden hånd frem mod dig. \"Krystallen. Nu. Eller hun dør.\"",
      valg: [
        { tekst: "Giv ham krystallen", til: 119 },
        { tekst: "Spring på ham, før han når at skyde", til: 120 },
        { tekst: "Giv OTTO et lille nik", til: 121, husker: "OTTO fulgte med" },
        { tekst: "Kald på Mira", til: 121, husker: "Mira er din ven" },
      ],
    },

    119: {
      stemning: "død",
      tekst:
        "Du lægger krystallen i Rasks hånd. Han smiler, træder baglæns ind i en lille piratjager og er væk, før Strand har rejst sig.\n\n" +
        "Fire dage senere åbner en grøn port sig ude i rummet, og Den Sorte Komet flyver gennem den. På Jorden forsvinder hele byer og bliver erstattet af andre. Historiebøgerne skriver sig selv om. Og i den nye historie er der ingen, der nogensinde har hørt om en testpilot fra 1958.",
      effekter: { tag: "Nordlyskrystallen" },
      slut: "død",
      slutnavn: "Tiden tilhører Vex",
    },

    120: {
      stemning: "fare",
      tekst: "Du kaster dig frem. Rasks skud suser forbi dit øre og laver et sort hul i Gråspurvens skrog. Så ruller I rundt på rampen.",
      kamp: { navn: "Løjtnant Rask", evne: 9, udholdenhed: 9 },
      valg: [{ tekst: "Tving ham til at tale", til: 122 }],
    },

    121: {
      stemning: "fare",
      tekst: "Et blåt lyn eller en elektrisk stav – Rask ser det ikke komme. Han vakler, pistolen flyver ud af hånden på ham, og du er over ham, før han når at gribe den igen.",
      ekstra: [
        { husker: "OTTO fulgte med", tekst: "OTTO tænder sit øje på fuld styrke, lige ind i Rasks ansigt." },
        { husker: "Mira er din ven", tekst: "Mira dukker op bag ham med sin stav. \"Hej, skat,\" siger hun." },
      ],
      kamp: { navn: "Løjtnant Rask (blændet)", evne: 7, udholdenhed: 6 },
      valg: [{ tekst: "Tving ham til at tale", til: 122 }],
    },

    122: {
      stemning: "by",
      tekst:
        "Rask sidder bundet til en stol i Gråspurvens lastrum. Han ser ikke længere så kæk ud. \"Vex' base ligger inde i kometen Hel,\" mumler han. \"Den er hul indeni som et æble uden kerne. Lige nu er den på vej forbi Jupiter. Han har bygget en port derinde – en kæmpe ring. Den mangler kun én ting.\"\n\n" +
        "Han ser på din lomme, hvor krystallen gløder. \"Han kommer efter dig, uanset hvad. Han har ventet hele sit liv på den sten.\"",
      effekter: { giv: "Kometens kurs", husk: "Afslørede Rask" },
      ekstra: [
        { kraever: "Navigationschippen", tekst: "OTTO sætter navigationschippen ind i skibets computer. Et kort over en komet lyser op med en tynd, rød streg ind gennem isen. \"Kometen Hel,\" siger OTTO. \"Det var den, chippen kendte.\"" },
      ],
      valg: [{ tekst: "Flyv hjem til Nova Hafnia", til: 123 }],
    },

    123: {
      stemning: "sejr",
      billede: "assets/art/egne/jorden-stiger-op.jpg",
      billedtekst: "Jorden stiger op over Månen",
      tekst:
        "Gråspurven letter fra Tycho-stationen med et hul i skroget og en forræder i lastrummet. Over Månens kant stiger Jorden op, blå og hvid, og du tænker på, at et sted dernede, fem hundrede år borte, sidder dine forældre stadig og venter på et brev.\n\n" +
        "Strand sætter sig ved siden af dig i cockpittet. \"Nu ved vi, hvor han er,\" siger hun. \"Så nu tager vi hen og henter ham.\"",
      ekstra: [
        { husker: "Mira er din ven", tekst: "Mira sidder bagest og blander kort. \"Jeg tager med,\" siger hun. \"Vex skylder mig penge for en ring på tredive meter.\"" },
      ],
      slut: "sejr",
      slutnavn: "Forræderen på Månen",
      fortsaet: { til: 201, tekst: "Fortsæt til kapitel 3: Kometen Hel" },
    },

    // ==========================================================
    //  KAPITEL 3 · KOMETEN HEL
    // ==========================================================

    201: {
      kapitel: "Kapitel 3 · Kometen Hel",
      stemning: "rum",
      billede: "assets/art/egne/flaaden.jpg",
      billedtekst: "Korpsets flåde på vej mod Jupiter",
      tekst:
        "Hele Forsvarskorpsets flåde er på vej mod Jupiter: tolv sølvfarvede jagere, to store krydsere og Gråspurven, der humper bagefter med et nyt stykke metal svejset over hullet i skroget.\n\n" +
        "Foran jer vokser Jupiter, stor og stribet som en kæmpe marmorkugle. Og foran Jupiter suser kometen Hel, en bjergstor klump af is og sten med en hale af hvidt lys, der er tusinder af kilometer lang.\n\n" +
        "Strand står ved kortbordet. \"Vi kan angribe direkte med jagerne,\" siger hun. \"Eller vi kan prøve at snige os ind. Det er din krystal, Vex vil have. Så det er dit valg, pilot.\"",
      effekter: { udholdenhed: 30, held: 6, foelge: "Strand" },
      ekstra: [
        { husker: "OTTO fulgte med", tekst: "OTTO har malet et lille Korps-mærke på sin messing. Det er lidt skævt." },
        { husker: "Mira er din ven", tekst: "Mira sidder på kortbordet og dingler med benene. \"Jeg kender piraternes hangar. Hvis I bare kan komme derind uden at blive skudt i stykker.\"" },
      ],
      valg: [
        { tekst: "Før jagerne an i et direkte angreb", til: 202 },
        { tekst: "Snig dig ind i en erobret piratfærge", til: 203 },
        { tekst: "Følg navigationschippens hemmelige vej gennem isen", til: 204, kraever: "Navigationschippen" },
      ],
    },

    202: {
      stemning: "fare",
      billede: "assets/art/egne/rumslag.jpg",
      billedtekst: "Slaget ved kometen Hel",
      tekst:
        "Kometens is åbner sig som en mund, og sorte piratjagere vælter ud af den i hundredvis. Rummet bliver fyldt af røde og blå lyn. To piratjagere sætter sig efter dig, og du hører Strand råbe i højttaleren: \"Bag dig! Bag dig!\"",
      kamp: [
        { navn: "Kometjager", evne: 8, udholdenhed: 7 },
        { navn: "Kometjager", evne: 8, udholdenhed: 7 },
      ],
      valg: [{ tekst: "Dyk ned mod kometens overflade", til: 205 }],
    },

    203: {
      stemning: "rum",
      tekst:
        "Færgen er lille og lugter af brændt olie. Du styrer den roligt mod kometen, som om du hører til der. Så knitrer radioen.\n\n" +
        "\"Færge syv, dette er Hel-kontrollen. I er tidligt hjemme. Giv kodeordet.\"",
      valg: [
        { tekst: "Svar med piraternes eget kaldesignal", til: 206, kraever: "Piratsignalet" },
        { tekst: "Bluf dig igennem", test: "karisma", til: 206, ellers: 202 },
      ],
    },

    204: {
      stemning: "ruin",
      tekst:
        "Chippen viser en revne i isen, så smal, at du må vippe jageren på siden for at komme igennem. Isvægge suser forbi få meter fra vingerne, og et sted langt inde skimter du et svagt grønt lys.",
      valg: [
        { tekst: "Hold kursen helt stille", test: "held", til: 206, ellers: 205 },
      ],
    },

    205: {
      stemning: "fare",
      billede: "assets/art/egne/komet-overfladen.jpg",
      billedtekst: "Nødlanding på kometen",
      tekst:
        "Noget rammer din vinge, og jageren spinder ned mod kometen. Du lander i en sky af is, glider hundrede meter på maven og stopper lige foran en stor stålport. Du har prøvet det før, tænker du. Men det bliver ikke sjovere.\n\n" +
        "Du kravler ud i din rumdragt. Porten glider op, og en vagt i sort rustning kommer ud med pistolen fremme.",
      effekter: { udholdenhed: -3 },
      kamp: { navn: "Kometvagt", evne: 8, udholdenhed: 8 },
      valg: [{ tekst: "Gå ind gennem porten", til: 207 }],
    },

    206: {
      stemning: "signal",
      billede: "assets/art/egne/hangaren.jpg",
      billedtekst: "Hangaren inde i kometen",
      tekst:
        "Du lander i en enorm hangar hugget ud af selve kometen. Isvæggene er fulde af sorte piratskibe, og mekanikere løber rundt mellem dem. Ingen ser på dig to gange. Inde i kometen er det varmt, og luften summer.",
      ekstra: [
        { husker: "Mira er din ven", tekst: "\"Gangen til venstre går til fængslet,\" hvisker Mira. \"Den til højre går til reaktoren. Og den lige frem går til Vex.\"" },
      ],
      valg: [{ tekst: "Smut ind i gangene", til: 207 }],
    },

    207: {
      stemning: "signal",
      tekst:
        "Gangene inde i kometen er hugget ud af blå is og forstærket med sorte stålbjælker. Skilte på væggene viser vejen: FÆNGSEL til venstre, REAKTOR til højre, og lige frem en bred gang mod et grønt lys, der pulserer som et hjerte.",
      valg: [
        { tekst: "Gå mod fængslet", til: 208, mangler: "Fangernes hjælp" },
        { tekst: "Gå mod reaktoren", til: 209, mangler: "Saboteret reaktor" },
        { tekst: "Gå lige frem mod det grønne lys", til: 211 },
      ],
    },

    208: {
      stemning: "fare",
      billede: "assets/art/egne/fangerne.jpg",
      billedtekst: "Fangerne i kometens fængsel",
      tekst:
        "Fængslet er en lang række celler med døre af blåt lys. Bag dem sidder minearbejdere, piloter fra Korpset og forhandlere, der ikke ville sælge til Vex. De rejser sig, da de ser dig.\n\n" +
        "Men ved kontrolpanelet sidder en vagt med fødderne oppe. Han får pludselig travlt.",
      kamp: { navn: "Fængselsvagt", evne: 7, udholdenhed: 7 },
      valg: [{ tekst: "Sluk for celledørene", til: 210 }],
    },

    210: {
      stemning: "signal",
      tekst:
        "Lysdørene blinker og forsvinder. Fangerne strømmer ud, og en stor minearbejder med skæg til livet trykker din hånd. \"Vi har ventet længe på det her,\" siger han. \"Giv os et tegn, når du står over for Vex. Så kommer vi.\"\n\n" +
        "En pilot fra Korpset stikker dig en medipen. \"Fra vagtens skuffe,\" siger hun. \"Han får ikke brug for den.\"",
      effekter: { giv: ["Fangernes hjælp", "Medipen"] },
      valg: [{ tekst: "Gå tilbage til gangene", til: 207 }],
    },

    209: {
      stemning: "fare",
      billede: "assets/art/egne/reaktoren.jpg",
      billedtekst: "Vex' reaktor",
      tekst:
        "Reaktoren fylder en hel hule. Den er en kugle af glas, høj som et hus, med et lyn, der snor sig rundt derinde. Tykke kabler går fra den hen mod det grønne lys.\n\n" +
        "Foran kontrolpanelet patruljerer en robot med fire ben og et hoved som en kanon.",
      valg: [
        { tekst: "Snig dig forbi robotten", test: "held", til: 212, ellers: 213 },
        { tekst: "Angrib robotten", til: 213 },
      ],
    },

    213: {
      stemning: "fare",
      tekst: "Robotten drejer sit kanonhoved mod dig og hyler en alarm. Nu er der ingen vej udenom.",
      kamp: { navn: "Reaktorrobot", evne: 9, udholdenhed: 9 },
      valg: [{ tekst: "Gå hen til kontrolpanelet", til: 212 }],
    },

    212: {
      stemning: "signal",
      tekst:
        "Kontrolpanelet er fuldt af knapper og håndtag, men de tykke kabler bagved er nemme at forstå. Du har skruet motorer sammen siden du var tolv. Du vender tre kabler, så de sender strømmen i ring.\n\n" +
        "Lynet i glaskuglen bliver svagere, og langt væk flimrer det grønne lys.",
      effekter: { giv: "Saboteret reaktor" },
      valg: [{ tekst: "Gå tilbage til gangene", til: 207 }],
    },

    211: {
      stemning: "fare",
      billede: "assets/art/egne/tidsporten.jpg",
      billedtekst: "Tidsporten",
      tekst:
        "Gangen ender i en hal så stor som en domkirke. Midt i den står en ring af sort metal, tredive meter bred, og inden i ringen hvirvler et grønt lys, præcis som nordlyset over Grønland. Gennem lyset kan du se is. Hvid, endeløs is under en blå himmel. Og et lille fly, der lige forsvinder i horisonten.\n\n" +
        "Foran porten står Admiral Vex i sin sorte kappe. \"Pilot,\" siger han roligt. \"Jeg har ventet på dig. Du ved godt, hvad du ser? Det er 1958. Giv mig krystallen, så åbner jeg porten helt. Du kan gå hjem. Og jeg … jeg tager bare et lille stykke af fortiden for mig selv.\"",
      ekstra: [
        { kraever: "Saboteret reaktor", tekst: "Det grønne lys flimrer og hakker. Vex kaster et irriteret blik op mod loftet." },
        { kraever: "Blochs advarsel", tekst: "Du husker Professor Blochs ord: Hvis Vex får krystallen, kan han erobre hele fortiden." },
      ],
      valg: [
        { tekst: "Giv Vex krystallen", til: 217 },
        { tekst: "Giv fangerne tegnet", til: 215, kraever: "Fangernes hjælp" },
        { tekst: "Angrib, mens porten flimrer", til: 215, kraever: "Saboteret reaktor" },
        { tekst: "Træk din pistol og angrib Vex", til: 214 },
      ],
    },

    214: {
      stemning: "fare",
      billede: "assets/art/egne/vex-duel.jpg",
      billedtekst: "Duellen med Admiral Vex",
      tekst:
        "Vex smider kappen. Under den har han en rustning af sort krom, og i hånden en lang, glødende stav. Han er hurtigere, end du troede, at en mand på hans alder kunne være.",
      kamp: { navn: "Admiral Vex", evne: 10, udholdenhed: 12 },
      valg: [{ tekst: "Se, hvad der sker med porten", til: 216 }],
    },

    215: {
      stemning: "fare",
      billede: "assets/art/egne/vex-duel.jpg",
      billedtekst: "Duellen med Admiral Vex",
      tekst:
        "Vex smider kappen og trækker en lang, glødende stav. Men han er ikke længere alene om at bestemme.",
      ekstra: [
        { kraever: "Fangernes hjælp", tekst: "Du løfter hånden, og fra alle gange vælter fangerne ind med skruenøgler, stole og stjålne pistoler. Vex' vagter har pludselig meget travlt." },
        { kraever: "Saboteret reaktor", tekst: "Porten hakker og gnistrer, og hver gang den blinker, mister Vex balancen et øjeblik." },
      ],
      kamp: { navn: "Admiral Vex (presset)", evne: 9, udholdenhed: 9 },
      valg: [{ tekst: "Se, hvad der sker med porten", til: 216 }],
    },

    216: {
      stemning: "fare",
      tekst:
        "Vex' stav flyver gennem luften og forsvinder ind i det grønne lys. Admiralen ligger på knæ. \"Du forstår det ikke,\" hvæser han. \"Den port er den eneste vej hjem for dig.\"\n\n" +
        "Han har ret. Porten summer højere og højere, og hele kometen begynder at ryste. Isblokke falder ned fra loftet. Strand griber din arm. \"Den bliver ustabil! Vi må væk – NU!\"\n\n" +
        "I din lomme brænder krystallen. Du ved, hvad den kan. Kaster du den ind i porten, lukker den sig for altid. Holder du den tæt og løber ind i lyset, kommer du måske hjem.",
      valg: [
        { tekst: "Kast krystallen ind i porten og luk den for altid", til: 218 },
        { tekst: "Løb ind i det grønne lys med krystallen", til: 219 },
      ],
    },

    217: {
      stemning: "død",
      tekst:
        "Vex tager krystallen og sætter den i en holder midt på ringen. Porten blusser op i et grønt lys så stærkt, at du må dække øjnene. \"Tak, pilot,\" siger han. \"Hils 1958.\"\n\n" +
        "Han går ind i lyset med hele sin flåde bag sig. Og et sted langt tilbage i tiden, over en hvid is i Grønland, begynder historien at skrive sig selv om.",
      effekter: { tag: "Nordlyskrystallen" },
      slut: "død",
      slutnavn: "Admiralens fortid",
    },

    218: {
      stemning: "sejr",
      billede: "assets/art/egne/porten-lukkes.jpg",
      billedtekst: "Tidsporten lukker sig",
      tekst:
        "Du kaster krystallen. Den forsvinder ind i lyset, og et øjeblik ser du isen i Grønland en sidste gang. Så klapper porten sammen med et brag, der kan høres i hele kometen.\n\n" +
        "I løber. Bag jer falder isloftet sammen, og I når Gråspurven i sidste sekund. Fra rummet ser I kometen Hel brække i tusind stykker, der lyser som stjerneskud foran Jupiter. Vex og hans flåde er væk med den.\n\n" +
        "Strand lægger en hånd på din skulder. \"Du kunne have taget hjem.\" Du ser ud på stjernerne. \"Jeg er pilot,\" siger du. \"Og her er der meget mere at flyve i.\"",
      ekstra: [
        { husker: "OTTO fulgte med", tekst: "OTTO svæver op foran dig. \"Godt,\" siger den. \"Jeg havde ikke lyst til at bo i en tid uden robotter.\"" },
        { husker: "Mira er din ven", tekst: "Mira tæller allerede, hvor meget piraternes skibe kan sælges for." },
      ],
      effekter: { tag: "Nordlyskrystallen", husk: "Lukkede porten" },
      slut: "sejr",
      slutnavn: "Pilot i fremtiden",
      fortsaet: { til: 301, tekst: "Fortsæt til kapitel 4: Den røde planet" },
    },

    219: {
      stemning: "sejr",
      billede: "assets/art/egne/groenland-1958.jpg",
      billedtekst: "Hjem til 1958",
      tekst:
        "Du løber ind i lyset. Bag dig råber Strand dit navn, og så er alting grønt og stille.\n\n" +
        "Du vågner i sneen. Himlen er blå, luften er så kold, at den gør ondt i næsen, og langt væk hører du motorlyden fra en redningsflyver. I din hånd ligger krystallen, grå og død nu, som en almindelig sten.\n\n" +
        "Ingen tror på dig. Ikke i Flyvevåbnet, ikke derhjemme. Men om aftenen, når nordlyset danser over Grønland, ser du op og tænker på en by af glas og guld i skyerne, og på en kaptajn med sølvgråt hår, der aldrig fik at vide, hvordan det gik.",
      ekstra: [
        { husker: "OTTO fulgte med", tekst: "Men én ting har du med hjem, som ingen kan forklare: en rund messingrobot med ét blåt øje, der klager over, at stikkontakterne i 1958 smager forfærdeligt." },
      ],
      slut: "sejr",
      slutnavn: "Hjem til 1958",
    },

    // ==========================================================
    //  KAPITEL 4 · DEN RØDE PLANET
    // ==========================================================

    301: {
      kapitel: "Kapitel 4 · Den røde planet",
      stemning: "by",
      billede: "assets/art/egne/skaarsporeren.jpg",
      billedtekst: "Professor Bloch og skårsporeren",
      tekst:
        "Tre måneder er gået siden kometen Hel. Du har fået en medalje, en lejlighed med udsigt over skyerne og en bunke breve fra skolebørn, der vil vide, hvordan man flyver uden computer.\n\n" +
        "Så en nat banker Professor Bloch på døren i morgenkåbe. Han holder et lille apparat med en nål, der dirrer. \"Krystallen forsvandt ikke,\" siger han. \"Da porten klappede sammen, brækkede den. Et skår blev slynget hele vejen til Mars. Og så er der et andet signal, svagere, et sted ude ved Saturn. Det har været der længe. Meget længe.\"\n\n" +
        "Han lægger et gammelt fotografi på bordet. \"Jeg gravede i arkiverne fra 1958. Du fløj ikke alene den dag, vel?\"",
      effekter: { udholdenhed: 30, held: 6, foelge: "Strand", giv: "Skårsporeren" },
      ekstra: [
        { husker: "OTTO fulgte med", tekst: "OTTO svæver omkring apparatet og blinker nysgerrigt. \"Det bipper,\" siger den. \"Jeg kan godt lide ting, der bipper.\"" },
        { husker: "Mira er din ven", tekst: "Mira sidder på din altan og spiser dine kiks. \"Mars?\" siger hun. \"Jeg kender en fyr.\"" },
      ],
      valg: [
        { tekst: "Se på fotografiet", til: 303 },
        { tekst: "Pak tasken og flyv mod Mars", til: 302 },
      ],
    },

    303: {
      stemning: "by",
      tekst:
        "Fotografiet er gulnet og krøllet. Det forestiller en ung kvinde med kort, mørkt hår og et skævt smil, i flyverjakke foran et sølvfarvet jagerfly med tallet 2 på halen.\n\n" +
        "Karen Lund. Din bedste ven siden flyveskolen. Hun fløj ved siden af dig i Ravn 2 den dag, for at holde øje med Nordlys. Du har ikke tænkt på hende, siden du vågnede, for det gjorde for ondt.\n\n" +
        "\"Ravn 2 forsvandt i det samme nordlys,\" siger Bloch stille. \"Ingen fandt nogensinde vraget.\"\n\n" +
        "Den nat sidder du længe oppe og skriver et brev til dine forældre. Du ved ikke, hvordan det skulle komme frem. Men det hjælper at skrive det.",
      effekter: { giv: ["Fotografiet af Karen", "Brevet hjem"], husk: "Husker Karen" },
      valg: [{ tekst: "Flyv mod Mars", til: 302 }],
    },

    302: {
      stemning: "cockpit",
      billede: "assets/art/egne/kanalbyen.jpg",
      billedtekst: "Kanalbyen Ares på Mars",
      tekst:
        "Mars er rød, støvet og fuld af kanaler. Kanalbyen Ares ligger hvor fire af dem mødes, med huse af rød sten og tårne som tynde lysestager. Både med sejl af silke glider på det grønne vand, og høje marsboere med kobberfarvet hud ser efter jer, da I lander.\n\n" +
        "Skårsporeren bipper og peger ud mod Sandhavet, en ørken der begynder lige bag byens mur og ikke slutter, før den når den anden side af planeten. \"Vi får brug for en ørkenskøjte,\" siger Strand. \"Og helst en, der kender vejen.\"",
      valg: [
        { tekst: "Find en guide på basaren", til: 304 },
        { tekst: "Lej en ørkenskøjte og kør selv (4 kreditter)", til: 305, kraeverGuld: 4 },
      ],
    },

    304: {
      stemning: "by",
      billede: "assets/art/egne/basaren.jpg",
      billedtekst: "Tolo og vandboden",
      tekst:
        "Basaren dufter af krydderier og varm sand. Alle siger, at der kun er én guide, der kender Sandhavet: Tolo, der sælger vand fra en bod ved den gamle kanal.\n\n" +
        "Men da I finder boden, står tre mænd i sorte jakker omkring den. Den ene vælter en vandkande med foden. \"Admiralen er væk,\" siger han, \"men Den Sorte Komet er her stadig. Og den vil have betaling.\" Bag disken står en høj marsboer med knyttede næver og ser ud, som om han tæller til ti.",
      valg: [
        { tekst: "Jag piraterne væk", til: 307 },
        { tekst: "Snak dem ud af det", test: "karisma", til: 306, ellers: 307 },
      ],
    },

    307: {
      stemning: "fare",
      tekst: "Piraterne vender sig mod dig. \"Hov,\" siger den ene. \"Det er jo ham fra kometen.\" Så flyver vandkanderne.",
      kamp: [
        { navn: "Kometpirat", evne: 7, udholdenhed: 6 },
        { navn: "Kometpirat med kæde", evne: 8, udholdenhed: 7 },
      ],
      valg: [{ tekst: "Hjælp Tolo med at samle boden op", til: 306 }],
    },

    306: {
      stemning: "by",
      tekst:
        "Piraterne forsvinder ned ad en sidegade. Tolo bukker så dybt, at hans lange kappe rører jorden. \"Du har hjulpet min familie,\" siger han med en stemme som en dyb klokke. \"Nu hjælper jeg dig.\"\n\n" +
        "Da du viser ham skårsporeren, bliver han stille. \"Den peger mod Kongernes Kløft. Ingen går derind. Men for dig går jeg.\" Han ruller et kort af skind ud og giver dig en pose lilla frugter. \"Til vejen.\"",
      effekter: { foelge: "Tolo", husk: "Tolo er din guide", giv: ["Sandkortet", "Kanalfrugt"] },
      valg: [{ tekst: "Kør ud i Sandhavet", til: 308 }],
    },

    305: {
      stemning: "cockpit",
      tekst:
        "Ørkenskøjten er en lang, smal sag med sejl og to ski, der glider på sandet som på is. Udlejeren tæller dine kreditter og ser på dig med et skævt blik. \"Kører I ud i Sandhavet uden guide? Så har det været rart at kende jer.\"",
      effekter: { guld: -4 },
      valg: [{ tekst: "Kør ud i Sandhavet", til: 308 }],
    },

    308: {
      stemning: "ruin",
      billede: "assets/art/egne/sandstormen.jpg",
      billedtekst: "Sandstormen nærmer sig",
      tekst:
        "Ørkenskøjten suser over de røde klitter, og sejlet står stramt i vinden. Skårsporeren bipper hurtigere og hurtigere.\n\n" +
        "Så bliver himlen mørk i vest. En væg af rødt sand, højere end noget bjerg, ruller imod jer. \"Sandstorm!\" råber Strand.",
      valg: [
        { tekst: "Spørg Tolo, hvor I skal søge læ", til: 310, husker: "Tolo er din guide" },
        { tekst: "Kør om kap med stormen", test: "held", til: 310, ellers: 309 },
      ],
    },

    309: {
      stemning: "fare",
      tekst:
        "Stormen indhenter jer. Sandet hyler som tusind ulve, og skøjten vælter rundt. Du ender begravet til livet i en klit med munden fuld af Mars.\n\n" +
        "Det tager to timer at grave skøjten fri.",
      effekter: { udholdenhed: -4 },
      valg: [{ tekst: "Fortsæt mod signalet", til: 310 }],
    },

    310: {
      stemning: "ruin",
      billede: "assets/art/egne/kongernes-kloeft.jpg",
      billedtekst: "Kongernes Kløft",
      tekst:
        "Kongernes Kløft er en dyb revne i ørkenen. Ud af klippevæggene er der hugget kæmpestore ansigter med lukkede øjne, ældre end nogen husker. Fra en port mellem to af dem stråler et svagt grønt lys.\n\n" +
        "Men I er ikke de første. Foran porten står et sort piratskib, og mænd med skovle og strålepistoler holder vagt. En af dem har en lang rød frakke og et metalben, der klikker, når han går. \"Kaptajn Grisk,\" mumler Strand. \"Vex' gamle højre hånd.\"",
      valg: [
        { tekst: "Snig dig ind gennem en sidegang", test: "held", til: 311, ellers: 312 },
        { tekst: "Send en falsk ordre på piraternes egen frekvens", til: 311, kraever: "Piratsignalet" },
        { tekst: "Angrib vagterne", til: 312 },
      ],
    },

    312: {
      stemning: "fare",
      tekst: "En vagt får øje på dig og råber. Nu er der kun én vej ind, og den går lige igennem ham.",
      kamp: { navn: "Piratvagt", evne: 8, udholdenhed: 8 },
      valg: [{ tekst: "Løb ind i templet", til: 313 }],
    },

    311: {
      stemning: "ruin",
      tekst: "Du glider langs klippevæggen, mens vagterne kigger den anden vej, og smutter ind gennem en revne bag det største stenansigt. Indenfor er der koldt og stille.",
      valg: [{ tekst: "Gå mod det grønne lys", til: 313 }],
    },

    313: {
      stemning: "signal",
      billede: "assets/art/egne/marstemplet.jpg",
      billedtekst: "Templet og billedet på muren",
      tekst:
        "Templet er en lang hal med søjler formet som høje, slanke marsboere. For enden, på et alter af sort sten, ligger skåret. Det er ikke større end en tommelfinger, men det lyser som en lille grøn sol. Bag alteret står en kæmpe stenfigur med armene over kors.\n\n" +
        "På væggen langs hallen er der malet billeder i rødt og guld. Et af dem får dig til at stoppe op.",
      valg: [
        { tekst: "Se nærmere på billedet på væggen", til: 315, mangler: "Billedet på muren" },
        { tekst: "Tag skåret fra alteret", til: 314 },
      ],
    },

    315: {
      stemning: "signal",
      tekst:
        "Billedet er gammelt, men farverne er klare. Det viser en række marsboere, der bukker for en kvinde i brun flyverjakke. Bag hende står et sølvfarvet fly, og på halen er der malet et tal: 2.\n\n" +
        "Ved siden af er der skrevet noget med marsboernes kringlede tegn.",
      effekter: { giv: "Billedet på muren" },
      ekstra: [
        { husker: "Tolo er din guide", tekst: "Tolo læser det højt med lav stemme. \"Den Flyvende Kvinde kom fra himlen for halvtreds år siden. Hun reddede kongens søn fra stormen. Så fløj hun videre mod den ringede planet.\"" },
        { husker: "Husker Karen", tekst: "Du tager fotografiet frem og holder det op ved siden af. Det er hende. Det er Karen." },
      ],
      valg: [{ tekst: "Gå hen til alteret", til: 313 }],
    },

    314: {
      stemning: "fare",
      billede: "assets/art/egne/stenvogteren.jpg",
      billedtekst: "Stenvogteren vågner",
      tekst:
        "Så snart du løfter skåret, knager det i hele templet. Stenfiguren bag alteret folder armene ud. Dens øjne tænder med et rødt lys, og støv drysser fra dens skuldre, mens den træder ned fra soklen.",
      kamp: { navn: "Stenvogteren", evne: 9, udholdenhed: 11 },
      flygt: { tekst: "Løb ud af templet med skåret", til: 316 },
      effekter: { giv: "Marsskåret" },
      valg: [{ tekst: "Løb ud af templet", til: 316 }],
    },

    316: {
      stemning: "fare",
      billede: "assets/art/egne/grisk.jpg",
      billedtekst: "Kaptajn Grisk",
      tekst:
        "Ude i solen venter Kaptajn Grisk med pistolen fremme og sine mænd bag sig. Hans metalben klikker, da han træder et skridt frem. \"Tak, fordi du gjorde det beskidte arbejde,\" siger han. \"Skåret. Admiralen venter på det.\"\n\n" +
        "\"Vex er død,\" siger Strand. Grisk griner. \"Er han? Porten spyttede ham ud ved Saturn. Fyrre år ældre på et sekund, men han lever. Og han har fundet noget derude, som vil gøre ham glad. Det andet signal, ved du nok.\"",
      valg: [
        { tekst: "Giv ham skåret", til: 320 },
        { tekst: "Overbevis hans mænd om, at Vex er færdig", test: "karisma", til: 318, ellers: 317 },
        { tekst: "Skyd først", til: 317 },
      ],
    },

    317: {
      stemning: "fare",
      tekst: "Grisk skyder, og du kaster dig i sandet. Så er I i gang.",
      kamp: { navn: "Kaptajn Grisk", evne: 9, udholdenhed: 9 },
      valg: [{ tekst: "Få Grisk til at tale", til: 318 }],
    },

    318: {
      stemning: "ruin",
      tekst:
        "Grisks mænd kigger på hinanden og sænker pistolerne én for én. Grisk selv sidder i sandet og gnider sit metalben. \"Fint,\" brummer han. \"Admiralen bor på en gammel piratstation i Saturns ringe. Han leder efter en gammel kone på Titan. Han siger, hun har noget, der tilhører ham.\" Han spytter. \"Hun er hans bedstemor, siger han.\"",
      effekter: { husk: "Kender Vex' plan" },
      valg: [{ tekst: "Kør tilbage til Ares", til: 321 }],
    },

    320: {
      stemning: "død",
      tekst:
        "Grisk tager skåret og stikker det i lommen. \"Klogt,\" siger han og vinker til sine mænd. Det sorte skib letter i en sky af rødt støv.\n\n" +
        "To uger senere slukker alle lys i Nova Hafnia på én gang. På hver eneste skærm ser du et gammelt ansigt med sølvhvidt skæg. \"Hej, pilot,\" siger Vex. \"Jeg har fundet vejen hjem.\"",
      effekter: { tag: "Marsskåret" },
      slut: "død",
      slutnavn: "Skåret på afveje",
    },

    321: {
      stemning: "sejr",
      billede: "assets/art/egne/saturn-signalet.jpg",
      billedtekst: "Signalet fra Saturn",
      tekst:
        "Tilbage i Ares sidder I på en terrasse ved kanalen, mens solen går ned i blåt, som den gør på Mars. Skåret ligger i en lille kasse af bly. Skårsporeren bipper stadig, men nu kun mod Saturn.\n\n" +
        "Så knitrer radioen, og Professor Bloch kommer igennem. \"Jeg har fundet det andet signal,\" siger han. \"Det kommer fra Titan, Saturns største måne. Og det er ikke bare en krystal. Det er en nødsender. Gammel model. Fra 1958.\" Han tøver. \"Kaldesignalet er Ravn 2.\"",
      ekstra: [
        { husker: "Tolo er din guide", tekst: "Tolo lægger en hånd på din skulder. \"Den Flyvende Kvinde,\" siger han. \"Hils hende fra Mars.\"" },
      ],
      slut: "sejr",
      slutnavn: "Det første skår",
      fortsaet: { til: 401, tekst: "Fortsæt til kapitel 5: Titans hemmelighed" },
    },

    // ==========================================================
    //  KAPITEL 5 · TITANS HEMMELIGHED
    // ==========================================================

    401: {
      kapitel: "Kapitel 5 · Titans hemmelighed",
      stemning: "rum",
      billede: "assets/art/egne/saturns-ringe.jpg",
      billedtekst: "Gråspurven ved Saturns ringe",
      tekst:
        "Saturn fylder hele vinduet: gul og hvid, med ringe så brede, at de forsvinder ud i mørket til begge sider. Ringene er ikke flade og glatte, som i bøgerne fra 1958. De er fulde af is og sten, nogle så store som byer.\n\n" +
        "Skårsporeren bipper to steder nu. Det ene signal kommer fra en gammel station inde i ringene. Det andet kommer fra Titan, en orange måne med en tyk, tåget luft. \"Vex på stationen,\" siger Strand. \"Og Ravn 2 på Titan. Hvor flyver vi hen, pilot?\"",
      effekter: { udholdenhed: 30, held: 6, foelge: "Strand", giv: ["Skårsporeren", "Marsskåret"] },
      ekstra: [
        { husker: "Mira er din ven", tekst: "Mira stikker hovedet ind i cockpittet. \"Jeg stemmer for den side, hvor ingen skyder på os,\" siger hun." },
      ],
      valg: [
        { tekst: "Flyv direkte mod nødsenderen på Titan", til: 402 },
        { tekst: "Snig dig ind på Vex' station i ringene først", til: 403 },
      ],
    },

    403: {
      stemning: "signal",
      billede: "assets/art/egne/ringstationen.jpg",
      billedtekst: "Den gamle Admiral Vex",
      tekst:
        "Stationen er gammel og rusten og hænger fast i en isblok på størrelse med Rundetårn. Du lister gennem en luftsluse og finder en ventilationsskakt over kommandorummet.\n\n" +
        "Nede i rummet sidder Admiral Vex. Men han er ikke den samme. Hans hår er snehvidt, ansigtet er rynket, og hans hænder ryster, når han løfter en kop. Porten har gjort ham til en gammel mand.\n\n" +
        "\"Gør skibet klar,\" siger han til en høj kvinde i sort rustning. \"Vi flyver til Titan. Til bedstemor.\" Han smiler, og et øjeblik ser han næsten venlig ud. \"Hun har ventet længe nok på at komme hjem.\"",
      valg: [
        { tekst: "Kryb ud igen, før nogen ser dig", test: "held", til: 406, ellers: 404 },
      ],
    },

    404: {
      stemning: "fare",
      tekst: "Skakten giver efter med et brag, og du lander midt i kommandorummet. Vex er allerede på vej ud. To vagter står mellem dig og døren.",
      kamp: [
        { navn: "Stationsvagt", evne: 8, udholdenhed: 7 },
        { navn: "Stationsvagt", evne: 8, udholdenhed: 7 },
      ],
      valg: [{ tekst: "Løb tilbage til Gråspurven og efter ham", til: 406 }],
    },

    406: {
      stemning: "fare",
      tekst:
        "Gråspurven jager ned gennem Titans tågede, orange luft. Nede ved bredden af en sø af flydende gas ligger en lille kuppel med lys i vinduerne. Ved siden af den holder Vex' sorte skib allerede.\n\n" +
        "Du lander hårdt, løber hen over den frosne strand og slår døren op.",
      valg: [{ tekst: "Gå ind i kuplen", til: 407 }],
    },

    402: {
      stemning: "ruin",
      billede: "assets/art/egne/titan-kuplen.jpg",
      billedtekst: "Kuplen ved søen på Titan",
      tekst:
        "Titan er orange og stille. Gråspurven daler ned gennem en tyk tåge og lander ved bredden af en sø, hvor bølgerne bevæger sig langsomt som sirup. På stranden står en lille kuppel af glas med lys i vinduerne og en drivhushave indenfor.\n\n" +
        "Og ved siden af kuplen, halvt begravet i orange is, står et gammelt sølvfarvet jagerfly. På halen kan du lige læse tallet 2.",
      valg: [{ tekst: "Bank på døren", til: 405 }],
    },

    405: {
      stemning: "by",
      billede: "assets/art/egne/karen.jpg",
      billedtekst: "Karen Lund",
      tekst:
        "Døren går op. Foran dig står en gammel dame med kort, hvidt hår, en strikket trøje og en flyverjakke over skuldrene, slidt helt tynd. Hun ser på dig i lang tid. Så begynder hun at græde og grine på samme tid.\n\n" +
        "\"Du er ikke blevet en dag ældre,\" siger Karen Lund. \"Jeg har været her i otteogfyrre år.\"\n\n" +
        "Over en kop te fortæller hun det hele. Nordlyset kastede hende ud ved Mars, og hun nødlandede til sidst her. Hun byggede kuplen, plantede sin have, fik en søn. \"Og min søn fik en søn,\" siger hun stille. \"Jeg fortalte ham om 1958 hver aften, da han var lille. Om det land, vi kom fra. Han ville altid derhen.\" Hun ser ned i koppen. \"Han hedder Vex nu.\"\n\n" +
        "Hun lægger en blålig krystal på bordet. \"Den sad i Ravn 2's motor. Den har sovet i alle de år. Men for et par måneder siden begyndte den at summe. Tag den. Han må ikke få den.\"",
      effekter: { giv: "Karens krystal", husk: "Mødte Karen" },
      ekstra: [
        { kraever: "Fotografiet af Karen", tekst: "Du viser hende fotografiet. Hun stryger med fingeren over den unge pige med det skæve smil. \"Hende har jeg ikke set længe,\" siger hun." },
        { kraever: "Billedet på muren", tekst: "\"Marsboerne malede dig på en tempelvæg,\" siger du. Karen fniser. \"Det var bare en dreng i en sandstorm. Jeg kunne vel ikke lade ham ligge.\"" },
      ],
      valg: [{ tekst: "Hør motorlyden udenfor", til: 408 }],
    },

    407: {
      stemning: "fare",
      tekst:
        "Inde i kuplen står en gammel dame med kort, hvidt hår og en slidt flyverjakke over skuldrene. Hun holder en blålig krystal bag ryggen. Foran hende står Admiral Vex med rystende hænder og en høj kvinde i sort rustning bag sig.\n\n" +
        "Den gamle dame ser forbi dem, lige på dig. Hendes øjne bliver store. \"Du,\" hvisker hun. \"Du er ikke blevet en dag ældre.\" Det er Karen Lund. Din makker. Din bedste ven. Otteogfyrre år ældre end i går.\n\n" +
        "\"Bedstemor,\" siger Vex blidt. \"Giv mig krystallen. Så tager jeg dig hjem.\"",
      effekter: { husk: "Mødte Karen" },
      valg: [{ tekst: "Træd ind mellem dem", til: 409 }],
    },

    408: {
      stemning: "fare",
      tekst:
        "Et sort skib lander ved søen. Døren til kuplen glider op, og ind kommer Admiral Vex, gammel og bøjet, med en høj kvinde i sort rustning bag sig. Han ser på dig og på krystallen i din hånd, og så på Karen.\n\n" +
        "\"Bedstemor,\" siger han blidt. \"Jeg er kommet for at tage dig hjem.\"",
      valg: [{ tekst: "Stil dig foran Karen", til: 409 }],
    },

    409: {
      stemning: "fare",
      billede: "assets/art/egne/konfrontationen.jpg",
      billedtekst: "Vex, Karen og piloten",
      tekst:
        "\"Hun har drømt om 1958 hele sit liv,\" siger Vex til dig. \"Jeg har hørt hende. Hver aften. Med to krystaller kan jeg åbne porten én gang til. Jeg tager hende hjem. Og så tager jeg bare et lille stykke af fortiden til mig selv. Det har jeg fortjent.\"\n\n" +
        "Kvinden i sort rustning lægger hånden på sin pistol. \"Admiral,\" siger hun koldt. \"Vi spilder tiden.\"",
      valg: [
        { tekst: "Giv Vex krystallerne", til: 412 },
        { tekst: "Vis Vex fotografiet af hans bedstemor som ung", til: 411, kraever: "Fotografiet af Karen" },
        { tekst: "Tal til ham om, hvad Karen virkelig ønsker", test: "karisma", til: 411, ellers: 410 },
        { tekst: "Angrib", til: 410 },
      ],
    },

    410: {
      stemning: "fare",
      tekst: "Vex trækker sin glødende stav. Han er gammel, men han har ikke glemt, hvordan man slås.",
      kamp: { navn: "Den gamle Admiral Vex", evne: 8, udholdenhed: 9 },
      valg: [{ tekst: "Se på Vex, der ligger på gulvet", til: 413 }],
    },

    411: {
      stemning: "by",
      billede: "assets/art/egne/vex-og-karen.jpg",
      billedtekst: "Bedstemor og barnebarn",
      tekst:
        "Karen træder frem og tager Vex' rystende hænder. \"Min dreng,\" siger hun. \"Jeg fortalte dig om 1958, fordi det var smukt at huske. Ikke fordi jeg ville tilbage. Mit liv er her. Din far er begravet i haven. Du blev født i den stue.\"\n\n" +
        "Vex ser på hende i lang tid. Så synker han ned på en stol og lægger hovedet i hænderne. \"Jeg ville bare give dig noget,\" hvisker han.\n\n" +
        "Men kvinden i sort rustning har trukket sin pistol. \"Så er det mig, der overtager Den Sorte Komet,\" siger hun. \"Og krystallerne.\"",
      valg: [{ tekst: "Stil dig i vejen", til: 414 }],
    },

    412: {
      stemning: "død",
      tekst:
        "Du lægger krystallerne i Vex' hænder. Han smiler og tager sin bedstemor under armen. \"Kom, bedstemor. Nu skal du hjem.\"\n\n" +
        "Porten åbner sig midt i stuen, grøn og hvirvlende. Men to krystaller er ikke nok til at styre den. Lyset vokser og vokser, river kuplen i stykker og suger søen, isen og himlen med sig ind.\n\n" +
        "Det sidste, du ser, er Karens ansigt, der vender sig mod dig. Hun ser ikke glad ud. Hun ser bare træt ud.",
      effekter: { tag: ["Marsskåret", "Karens krystal"] },
      slut: "død",
      slutnavn: "Porten der ikke kunne styres",
    },

    413: {
      stemning: "fare",
      tekst:
        "Vex ligger på gulvet og hiver efter vejret. Karen knæler ved siden af ham. Men kvinden i sort rustning træder bare over sin admiral. \"Gammel og svag,\" siger hun. \"Så er det mig, der overtager Den Sorte Komet. Og krystallerne.\"",
      valg: [{ tekst: "Stil dig i vejen", til: 414 }],
    },

    414: {
      stemning: "fare",
      billede: "assets/art/egne/kommandoer-ulla.jpg",
      billedtekst: "Kommandør Ulla",
      tekst: "Kommandør Ulla er hurtig og kold som Titans is. Hun skyder, før hun taler, og hun taler ikke meget.",
      kamp: { navn: "Kommandør Ulla", evne: 10, udholdenhed: 10 },
      valg: [{ tekst: "Se dig omkring i den stille kuppel", til: 415 }],
    },

    415: {
      stemning: "by",
      tekst:
        "Strand lægger håndjern på Ulla og på Vex. Den gamle admiral gør ikke modstand. Han ser kun på sin bedstemor.\n\n" +
        "På bordet ligger Marsskåret og Karens krystal ved siden af hinanden. De summer i samme tone og lyser stærkere og stærkere. Radioen knitrer. \"Jeg kan se det herfra,\" siger Professor Bloch. \"Sammen kan de åbne en port. Kun én gang, og kun en lille en. Én person. Bagefter er de døde for altid.\"\n\n" +
        "Alle ser på dig.",
      effekter: { giv: "Karens krystal" },
      valg: [{ tekst: "Tænk dig om", til: 416 }],
    },

    416: {
      stemning: "signal",
      tekst:
        "Én port. Én person. Du kunne flyve hjem. Tilbage til dine forældre, til flyveskolen, til en verden uden strålepistoler og byer i skyerne.\n\n" +
        "Karen lægger en hånd på din arm. \"Jeg har haft mit liv,\" siger hun. \"Et godt liv. Men min mor fik aldrig at vide, hvad der skete med mig. Det har jeg altid tænkt på.\"\n\n" +
        "Eller du kunne knuse dem begge, så ingen nogensinde kan åbne en port igen.",
      valg: [
        { tekst: "Knus begge krystaller", til: 417 },
        { tekst: "Lad Karen tage hjem med dit brev", til: 418 },
        { tekst: "Tag selv hjem til 1958", til: 419 },
      ],
    },

    417: {
      stemning: "sejr",
      billede: "assets/art/egne/ringenes-loefte.jpg",
      billedtekst: "Krystallerne knuses i Saturns ringe",
      tekst:
        "I flyver ud til ringene sammen, dig og Karen, i hver sin jager. Hun flyver stadig, som om flyet er en del af hende.\n\n" +
        "Du slipper krystallerne ud gennem en luge, og Karen skyder. Et grønt og blåt glimt, og så er der kun is og stjerner tilbage. Ingen vil nogensinde åbne en port gennem tiden igen.\n\n" +
        "\"Ravn 1, dette er Ravn 2,\" siger Karen i radioen med sin gamle, skæve stemme. \"Det var rart at flyve med dig igen.\"",
      ekstra: [
        { husker: "OTTO fulgte med", tekst: "OTTO flyver en lille sejrsrunde om din jager. Det er strengt taget ikke tilladt i rummet." },
      ],
      effekter: { tag: ["Marsskåret", "Karens krystal"] },
      slut: "sejr",
      slutnavn: "Ringenes løfte",
    },

    418: {
      stemning: "sejr",
      billede: "assets/art/egne/brevet.jpg",
      billedtekst: "Et brev til 1958",
      tekst:
        "Karen tager sin gamle flyverjakke på og stikker dit brev i brystlommen. \"Jeg skal nok aflevere det,\" siger hun. \"Personligt.\" Så kysser hun Vex på panden, giver dig et knus, der varer længe, og går ind i det grønne lys.\n\n" +
        "Porten lukker sig, og krystallerne bliver grå.\n\n" +
        "Et halvt år senere finder Professor Bloch noget i arkiverne. En lokalavis fra Jylland, 1958. En ældre dame, der påstod at være pilot, dukkede op hos et ægtepar og afleverede et brev fra deres forsvundne søn. Avisen kaldte det en mærkelig historie. Men under artiklen er der et billede af ægteparret. De smiler.",
      ekstra: [
        { husker: "OTTO fulgte med", tekst: "OTTO er usædvanlig stille den dag. Så siger den: \"Jeg tror, det er det pæneste, jeg har set.\"" },
      ],
      effekter: { tag: ["Marsskåret", "Karens krystal", "Brevet hjem"] },
      slut: "sejr",
      slutnavn: "Et brev til 1958",
    },

    419: {
      stemning: "sejr",
      billede: "assets/art/egne/groenland-1958.jpg",
      billedtekst: "Hjem til 1958",
      tekst:
        "Du siger farvel til Strand, til Karen og til fremtiden. Strand siger ingenting. Hun giver dig bare hånden og holder fast lidt for længe.\n\n" +
        "Så går du ind i det grønne lys og vågner i sneen i Grønland, en klar dag i marts 1958. Langt væk hører du en redningsflyver.\n\n" +
        "Du flyver i mange år endnu. Og hver gang du ser en ung pige i flyverjakke med et skævt smil i kantinen, tænker du på Karen, der lige nu sidder i et lille fly på vej mod et nordlys, og som en dag langt ude i fremtiden skal plante en have på Titan og blive bedstemor. Du siger ingenting til hende. Hun skal nok klare sig.",
      effekter: { tag: ["Marsskåret", "Karens krystal"] },
      slut: "sejr",
      slutnavn: "Ravn 1 vender hjem",
    },
  },
};
