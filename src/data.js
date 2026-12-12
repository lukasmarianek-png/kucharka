/* Kuchařka — data receptů. Upravuje Claude.
   Nový recept = nový objekt v RECIPES. Úprava = version+1, záznam do history, updated.
   Jednotky: g, ml, tbsp, tsp, ks, nebo vlastní text. a:0 = "podle chuti".
   Kroky: i = suroviny použité v kroku (index do ingredients, nebo [index, podíl]). */

window.APP_VERSION = '2026-12-12.1';

window.KITCHEN = {
 "intro": "Plně vybavená kuchyně. Recepty píšu přímo na tohle vybavení — když něco přibude nebo se něco chová jinak, napiš mi to a doplním.",
 "items": [
  {
   "id": "sklokeramika",
   "name": "Sklokeramická deska",
   "group": "Vaření",
   "note": "Elektrická — reaguje pomalu. Ztlumit o chvilku dřív, než se zdá potřeba. U papiňáku po natlakování stáhnout na ⅓ výkonu."
  },
  {
   "id": "trouba",
   "name": "Horkovzdušná trouba",
   "group": "Vaření",
   "note": "Teploty v receptech jsou pro horní/spodní ohřev; s horkovzduchem ubrat cca 20 °C."
  },
  {
   "id": "mikrovlnka",
   "name": "Mikrovlnka",
   "group": "Vaření",
   "note": "Na ohřev zbytků a předvaření brambor (tortilla)."
  },
  {
   "id": "papinak",
   "name": "Papiňák",
   "group": "Vaření",
   "note": "Guláš 35 min pod tlakem, paprikáš. Po natlakování plotnu hned stáhnout."
  },
  {
   "id": "ryzovar",
   "name": "Rýžovar",
   "group": "Vaření",
   "note": "Obvykle 1–2 hrnky rýže; je rychlejší než 40minutové návody — řídit se pípnutím."
  },
  {
   "id": "gril",
   "name": "Kontaktní gril (oboustranný)",
   "group": "Vaření",
   "note": "Maso i tousty."
  },
  {
   "id": "robot",
   "name": "Bosch MUM 5",
   "group": "Pečení",
   "note": "Na máslo s cukrem míchací metla (ne šlehací), stupeň 4. Vejce stupeň 3, mouka stupeň 1 jen do spojení."
  },
  {
   "id": "forma",
   "name": "Hranatá forma cca 30 × 11 cm",
   "group": "Pečení",
   "note": "Bábovka, banana bread. Vždy pečicí papír s přesahem."
  },
  {
   "id": "plech",
   "name": "Plech do trouby",
   "group": "Pečení",
   "note": "Vždy pečicí papír."
  },
  {
   "id": "pekac",
   "name": "Pekáč (s víkem / alobal)",
   "group": "Pečení",
   "note": "Pečená plec."
  },
  {
   "id": "panev24",
   "name": "Titanová pánev 24 cm",
   "group": "Pánve a hrnce",
   "note": "Nepřilnavá — vejce, lívance (3–4 najednou)."
  },
  {
   "id": "panev28",
   "name": "Nerezová pánev Tescoma SteelCRAFT 28 cm",
   "group": "Pánve a hrnce",
   "note": "Nerez: nejdřív rozpálit nasucho (kapka vody po dně tančí), pak stáhnout, přidat tuk a až potom jídlo. Do trouby i na kovové nářadí. Bramboráky max. 2 najednou. Na tortillu je moc velká (tam 24 cm)."
  },
  {
   "id": "wok",
   "name": "Wok s kamenným povrchem",
   "group": "Pánve a hrnce",
   "note": "Široké dno — asijská jídla, větší dávky, těstoviny s omáčkou v jednom."
  },
  {
   "id": "hrnec",
   "name": "Hrnce",
   "group": "Pánve a hrnce",
   "note": "Polévky, guláš, rizoto."
  },
  {
   "id": "vaha",
   "name": "Kuchyňská váha",
   "group": "Pomocníci",
   "note": "Proto jsou sypké suroviny v gramech."
  }
 ]
};

window.PEOPLE = ["Lukáš","Tomáš","Anička"];

window.RECIPES = [
{
 "id": "kure-kari",
 "title": "Kuře na žlutém kari",
 "subtitle": "Mírné kari s kokosovým mlékem na jedné pánvi, bez chilli.",
 "category": "Hlavní jídlo",
 "time": 35,
 "servings": 4,
 "equipment": [
  "wok",
  "ryzovar"
 ],
 "tags": [
  "hit",
  "kure",
  "ryze",
  "dvakrat"
 ],
 "kidsLiked": true,
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Creamy_Chicken_Curry.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Creamy_Chicken_Curry.jpg"
 },
 "key": "Koření sypej až do pánve stažené z plotny. V horkém tuku se rozvoní za pár vteřin, na přímém ohni by stejně rychle zhořklo.",
 "ingredients": [
  {
   "n": "kuřecí prsa, kostky ~2,5 cm",
   "a": 550,
   "u": "g"
  },
  {
   "n": "velká cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "řepkový olej",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "kari koření (nepálivé)",
   "a": 1.5,
   "u": "tbsp"
  },
  {
   "n": "mletá kurkuma",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "bramborový škrob",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "kokosové mléko",
   "a": 400,
   "u": "ml"
  },
  {
   "n": "kuřecí vývar (bezlepkový) nebo voda",
   "a": 150,
   "u": "ml"
  },
  {
   "n": "sůl",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "cukr",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "citronová šťáva",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "rýže",
   "a": 300,
   "u": "g"
  }
 ],
 "steps": [
  {
   "t": "Nachystat",
   "d": "Kuře nakrájej na kostky asi 2,5 cm a osol polovinou soli. Cibuli nakrájej najemno, česnek prolisuj. Kari, kurkumu a škrob smíchej v malé misce — budeš je sypat rychle.",
   "i": [
    0,
    [
     9,
     0.5
    ],
    1,
    2,
    4,
    5,
    6
   ]
  },
  {
   "t": "Rýže",
   "d": "Rýži propláchni a pusť v rýžovaru. Kari stihneš mezitím.",
   "s": 720,
   "i": [
    12
   ]
  },
  {
   "t": "Cibule",
   "d": "Ve woku rozehřej olej a na středním stupni osmahni cibuli doměkka a dosklovata. Poslední minutu přidej česnek.",
   "s": 360,
   "i": [
    3,
    1,
    2
   ]
  },
  {
   "t": "Koření mimo plotnu",
   "d": "Stáhni wok z plotny. Vsyp směs koření se škrobem a asi půl minuty míchej v horkém tuku.",
   "s": 40,
   "key": true,
   "i": [
    4,
    5,
    6
   ]
  },
  {
   "t": "Zalít",
   "d": "Vrať wok na mírný stupeň a za stálého míchání přilévej kokosové mléko a vývar. Rozmíchej hrudky a nech přijít k varu.",
   "i": [
    7,
    8
   ]
  },
  {
   "t": "Dovařit kuře",
   "d": "Vlož syrové kuře do bublající omáčky, ztlum na minimum a vař pod pokličkou. Nesmí prudce vřít, kuře by vyschlo.",
   "s": 720,
   "i": [
    0
   ]
  },
  {
   "t": "Dochutit",
   "d": "Vmíchej cukr, citronovou šťávu a zbytek soli. Nech 5 minut odstát mimo plotnu, omáčka zhoustne. Podávej s rýží.",
   "s": 300,
   "i": [
    10,
    11,
    [
     9,
     0.5
    ]
   ]
  }
 ],
 "tips": [
  "Kuře nesmaž předem — když se táhne přímo v omáčce, zůstane měkké i druhý den.",
  "Kari dej nejdřív 1 tbsp, ochutnej po zalití a případně přidej.",
  "Řídká omáčka: poslední 3 minuty bez pokličky. Hustá: přilij vývar.",
  "Dospělí si přidají chilli na talíři, dětská porce zůstane jemná.",
  "Dvojitá dávka: v lednici vydrží 3 dny a druhý den chutná líp."
 ],
 "notes": [
  {
   "who": "Lukáš",
   "date": "2026-09",
   "text": "Děti snědly dva dny po sobě, zabralo."
  },
  {
   "who": "Lukáš",
   "date": "2026-11-01",
   "text": "Uvařeno, povedlo se."
  },
  {
   "who": "Lukáš",
   "date": "2026-11-30",
   "text": "Uvařeno, povedlo se."
  }
 ],
 "version": 3,
 "updated": "2026-10-23",
 "source": "chat 16. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Hladká mouka nahrazena bramborovým škrobem (bezlepkové)."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "kureci-testoviny",
 "title": "Kuřecí těstoviny s paprikou",
 "subtitle": "Rajčatová omáčka z passaty, jemná pro děti, vše ve woku.",
 "category": "Hlavní jídlo",
 "time": 35,
 "servings": 4,
 "equipment": [
  "wok",
  "hrnec"
 ],
 "tags": [
  "kure",
  "testoviny",
  "rychle",
  "dvakrat"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Baked_chicken_steak_pasta_with_tomato_sauce.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Baked_chicken_steak_pasta_with_tomato_sauce.jpg"
 },
 "key": "Mletou papriku vmíchej až po stažení woku z plotny — na rozpálené plotně se hned připálí a zhořkne.",
 "ingredients": [
  {
   "n": "bezlepkové těstoviny",
   "a": 400,
   "u": "g"
  },
  {
   "n": "kuřecí prsa",
   "a": 500,
   "u": "g"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "červená paprika",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "passata",
   "a": 500,
   "u": "ml"
  },
  {
   "n": "olej",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "sladká mletá paprika",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "oregano nebo bazalka (sušené)",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "cukr (proti kyselosti)",
   "a": 0.25,
   "u": "tsp"
  },
  {
   "n": "Rama nebo máslo",
   "a": 1,
   "u": "tbsp"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Kuře nakrájej na kostky asi 2 cm, cibuli nadrobno, papriku na proužky, česnek nasekej.",
   "i": [
    1,
    2,
    4,
    3
   ]
  },
  {
   "t": "Těstoviny",
   "d": "Ve velkém hrnci přiveď k varu osolenou vodu, vsyp těstoviny a vař podle obalu. Před slitím odeber hrnek vody z vaření, pak sceď a nech stranou.",
   "s": 600,
   "i": [
    0
   ]
  },
  {
   "t": "Cibule a paprika",
   "d": "Ve woku na oleji restuj cibuli a papriku na středním stupni, až cibule zesklovatí.",
   "s": 240,
   "i": [
    6,
    2,
    4
   ]
  },
  {
   "t": "Kuře",
   "d": "Přidej kuře a sůl, opékej, dokud maso nezbělá ze všech stran.",
   "s": 360,
   "i": [
    1,
    7
   ]
  },
  {
   "t": "Česnek a koření",
   "d": "Přidej česnek a minutu míchej. Stáhni wok z plotny a vmíchej mletou papriku a oregano.",
   "s": 60,
   "key": true,
   "i": [
    3,
    8,
    9
   ]
  },
  {
   "t": "Omáčka",
   "d": "Vrať wok na plotnu, vlij passatu, přidej cukr a nech mírně probublávat.",
   "s": 720,
   "i": [
    5,
    10
   ]
  },
  {
   "t": "Spojení",
   "d": "Vmíchej Ramu, přidej slité těstoviny a promíchej. Hustou omáčku uvolni odloženou vodou z těstovin, dochuť solí.",
   "i": [
    11,
    0
   ]
  }
 ],
 "tips": [
  "Vodu na těstoviny postav, když začneš restovat cibuli — bude to hotové najednou.",
  "Škrobová voda z těstovin omáčku spojí a přilne k těstovinám.",
  "Hrnec od těstovin hned vypláchni horkou vodou, škrob nezaschne.",
  "Krémovější verze: na konci pár tbsp kokosového mléka místo Ramy."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 19. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "kureci-rizoto",
 "title": "Kuřecí rizoto s paprikou",
 "subtitle": "Krémová rýže v jednom hrnci, jemná pro děti.",
 "category": "Hlavní jídlo",
 "time": 40,
 "servings": 4,
 "equipment": [
  "hrnec"
 ],
 "tags": [
  "kure",
  "ryze",
  "jedno-nadobi",
  "dvakrat"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Risotto_(1).jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Risotto_(1).jpg"
 },
 "key": "Horký vývar přilévej postupně ve třech dávkách a občas zamíchej. Míchání uvolní škrob a rizoto je krémové i bez smetany.",
 "ingredients": [
  {
   "n": "rýže arborio (nebo kulatozrnná)",
   "a": 300,
   "u": "g"
  },
  {
   "n": "kuřecí prsa",
   "a": 500,
   "u": "g"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "červená paprika",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "horký vývar (bezlepkový bujón)",
   "a": 1000,
   "u": "ml"
  },
  {
   "n": "olej",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "Rama nebo máslo",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "sladká mletá paprika",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "eidam, nastrouhaný",
   "a": 60,
   "u": "g"
  },
  {
   "n": "citronová šťáva",
   "a": 1,
   "u": "tsp"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Kuře nakrájej na menší kostky, cibuli nadrobno, papriku na kostičky, česnek nasekej. Vodu uvař v konvici a rozpusť v ní bujón.",
   "i": [
    1,
    2,
    4,
    3,
    5
   ]
  },
  {
   "t": "Cibule a paprika",
   "d": "V hrnci rozehřej olej a polovinu Ramy, restuj cibuli s paprikou, až zesklovatí.",
   "s": 240,
   "i": [
    6,
    [
     7,
     0.5
    ],
    2,
    4
   ]
  },
  {
   "t": "Kuře",
   "d": "Přidej kuře a sůl, opékej, dokud nezbělá.",
   "s": 300,
   "i": [
    1,
    8
   ]
  },
  {
   "t": "Rýže",
   "d": "Přidej česnek a suchou rýži a míchej, až zrnka na okrajích zprůsvitní. Stáhni z plotny a vmíchej mletou papriku.",
   "s": 120,
   "i": [
    3,
    0,
    9
   ]
  },
  {
   "t": "První dávka vývaru",
   "d": "Vrať na plotnu, vlij třetinu horkého vývaru a nech mírně pobublávat. Občas zamíchej.",
   "s": 360,
   "key": true,
   "i": [
    [
     5,
     0.3333333333333333
    ]
   ]
  },
  {
   "t": "Druhá dávka",
   "d": "Až se vývar skoro vsákne, přilij další třetinu.",
   "s": 360,
   "i": [
    [
     5,
     0.3333333333333333
    ]
   ]
  },
  {
   "t": "Poslední dávka",
   "d": "Přilij zbytek a vař, až je rýže měkká, uprostřed lehce pevná. Hustou uvolni horkou vodou.",
   "s": 360,
   "i": [
    [
     5,
     0.3333333333333333
    ]
   ]
  },
  {
   "t": "Dokončení",
   "d": "Stáhni z plotny, vmíchej zbytek Ramy, sýr a citronovou šťávu. Přikryj, nech dojít a dochuť.",
   "s": 120,
   "i": [
    [
     7,
     0.5
    ],
    10,
    11
   ]
  }
 ],
 "tips": [
  "Rýži nepropírej — škrob na povrchu je přesně to, co chceš.",
  "Elektrickou plotnu stáhni na minimum o chvilku dřív, rizoto ještě dotáhne.",
  "Rizoto má být spíš tekoucí než suchá hromádka.",
  "Hrášek nebo kukuřici ze sklenice přidej v posledním kroku, děti to mají rády."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 20. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "fazolova-polevka",
 "title": "Fazolová polévka s rajčaty",
 "subtitle": "Hustá polévka z plechovek, zahuštěná fazolemi místo mouky.",
 "category": "Polévka",
 "time": 30,
 "servings": 4,
 "equipment": [
  "hrnec"
 ],
 "tags": [
  "polevka",
  "rychle",
  "jedno-nadobi"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Fasolka_po_breto%C5%84sku.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Fasolka_po_breto%C5%84sku.jpg"
 },
 "key": "Asi třetinu fazolí rozmačkej přímo v hrnci. Polévka zhoustne bez mouky a jíšky.",
 "ingredients": [
  {
   "n": "fazole v plechovce (400 g)",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "krájená rajčata z plechovky",
   "a": 400,
   "u": "g"
  },
  {
   "n": "horký vývar (bezlepkový bujón)",
   "a": 750,
   "u": "ml"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "šunka (volitelně)",
   "a": 100,
   "u": "g"
  },
  {
   "n": "olej",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "sladká mletá paprika",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "majoránka",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "sůl",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "cukr",
   "a": 0.25,
   "u": "tsp"
  },
  {
   "n": "ocet nebo citronová šťáva",
   "a": 1,
   "u": "tsp"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Cibuli nakrájej nadrobno, česnek nasekej, šunku na kostičky. Fazole sceď a propláchni. Vývar připrav v konvici.",
   "i": [
    3,
    4,
    5,
    0,
    2
   ]
  },
  {
   "t": "Cibule a šunka",
   "d": "V hrnci na oleji restuj cibuli a šunku, až cibule zesklovatí.",
   "s": 300,
   "i": [
    6,
    3,
    5
   ]
  },
  {
   "t": "Česnek a paprika",
   "d": "Přidej česnek a minutu míchej. Stáhni hrnec z plotny a vmíchej mletou papriku.",
   "s": 60,
   "i": [
    4,
    7
   ]
  },
  {
   "t": "Vaření",
   "d": "Vrať na plotnu, přidej rajčata, vývar, fazole, sůl a cukr. Přiveď k varu a nech mírně probublávat.",
   "s": 900,
   "i": [
    1,
    2,
    0,
    9,
    10
   ]
  },
  {
   "t": "Zahuštění",
   "d": "Šťouchadlem rozmačkej asi třetinu fazolí přímo v hrnci a promíchej.",
   "key": true
  },
  {
   "t": "Majoránka",
   "d": "Vmíchej majoránku rozmnutou mezi prsty a povař.",
   "s": 180,
   "i": [
    8
   ]
  },
  {
   "t": "Dochucení",
   "d": "Stáhni z plotny, přidej ocet nebo citron a dochuť solí.",
   "i": [
    11
   ]
  }
 ],
 "tips": [
  "Fazole propláchni — zbavíš se slizkého nálevu.",
  "Majoránku až na konci, dlouhým varem ztrácí vůni.",
  "Druhý den je polévka hustší — při ohřevu přilij vodu.",
  "Fazole Heinz v omáčce fungují taky, jen vynech cukr a zkontroluj lepek."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 20. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "veprova-plec",
 "title": "Pečená vepřová plec s kmínem",
 "subtitle": "Klasika s výpekem, k hranolkám. 1,2 kg masa = 4 porce.",
 "category": "Hlavní jídlo",
 "time": 160,
 "servings": 4,
 "equipment": [
  "trouba",
  "pekac"
 ],
 "tags": [
  "veprove",
  "trouba",
  "vikend"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Knedlo_vepro_zelo_czech_food.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Knedlo_vepro_zelo_czech_food.jpg"
 },
 "key": "Dno pekáče nesmí nikdy vyschnout. Každých 30 minut zkontroluj a dolij horkou vodu, jinak se výpek připálí a zhořkne.",
 "ingredients": [
  {
   "n": "vepřová plec (s kůží nebo tukem)",
   "a": 1200,
   "u": "g"
  },
  {
   "n": "sůl",
   "a": 2,
   "u": "tsp"
  },
  {
   "n": "kmín celý",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku (nepovinné)",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "sádlo nebo máslo",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "voda na podlévání (+ dolévat)",
   "a": 300,
   "u": "ml"
  }
 ],
 "steps": [
  {
   "t": "Příprava masa",
   "d": "Kůži nebo tuk nařízni do mřížky (ne až do masa). Maso osuš papírovou utěrkou.",
   "i": [
    0
   ]
  },
  {
   "t": "Okořenění",
   "d": "Maso ze všech stran vetři solí, kmínem a prolisovaným česnekem. Nech 20 minut odpočinout a mezitím předehřej troubu na 170 °C.",
   "s": 1200,
   "i": [
    1,
    2,
    4
   ]
  },
  {
   "t": "Do pekáče",
   "d": "Cibuli nakrájej na měsíčky a dej na dno pekáče se sádlem. Maso polož kůží nahoru a podlij vodou asi 1 cm.",
   "i": [
    3,
    5,
    6
   ]
  },
  {
   "t": "Pečení přikryté",
   "d": "Přikryj víkem nebo alobalem a peč na 170 °C. Po 30 a 60 minutách zkontroluj vodu na dně, dolij horkou a maso přelij šťávou.",
   "s": 5400,
   "key": true
  },
  {
   "t": "Pečení odkryté",
   "d": "Odkryj, zvyš na 200 °C a peč dozlatova. Vodu jen dolévej, maso už nepřelévej, ať je kůrčička křupavá.",
   "s": 1800
  },
  {
   "t": "Odpočinek",
   "d": "Maso vyndej na prkénko a volně přikryj alobalem. Pekáč s výpekem nech stranou.",
   "s": 600
  },
  {
   "t": "Výpek",
   "d": "Výpek přeceď do kastrůlku, cibuli protlač přes sítko. Když je ho málo, dolij vodu, povař a vyškrábej připečené kousky ze dna pekáče.",
   "s": 300
  },
  {
   "t": "Podávání",
   "d": "Maso nakrájej na plátky přes vlákno a přelij výpekem."
  }
 ],
 "tips": [
  "Na večeři v 18:30 dej maso do trouby kolem 16:00.",
  "Měkkost: vidlička jde snadno. Když klade odpor, ještě 15–20 minut přikryté.",
  "Hranolky dej do trouby, jakmile maso odpočívá (220 °C, cca 20 min).",
  "Pekáč namoč hned po vylití výpeku."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 18. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "sekana-plech",
 "title": "Sekaná na plechu s bramborami",
 "subtitle": "Z kila mletého vepřového, vše na jednom plechu.",
 "category": "Hlavní jídlo",
 "time": 75,
 "servings": 6,
 "equipment": [
  "trouba",
  "plech"
 ],
 "tags": [
  "veprove",
  "trouba",
  "jedno-nadobi",
  "dvakrat"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Meatloaf_on_white_plate.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Meatloaf_on_white_plate.jpg"
 },
 "key": "Směs hněť rukama jen krátce, dokud se nespojí. Přepracovaná sekaná je tuhá.",
 "ingredients": [
  {
   "n": "mleté vepřové",
   "a": 1000,
   "u": "g"
  },
  {
   "n": "vejce",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "střední cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "menší syrová brambora (do směsi)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "bramborový škrob",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "hořčice (bezlepková)",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "sůl do masa",
   "a": 2,
   "u": "tsp"
  },
  {
   "n": "sušená majoránka",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "brambory na plech",
   "a": 1000,
   "u": "g"
  },
  {
   "n": "olej",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "sůl na brambory",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "kečup na potření (nepovinné)",
   "a": 2,
   "u": "tbsp"
  }
 ],
 "steps": [
  {
   "t": "Trouba",
   "d": "Předehřej na 200 °C (horkovzduch 180 °C). Plech vylož pečicím papírem."
  },
  {
   "t": "Brambory",
   "d": "Brambory nakrájej na měsíčky, promíchej s olejem a solí přímo na plechu a rozlož po okrajích.",
   "i": [
    10,
    11,
    12
   ]
  },
  {
   "t": "Směs",
   "d": "Cibuli a syrovou bramboru nastrouhej najemno, česnek prolisuj. Vše dej do mísy s masem, vejci, škrobem, hořčicí, solí, majoránkou a pepřem a krátce prohněť rukama.",
   "key": true,
   "i": [
    0,
    1,
    2,
    4,
    3,
    5,
    6,
    7,
    8,
    9
   ]
  },
  {
   "t": "Tvarování",
   "d": "Mokrýma rukama vytvaruj dvě šišky a polož je doprostřed plechu mezi brambory."
  },
  {
   "t": "První pečení",
   "d": "Peč 25 minut.",
   "s": 1500
  },
  {
   "t": "Obrácení",
   "d": "Brambory promíchej, sekanou potři kečupem. Peč dalších 25 minut.",
   "s": 1500,
   "i": [
    13
   ]
  },
  {
   "t": "Odpočinek",
   "d": "Nech sekanou 10 minut odpočinout, pak nakrájej na plátky.",
   "s": 600
  }
 ],
 "tips": [
  "Cibule syrová a nastrouhaná — nemusíš ji smažit a ušetříš pánev.",
  "Hotovo, když vytéká čirá šťáva, s teploměrem aspoň 72 °C uvnitř.",
  "Sekaná jde zamrazit na plátky proložené papírem (2–3 měsíce). Brambory ne.",
  "Misku od směsi namoč hned."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 10. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "veprovy-gulas",
 "title": "Vepřový guláš z plece",
 "subtitle": "Klasika se sekaným kmínem, zahuštěná škrobem. 1 kg masa = 5 porcí.",
 "category": "Hlavní jídlo",
 "time": 135,
 "servings": 5,
 "equipment": [
  "hrnec",
  "papinak"
 ],
 "tags": [
  "veprove",
  "papinak",
  "dvakrat"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hospodsky_gulasek.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Hospodsky_gulasek.jpg"
 },
 "key": "Papriku vmíchej do hrnce staženého z plotny. Na plotně by zhořkla.",
 "ingredients": [
  {
   "n": "vepřová plec, kostky cca 3 cm",
   "a": 1000,
   "u": "g"
  },
  {
   "n": "cibule (cca 4 velké)",
   "a": 700,
   "u": "g"
  },
  {
   "n": "sádlo nebo olej",
   "a": 3,
   "u": "tbsp"
  },
  {
   "n": "sladká paprika",
   "a": 3,
   "u": "tbsp"
  },
  {
   "n": "pálivá paprika (volitelně)",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "kmín celý",
   "a": 2,
   "u": "tsp"
  },
  {
   "n": "rajčatový protlak",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "stroužky česneku",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "majoránka",
   "a": 2,
   "u": "tsp"
  },
  {
   "n": "sůl",
   "a": 2,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "voda",
   "a": 1000,
   "u": "ml"
  },
  {
   "n": "bramborový škrob",
   "a": 2,
   "u": "tbsp"
  }
 ],
 "steps": [
  {
   "t": "Kmín",
   "d": "Kmín nasyp na prkénko se špetkou soli a nasekej velkým nožem, dokud se nezlomí většina zrnek.",
   "i": [
    5
   ]
  },
  {
   "t": "Krájení",
   "d": "Cibuli nakrájej nadrobno, maso na kostky asi 3 cm.",
   "i": [
    1,
    0
   ]
  },
  {
   "t": "Restování cibule",
   "d": "Na sádle restuj cibuli za častého míchání do zlatohněda. Tady vzniká chuť i hustota.",
   "s": 1200,
   "i": [
    2,
    1
   ]
  },
  {
   "t": "Maso",
   "d": "Přidej maso, osol, opepři a opékej, až zbělá.",
   "s": 600,
   "i": [
    0,
    9,
    10
   ]
  },
  {
   "t": "Paprika mimo plotnu",
   "d": "Odstav hrnec z plotny a vmíchej mletou papriku.",
   "key": true,
   "i": [
    3,
    4
   ]
  },
  {
   "t": "Kmín a protlak",
   "d": "Přidej sekaný kmín a protlak a podlij vodou, aby bylo maso skoro ponořené. Zbytek vody dolévej během dušení.",
   "i": [
    5,
    6,
    11
   ]
  },
  {
   "t": "Dušení",
   "d": "Přiveď k varu, ztlum a duš pod pokličkou do měkka. Občas promíchej a podlij. (V papiňáku 35 min pod tlakem.)",
   "s": 5400
  },
  {
   "t": "Dochucení",
   "d": "Přidej prolisovaný česnek a majoránku. Škrob rozmíchej ve 3 tbsp studené vody, vlij za stálého míchání a provař.",
   "s": 300,
   "i": [
    7,
    8,
    12
   ]
  },
  {
   "t": "Odpočinek",
   "d": "Stáhni z plotny a nech pod pokličkou dojít.",
   "s": 600
  }
 ],
 "tips": [
  "Papiňák: po natlakování stáhni plotnu na ⅓ výkonu (3–4 z 9).",
  "Pálivou papriku pro děti vynech, dospělí si přisypou chilli.",
  "Druhý den je guláš lepší — vař rovnou dvojitou dávku.",
  "Příloha: brambory nebo rýže (klasický knedlík má lepek)."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 8. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "kureci-polevka",
 "title": "Kuřecí polévka s rýží a zeleninou",
 "subtitle": "Vývarová, hotová za 30 minut v jednom hrnci.",
 "category": "Polévka",
 "time": 30,
 "servings": 4,
 "equipment": [
  "hrnec"
 ],
 "tags": [
  "polevka",
  "kure",
  "rychle",
  "jedno-nadobi"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bowl_of_chicken_soup.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Bowl_of_chicken_soup.jpg"
 },
 "key": "Zeleninu nejdřív pořádně orestuj dozlatova. Polévka pak chutná jako poctivý vývar, i když se vaří jen chvilku.",
 "ingredients": [
  {
   "n": "olej nebo máslo",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "mrkev",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "petržel (kořen)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "kuřecí prsa",
   "a": 400,
   "u": "g"
  },
  {
   "n": "voda",
   "a": 1500,
   "u": "ml"
  },
  {
   "n": "bujón (bezlepkový)",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "rýže",
   "a": 80,
   "u": "g"
  },
  {
   "n": "mražený hrášek",
   "a": 100,
   "u": "g"
  },
  {
   "n": "petrželová nať",
   "a": 1,
   "u": "hrst"
  },
  {
   "n": "sůl",
   "a": 0.5,
   "u": "tsp"
  }
 ],
 "steps": [
  {
   "t": "Zelenina",
   "d": "Cibuli nakrájej najemno, mrkev a petržel na kolečka, česnek na plátky.",
   "i": [
    1,
    2,
    3,
    4
   ]
  },
  {
   "t": "Orestovat",
   "d": "V hrnci na oleji orestuj cibuli, mrkev a petržel dozlatova. Na konci přidej česnek.",
   "s": 300,
   "key": true,
   "i": [
    0,
    1,
    2,
    3,
    4
   ]
  },
  {
   "t": "Kuře",
   "d": "Kuře nakrájej na malé kostky, přidej do hrnce a krátce opeč, až zbělá.",
   "s": 180,
   "i": [
    5
   ]
  },
  {
   "t": "Zalít a rýže",
   "d": "Zalij vodou, rozdrob bujóny a přisyp propláchnutou rýži. Vař mírně pod pokličkou.",
   "s": 900,
   "i": [
    6,
    7,
    8
   ]
  },
  {
   "t": "Hrášek a dochucení",
   "d": "Přidej hrášek, povař a dochuť solí. Vypni a vmíchej nasekanou nať.",
   "s": 180,
   "i": [
    9,
    11,
    10
   ]
  }
 ],
 "tips": [
  "Rýže rovnou do polévky — nic dalšího k mytí.",
  "Kuře krájej až po zelenině, ať nemusíš mezi tím mýt prkénko.",
  "Stehenní řízky místo prsou jsou šťavnatější.",
  "Druhý den rýže vývar nasaje — při ohřevu dolij vodu."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 10. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "hamburgery",
 "title": "Hamburgery mezi krajíci",
 "subtitle": "Z 500 g míchaného mletého masa, s opečeným bezlepkovým chlebem.",
 "category": "Hlavní jídlo",
 "time": 30,
 "servings": 4,
 "equipment": [
  "panev24"
 ],
 "tags": [
  "hit",
  "rychle",
  "jedno-nadobi"
 ],
 "kidsLiked": true,
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Cheeseburger_maison.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Cheeseburger_maison.jpg"
 },
 "key": "Maso nesol dopředu a placky na pánvi nemačkej. Zbytek odpustí chyby.",
 "ingredients": [
  {
   "n": "míchané mleté maso",
   "a": 500,
   "u": "g"
  },
  {
   "n": "plnotučná hořčice (bezlepková)",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "stroužky česneku",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "sladká mletá paprika",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "sůl",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "krajíce bezlepkového chleba",
   "a": 8,
   "u": "ks"
  },
  {
   "n": "plátky sýra",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "kyselé okurky",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "rajče",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "olej na smažení",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "kečup a majonéza",
   "a": 0,
   "u": "podle chuti"
  }
 ],
 "steps": [
  {
   "t": "Ochucení",
   "d": "Maso, hořčici, prolisovaný česnek, papriku a pepř promíchej rukou jen do spojení. Sůl zatím ne.",
   "i": [
    0,
    1,
    2,
    3,
    5
   ]
  },
  {
   "t": "Placky",
   "d": "Vytvaruj 4 placky o kus širší než krajíc, 1,5 cm silné, palcem udělej důlek doprostřed. Dej do lednice a mezitím nakrájej cibuli na kolečka, okurky a rajče na plátky.",
   "s": 600,
   "i": [
    8,
    9,
    10
   ]
  },
  {
   "t": "Chleba",
   "d": "Na suché pánvi opeč krajíce z obou stran dozlatova a dej stranou.",
   "s": 180,
   "i": [
    6
   ]
  },
  {
   "t": "První strana",
   "d": "Až teď placky z obou stran osol. Na rozpálený olej je polož a nehýbej s nimi.",
   "s": 210,
   "key": true,
   "i": [
    4,
    11
   ]
  },
  {
   "t": "Otočit a sýr",
   "d": "Otoč jednou, na každou placku polož plátek sýra a dosmaž. Uvnitř šťavnaté, ne růžové.",
   "s": 180,
   "i": [
    7
   ]
  },
  {
   "t": "Odpočinek",
   "d": "Sundej placky na prkénko, ať se šťáva vsákne zpět.",
   "s": 180
  },
  {
   "t": "Složení",
   "d": "Krajíc potři kečupem a majonézou, navrch maso se sýrem, cibule, okurka, rajče a druhý krajíc.",
   "i": [
    12,
    6,
    8,
    9,
    10
   ]
  }
 ],
 "tips": [
  "Placka se při smažení stáhne — proto širší než krajíc.",
  "Chleba opeč ve stejné pánvi před masem, žádné nádobí navíc.",
  "Mísu od masa hned vypláchni studenou vodou."
 ],
 "notes": [
  {
   "who": "Lukáš",
   "date": "2026-09",
   "text": "Děti hamburgery snědly, hit."
  }
 ],
 "version": 3,
 "updated": "2026-10-23",
 "source": "chat 13. 9. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Chleba upřesněn na bezlepkový."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "mac-and-cheese",
 "title": "Mac and cheese se šunkou",
 "subtitle": "Verze se sójovým mlékem, omáčka zahuštěná škrobem.",
 "category": "Hlavní jídlo",
 "time": 25,
 "servings": 4,
 "equipment": [
  "hrnec"
 ],
 "tags": [
  "testoviny",
  "rychle",
  "jedno-nadobi"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Homemade_mac_and_cheese.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Homemade_mac_and_cheese.jpg"
 },
 "key": "Sójové mléko jen mírně probublávej a sýr přidávej mimo plotnu. Při prudkém varu se sója i sýr srazí.",
 "ingredients": [
  {
   "n": "bezlepkové těstoviny (kolínka)",
   "a": 400,
   "u": "g"
  },
  {
   "n": "šunka, kostičky",
   "a": 200,
   "u": "g"
  },
  {
   "n": "máslo (nebo 3 tbsp oleje)",
   "a": 40,
   "u": "g"
  },
  {
   "n": "kukuřičný škrob (Solamyl)",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "sójové mléko, neslazené",
   "a": 600,
   "u": "ml"
  },
  {
   "n": "nastrouhaný eidam",
   "a": 250,
   "u": "g"
  },
  {
   "n": "tavený sýr (nepovinné)",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "sůl (až nakonec)",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "muškátový oříšek",
   "a": 0,
   "u": "špetka"
  }
 ],
 "steps": [
  {
   "t": "Těstoviny",
   "d": "Vař v osolené vodě o minutu kratší než na obalu, sceď a nech stranou.",
   "s": 480,
   "i": [
    0
   ]
  },
  {
   "t": "Škrob a šunka",
   "d": "Škrob rozmíchej v hrnku se studeným sójovým mlékem (cca 4 tbsp). Šunku nakrájej na kostičky.",
   "i": [
    3,
    [
     4,
     0.1
    ],
    1
   ]
  },
  {
   "t": "Šunka",
   "d": "Ve stejném hrnci rozpusť máslo a šunku krátce opeč.",
   "s": 120,
   "i": [
    2,
    1
   ]
  },
  {
   "t": "Omáčka",
   "d": "Ztlum na střední stupeň, přilij zbytek mléka a nech jen mírně probublávat. Vmíchej rozmíchaný škrob a nech zhoustnout.",
   "s": 180,
   "i": [
    [
     4,
     0.9
    ],
    3
   ]
  },
  {
   "t": "Sýr mimo plotnu",
   "d": "Stáhni hrnec z plotny, přidávej sýr po hrstech a míchej, dokud se nerozpustí. Ochutnej, osol a přidej muškát.",
   "key": true,
   "i": [
    5,
    6,
    7,
    8
   ]
  },
  {
   "t": "Spojení",
   "d": "Vrať těstoviny do omáčky, promíchej a nech chvilku stát.",
   "s": 60,
   "i": [
    0
   ]
  }
 ],
 "tips": [
  "Sójové mléko neslazené a bez příchutě.",
  "Nezhoustne? Ještě ½ tbsp škrobu ve studené vodě.",
  "Šunka bývá slaná — sol až po ochutnání. A mrkni na složení kvůli lepku.",
  "Hrnec namoč hned, zaschlý sýr se drhne špatně."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 7. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "sladkokysele-kure",
 "title": "Sladkokyselé kuře",
 "subtitle": "S paprikou a ananasem, evropská verze bez speciálních surovin.",
 "category": "Hlavní jídlo",
 "time": 40,
 "servings": 4,
 "equipment": [
  "wok",
  "ryzovar"
 ],
 "tags": [
  "kure",
  "ryze"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Sweet_and_sour_chicken_5.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Sweet_and_sour_chicken_5.jpg"
 },
 "key": "Kuře vrať do omáčky až úplně na konci a hned podávej. Když se v ní vaří, obal změkne.",
 "ingredients": [
  {
   "n": "kuřecí prsa, kostky",
   "a": 600,
   "u": "g"
  },
  {
   "n": "vejce",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "bramborový škrob (obal)",
   "a": 4,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "olej",
   "a": 4,
   "u": "tbsp"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "paprika (červená a zelená)",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "ananas v kousích (plechovka)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "kečup",
   "a": 4,
   "u": "tbsp"
  },
  {
   "n": "ocet",
   "a": 3,
   "u": "tbsp"
  },
  {
   "n": "cukr",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "bezlepková sójovka (tamari)",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "škrob do omáčky + 3 tbsp vody",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "rýže",
   "a": 300,
   "u": "g"
  }
 ],
 "steps": [
  {
   "t": "Rýže",
   "d": "Rýži propláchni a pusť v rýžovaru jako první.",
   "i": [
    14
   ]
  },
  {
   "t": "Omáčka",
   "d": "Ananas sceď, šťávu (cca 120 ml) slij do hrnku a smíchej s kečupem, octem, cukrem a sójovkou. Škrob rozmíchej ve 3 tbsp vody a přilij. Kousky ananasu odlož.",
   "i": [
    8,
    9,
    10,
    11,
    12,
    13
   ]
  },
  {
   "t": "Zelenina",
   "d": "Cibuli a papriky nakrájej na kousky asi 2 cm, česnek nasekej.",
   "i": [
    5,
    6,
    7
   ]
  },
  {
   "t": "Obalení",
   "d": "Kuře nakrájej na kostky 2–3 cm, osol, promíchej s rozšlehaným vejcem a zasyp škrobem, aby byl každý kousek obalený.",
   "i": [
    0,
    3,
    1,
    2
   ]
  },
  {
   "t": "1. dávka",
   "d": "Na polovině oleje opeč polovinu kuřete dozlatova. Vyndej na talíř.",
   "s": 300,
   "i": [
    [
     4,
     0.5
    ],
    [
     0,
     0.5
    ]
   ]
  },
  {
   "t": "2. dávka",
   "d": "Přilij zbytek oleje a stejně opeč druhou polovinu. Vyndej k první dávce.",
   "s": 300,
   "i": [
    [
     4,
     0.5
    ],
    [
     0,
     0.5
    ]
   ]
  },
  {
   "t": "Zelenina na pánev",
   "d": "Ve stejné pánvi krátce orestuj cibuli, papriky a česnek. Má zůstat trochu křupavá.",
   "s": 180,
   "i": [
    5,
    6,
    7
   ]
  },
  {
   "t": "Zahuštění",
   "d": "Omáčku v hrnku promíchej (škrob se usadí), vlij do pánve a nech probublat, dokud nezhoustne a nezleskne.",
   "s": 120
  },
  {
   "t": "Vrátit kuře",
   "d": "Vrať opečené kuře z talíře a kousky ananasu, jen promíchej, aby se obalily omáčkou, a hned podávej s rýží.",
   "s": 60,
   "key": true,
   "i": [
    0,
    8
   ]
  }
 ],
 "tips": [
  "Kuře opékej ve dvou dávkách, přeplněná pánev ho dusí.",
  "Dětem omáčku zvlášť na namáčení.",
  "Zbytky skladuj kuře a omáčku odděleně.",
  "Pánev hned namoč, zaschlý škrob se špatně drhne."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 22. 9. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "oyakodon",
 "title": "Oyakodon",
 "subtitle": "Kuře s vejcem na rýži. Rýže v rýžovaru, kuře s vejcem na pánvi.",
 "category": "Hlavní jídlo",
 "time": 30,
 "servings": 4,
 "equipment": [
  "ryzovar",
  "panev24"
 ],
 "tags": [
  "kure",
  "ryze",
  "jedno-nadobi"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyakodon_003.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Oyakodon_003.jpg"
 },
 "key": "Vejce dej do pánve až na konci a pod pokličkou ho jen zatáhni. Přetažené vejce je gumové.",
 "ingredients": [
  {
   "n": "rýže (jasmínová nebo kulatozrnná)",
   "a": 300,
   "u": "g"
  },
  {
   "n": "voda na rýži (nebo po rysku rýžovaru)",
   "a": 400,
   "u": "ml"
  },
  {
   "n": "kuřecí stehna bez kosti",
   "a": 500,
   "u": "g"
  },
  {
   "n": "větší cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "voda do omáčky",
   "a": 150,
   "u": "ml"
  },
  {
   "n": "bezlepková sójovka (tamari)",
   "a": 4,
   "u": "tbsp"
  },
  {
   "n": "cukr",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "olej",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "vejce",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "jarní cibulka (nepovinné)",
   "a": 2,
   "u": "ks"
  }
 ],
 "steps": [
  {
   "t": "Rýže do rýžovaru",
   "d": "Rýži propláchni 2–3× studenou vodou, až je voda skoro čirá. Dej ji do rýžovaru, zalij vodou a zapni. Řiď se pípnutím, po dovaření ji nech zavřenou na „udržování“.",
   "i": [
    0,
    1
   ]
  },
  {
   "t": "Omáčka a krájení",
   "d": "V hrnku smíchej vodu, sójovku a cukr. Kuře nakrájej na kostky 2–3 cm, cibuli na proužky.",
   "i": [
    4,
    5,
    6,
    2,
    3
   ]
  },
  {
   "t": "Cibule",
   "d": "Na pánvi rozehřej olej a na středním stupni osmahni cibuli, až změkne.",
   "s": 180,
   "i": [
    7,
    3
   ]
  },
  {
   "t": "Kuře v omáčce",
   "d": "Vlij omáčku, přiveď k varu, přidej kuře a duš pod pokličkou na mírném stupni. Rozkroj větší kousek, nesmí být uvnitř růžový.",
   "s": 480,
   "i": [
    4,
    5,
    6,
    2
   ]
  },
  {
   "t": "Vejce",
   "d": "Vejce jen lehce rozmíchej vidličkou, nalij rovnoměrně na kuře, přiklop pokličkou a nech na mírném stupni zatáhnout. Pro děti o 2 minuty déle.",
   "s": 180,
   "key": true,
   "i": [
    8
   ]
  },
  {
   "t": "Podávání",
   "d": "Rýži načechrej a dej do misek, navrch kuře s vejcem i se šťávou a posyp nakrájenou jarní cibulkou.",
   "i": [
    0,
    9
   ]
  }
 ],
 "tips": [
  "Rýži zapni jako první, kuře na pánvi je hotové za čtvrt hodiny a rýžovar ji mezitím udrží teplou.",
  "Stehna jsou lepší než prsa, v omáčce nevyschnou.",
  "Dospělí si můžou přidat chilli nebo pár kapek sójovky na talíři.",
  "Nádobu rýžovaru napusť hned vodou, přichycená rýže pak jde dolů sama."
 ],
 "notes": [
  {
   "who": "Lukáš, Tomáš, Anička",
   "date": "2026-10-21",
   "text": "Všem třem chutnalo (hodnocení z appky)."
  },
  {
   "who": "Lukáš",
   "date": "2026-11-07",
   "text": "Rýže v rýžovaru, ne v papiňáku."
  },
  {
   "who": "Lukáš",
   "date": "2026-11-20",
   "text": "Uvařeno, povedlo se."
  }
 ],
 "version": 5,
 "updated": "2026-11-13",
 "source": "chat 17. 9. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Sójová omáčka nahrazena bezlepkovou (tamari)."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  },
  {
   "v": 4,
   "date": "2026-10-31",
   "text": "Nová verze: rýže v papiňáku, kuře s vejcem na pánvi místo všeho v rýžovaru."
  },
  {
   "v": 5,
   "date": "2026-11-13",
   "text": "Rýže zpátky v rýžovaru místo papiňáku, kuře s vejcem dál na pánvi."
  }
 ],
 "kidsLiked": true
},
{
 "id": "livance",
 "title": "Bezlepkové lívance",
 "subtitle": "Nadýchané, z běžné bezlepkové směsi. 4 porce ≈ 16 lívanců.",
 "category": "Snídaně",
 "time": 30,
 "servings": 4,
 "equipment": [
  "panev24"
 ],
 "tags": [
  "snidane",
  "sladke",
  "rychle"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pancakes_(Unsplash_CKipn7XSyEU).jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Pancakes_(Unsplash_CKipn7XSyEU).jpg"
 },
 "key": "Nech těsto 10 minut odpočinout. Bezlepková mouka pomalu nasává tekutinu a lívance pak drží tvar.",
 "ingredients": [
  {
   "n": "bezlepková mouka (univerzální směs)",
   "a": 250,
   "u": "g"
  },
  {
   "n": "vejce",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "mléko",
   "a": 300,
   "u": "ml"
  },
  {
   "n": "cukr",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "bezlepkový prášek do pečiva",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "sůl",
   "a": 0,
   "u": "špetka"
  },
  {
   "n": "rozpuštěné máslo",
   "a": 30,
   "u": "g"
  },
  {
   "n": "olej na pánev",
   "a": 1,
   "u": "tbsp"
  }
 ],
 "steps": [
  {
   "t": "Suché",
   "d": "V míse prošlehej mouku, cukr, prášek do pečiva a sůl.",
   "i": [
    0,
    3,
    4,
    5
   ]
  },
  {
   "t": "Mokré",
   "d": "Máslo rozpusť (mikrovlnka 30 s). Přidej do mísy vejce, mléko a máslo a vyšlehej hladké hustší těsto.",
   "i": [
    1,
    2,
    6
   ]
  },
  {
   "t": "Odpočinek",
   "d": "Nech těsto stát. Mezitím rozehřej pánev na středně vysoký stupeň.",
   "s": 600,
   "key": true
  },
  {
   "t": "První strana",
   "d": "Pánev potři olejem, dávej po 1 tbsp těsta, 3–4 lívance najednou. Peč, dokud se na povrchu neudělají bublinky.",
   "s": 120,
   "i": [
    7
   ]
  },
  {
   "t": "Obrátit",
   "d": "Obrať a dopeč dozlatova. Hotové dávej na talíř do trouby na 60 °C a opakuj se zbytkem těsta.",
   "s": 90
  },
  {
   "t": "Podávej",
   "d": "S tvarohem a ovocem, marmeládou nebo javorovým sirupem."
  }
 ],
 "tips": [
  "Výsledek hodně závisí na bezlepkové směsi. Používej tu, se kterou se lívance povedly, a jinou nezkoušej na poslední chvíli.",
  "Po prvním lívanci ztlum na střední stupeň, elektrická plotna drží teplo.",
  "Obracej, až okraje zmatní, dřív se trhají.",
  "Hotové na talíř do trouby na 60 °C.",
  "Mísu hned namoč, těsto zaschne jako beton."
 ],
 "notes": [
  {
   "who": "Lukáš",
   "date": "2026-10-24",
   "text": "Nepovedlo se kvůli jiné bezlepkové mouce. Najít a zapsat sem značku směsi, se kterou to šlo."
  }
 ],
 "version": 3,
 "updated": "2026-10-31",
 "source": "chat 10. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  },
  {
   "v": 3,
   "date": "2026-10-31",
   "text": "Poznámka ke směsi bezlepkové mouky."
  }
 ],
 "cookedSeed": 1,
 "cookedSeedLast": "2026-10-24"
},
{
 "id": "banana-bread",
 "title": "Bezlepkový banana bread",
 "subtitle": "Hranatá forma 30 × 11 cm, 175 °C, v robotu Bosch MUM 5.",
 "category": "Pečení",
 "time": 100,
 "servings": 12,
 "servingsLabel": "plátků",
 "equipment": [
  "robot",
  "forma",
  "trouba"
 ],
 "tags": [
  "peceni",
  "sladke"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Banana_bread_loaf_on_a_plate.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Banana_bread_loaf_on_a_plate.jpg"
 },
 "key": "Po přidání mouky už jen krátce promíchej (stupeň 1, cca 30 s). Přemíchané bezlepkové těsto je hutné.",
 "ingredients": [
  {
   "n": "velmi zralé banány (cca 400 g bez slupky)",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "vejce",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "změklé máslo nebo Hera",
   "a": 110,
   "u": "g"
  },
  {
   "n": "cukr",
   "a": 120,
   "u": "g"
  },
  {
   "n": "vanilkový cukr (sáček)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "bezlepková mouka na pečení",
   "a": 250,
   "u": "g"
  },
  {
   "n": "bezlepkový kypřicí prášek",
   "a": 12,
   "u": "g"
  },
  {
   "n": "sůl",
   "a": 0,
   "u": "špetka"
  },
  {
   "n": "mléko",
   "a": 50,
   "u": "ml"
  },
  {
   "n": "čokoláda nebo ořechy (volitelně)",
   "a": 80,
   "u": "g"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Troubu na 175 °C horní/spodní, formu vylož papírem s přesahem.",
   "s": 600
  },
  {
   "t": "Banány",
   "d": "Banány oloupej a rozmačkej vidličkou na kaši.",
   "i": [
    0
   ]
  },
  {
   "t": "Máslo a cukr",
   "d": "Do mísy robota dej máslo s cukrem a vanilkovým cukrem, míchací metlou šlehej do světlé pěny.",
   "s": 180,
   "tag": "stupeň 4",
   "i": [
    2,
    3,
    4
   ]
  },
  {
   "t": "Vejce",
   "d": "Přidávej vejce po jednom, každé nech zapracovat.",
   "tag": "stupeň 3",
   "i": [
    1
   ]
  },
  {
   "t": "Banány a mléko",
   "d": "Přidej banánovou kaši a mléko, krátce promíchej.",
   "tag": "stupeň 2",
   "i": [
    0,
    8
   ]
  },
  {
   "t": "Mouka",
   "d": "Mouku smíchej s práškem a solí, přisyp a míchej jen do spojení (cca 30 s). Čokoládu nebo ořechy vmíchej stěrkou.",
   "tag": "stupeň 1",
   "key": true,
   "i": [
    5,
    6,
    7,
    9
   ]
  },
  {
   "t": "Odpočinek těsta",
   "d": "Nech těsto v míse 10 minut stát, mouka nasaje tekutinu a těsto zhoustne.",
   "s": 600
  },
  {
   "t": "Pečení, první část",
   "d": "Těsto nalij do formy a uhlaď. Peč na 175 °C prvních 35 minut.",
   "s": 2100
  },
  {
   "t": "Přikrýt a dopéct",
   "d": "Formu přikryj alobalem, ať vršek nezhnědne moc, a peč dalších 20–30 minut (celkem 55–65). Hotovo, když špejle vyjde suchá. Kontroluj od 20. minuty.",
   "s": 1200
  },
  {
   "t": "Chladnutí",
   "d": "15 minut nech ve formě, pak vytáhni za papír na mřížku a nech úplně vychladnout.",
   "s": 900
  }
 ],
 "tips": [
  "Banány skoro černé = sladší a vláčnější.",
  "Krájej až vychladlý, teplý se drolí. Plátky jdou zamrazit.",
  "Čtvercová forma 20 × 20: špejlí kontroluj už kolem 40. minuty.",
  "Mísu robota a metlu namoč hned."
 ],
 "notes": [
  {
   "who": "Lukáš",
   "date": "2026-11-04",
   "text": "Uvařeno, povedlo se."
  },
  {
   "who": "Lukáš",
   "date": "2026-11-16",
   "text": "Chyběl timer na pečení 55–65 minut a jak dlouho nechat těsto odpočinout. Zapracováno: časovače u odpočinku a obou částí pečení."
  }
 ],
 "version": 3,
 "updated": "2026-12-12",
 "source": "chat 10. 10. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  },
  {
   "v": 3,
   "date": "2026-12-12",
   "text": "Pečení rozdělené na dvě části s časovači (35 min + 20–30 min pod alobalem), odpočinek těsta 10 min s časovačem."
  }
 ]
},
{
 "id": "mramorova-babovka",
 "title": "Mramorová bábovka",
 "subtitle": "Nadýchaná, v robotu Bosch MUM 5, hranatá forma 30 × 11 cm.",
 "category": "Pečení",
 "time": 90,
 "servings": 12,
 "servingsLabel": "plátků",
 "equipment": [
  "robot",
  "forma",
  "trouba"
 ],
 "tags": [
  "peceni",
  "sladke"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Marble_B%C3%A1bovka.JPG?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Marble_B%C3%A1bovka.JPG"
 },
 "key": "Máslo s cukrem šlehej celých 5 minut do světlé pěny — z toho je nadýchanost. V půlce shrň máslo ze stěn.",
 "ingredients": [
  {
   "n": "změklé máslo nebo Hera",
   "a": 200,
   "u": "g"
  },
  {
   "n": "cukr",
   "a": 180,
   "u": "g"
  },
  {
   "n": "vanilkový cukr (sáček)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "vejce (pokojová teplota)",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "bezlepková mouka na pečení",
   "a": 250,
   "u": "g"
  },
  {
   "n": "bezlepkový kypřicí prášek",
   "a": 12,
   "u": "g"
  },
  {
   "n": "mléko",
   "a": 100,
   "u": "ml"
  },
  {
   "n": "kakao",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "mléko do kakaové části",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 0,
   "u": "špetka"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Máslo a vejce vytáhni hodinu předem z lednice (Hera stačí 15–20 min). Troubu na 170 °C, formu vylož papírem.",
   "s": 600
  },
  {
   "t": "Máslo a cukr — 1. půlka",
   "d": "Do mísy robota dej máslo, cukr a vanilkový cukr, šlehej míchací metlou.",
   "s": 150,
   "tag": "stupeň 4",
   "key": true,
   "i": [
    0,
    1,
    2
   ]
  },
  {
   "t": "Shrnout",
   "d": "Zastav robota a stěrkou shrň máslo ze stěn dolů."
  },
  {
   "t": "Máslo a cukr — 2. půlka",
   "d": "Šlehej dál do světlé nadýchané pěny.",
   "s": 150,
   "tag": "stupeň 4"
  },
  {
   "t": "Vejce",
   "d": "Přidávej vejce po jednom, každé cca 30 s.",
   "tag": "stupeň 3",
   "i": [
    3
   ]
  },
  {
   "t": "Mouka a mléko",
   "d": "Mouku smíchej s práškem a solí. Střídavě s mlékem přidávej do mísy, jen do spojení (30–40 s). Zbytek dotáhni stěrkou.",
   "tag": "stupeň 1",
   "i": [
    4,
    5,
    9,
    6
   ]
  },
  {
   "t": "Kakaová část",
   "d": "Třetinu těsta přendej do jiné misky a lžící vmíchej kakao s mlékem.",
   "i": [
    7,
    8
   ]
  },
  {
   "t": "Mramorování",
   "d": "Do formy střídavě dávej světlé a tmavé těsto, vidličkou jednou provlni."
  },
  {
   "t": "Pečení",
   "d": "Peč 45–55 minut, od 40. minuty kontroluj špejlí. Hotovo, když vyjde suchá.",
   "s": 3000
  },
  {
   "t": "Chladnutí",
   "d": "10 minut nech ve formě, pak vytáhni za papír.",
   "s": 600
  }
 ],
 "tips": [
  "Šlehací metla (jemné drátky) je na sníh, na máslo použij míchací.",
  "Hera 1 : 1 místo másla funguje, přidej víc vanilky nebo citronovou kůru.",
  "Čtvercová forma 20 × 20: špejle už kolem 40. minuty.",
  "Mísu a metlu napusť vodou hned po nalití těsta."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 10. 10. 2026 (doplněno ze shrnutí)",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "tortilla-espanola",
 "title": "Tortilla española z mikrovlnky",
 "subtitle": "Bramborová tortilla na celou pánev 24 cm, brambory předvařené v mikrovlnce.",
 "category": "Hlavní jídlo",
 "time": 30,
 "servings": 4,
 "equipment": [
  "panev24",
  "mikrovlnka"
 ],
 "tags": [
  "rychle",
  "jedno-nadobi"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Tortilla_Espa%C3%B1ola.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Tortilla_Espa%C3%B1ola.jpg"
 },
 "key": "Brambory z mikrovlnky jsou skoro hotové, stačí je s cibulí jen orestovat dozlatova. Žádné dlouhé dušení v oleji.",
 "ingredients": [
  {
   "n": "brambory (syrové)",
   "a": 600,
   "u": "g"
  },
  {
   "n": "velká vejce",
   "a": 5,
   "u": "ks"
  },
  {
   "n": "menší cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "olej na smažení",
   "a": 4,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 1,
   "u": "tsp"
  }
 ],
 "steps": [
  {
   "t": "Brambory v mikrovlnce",
   "d": "Brambory oloupej a nakrájej na plátky asi 0,5 cm. Dej do misky, pokap lžící vody, přikryj a dej na plný výkon. V půlce promíchej. Mají být měkké, ale ne rozpadlé.",
   "s": 420,
   "i": [
    0
   ]
  },
  {
   "t": "Cibule",
   "d": "Cibuli nakrájej na tenké proužky.",
   "i": [
    2
   ]
  },
  {
   "t": "Orestovat",
   "d": "Na pánvi 24 cm rozehřej většinu oleje na střední stupeň, orestuj cibuli doměkka, přidej brambory a opatrně restuj, až lehce zezlátnou.",
   "s": 360,
   "key": true,
   "i": [
    [
     3,
     0.75
    ],
    2,
    0
   ]
  },
  {
   "t": "Vejce",
   "d": "V míse rozšlehej vejce se solí, vmíchej brambory s cibulí z pánve a nech pár minut nasáknout.",
   "s": 300,
   "i": [
    1,
    4
   ]
  },
  {
   "t": "První strana",
   "d": "Do pánve dej zbytek oleje, nalij směs a na mírném stupni smaž, dokud okraje nezpevní.",
   "s": 240,
   "i": [
    [
     3,
     0.25
    ]
   ]
  },
  {
   "t": "Obrátit",
   "d": "Přiklop pánev velkým plochým talířem, rychle otoč a tortillu sklouzni zpět nesmaženou stranou dolů."
  },
  {
   "t": "Druhá strana",
   "d": "Dosmaž na mírném stupni, střed má zůstat jemně šťavnatý, ne tekutý.",
   "s": 180
  },
  {
   "t": "Odpočinek",
   "d": "Sundej z pánve, nech chvíli ustálit a krájej na klíny.",
   "s": 180
  }
 ],
 "tips": [
  "Talíř na obracení o něco větší než pánev.",
  "Pánev hned po vyklopení namoč do vody.",
  "Chutná i vlažná nebo studená druhý den."
 ],
 "notes": [
  {
   "who": "Lukáš",
   "date": "2026-10-21",
   "text": "Chutnalo (hodnocení z appky)."
  }
 ],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 26. 8. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "kfc-palicky",
 "title": "Domácí „KFC“ paličky z trouby",
 "subtitle": "Křupavé obalované paličky bez smažení. 750 g = 3 porce.",
 "category": "Hlavní jídlo",
 "time": 90,
 "servings": 3,
 "equipment": [
  "trouba",
  "plech"
 ],
 "tags": [
  "hit",
  "kure",
  "trouba"
 ],
 "kidsLiked": true,
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Crispy_Fried_Chicken_Drumsticks_Leg_Piece.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Crispy_Fried_Chicken_Drumsticks_Leg_Piece.jpg"
 },
 "key": "Před obalením nech paličky okapat nad miskou. Moc marinády je důvod, proč obal měkne a opadává.",
 "ingredients": [
  {
   "n": "kuřecí paličky",
   "a": 750,
   "u": "g"
  },
  {
   "n": "kefír nebo bílý jogurt",
   "a": 150,
   "u": "ml"
  },
  {
   "n": "plnotučná hořčice (bezlepková)",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "vejce",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "bezlepková strouhanka nebo drcené kukuřičné lupínky",
   "a": 120,
   "u": "g"
  },
  {
   "n": "bramborový škrob",
   "a": 3,
   "u": "tbsp"
  },
  {
   "n": "mletá sladká paprika",
   "a": 2,
   "u": "tsp"
  },
  {
   "n": "sušený česnek",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "sušený tymián nebo majoránka",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "sůl",
   "a": 1.5,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "olej na pokapání",
   "a": 3,
   "u": "tbsp"
  }
 ],
 "steps": [
  {
   "t": "Marináda",
   "d": "V misce rozmíchej kefír, hořčici a vejce. Vlož paličky, promíchej a nech stát (klidně půl dne v lednici).",
   "s": 1800,
   "i": [
    1,
    2,
    3,
    0
   ]
  },
  {
   "t": "Trouba",
   "d": "200 °C (horkovzduch 185 °C). Plech s pečicím papírem, ideálně mřížka na plechu.",
   "s": 900
  },
  {
   "t": "Obalovací směs",
   "d": "Na velkém talíři smíchej strouhanku, škrob, koření, sůl a pepř.",
   "i": [
    4,
    5,
    6,
    7,
    8,
    9,
    10
   ]
  },
  {
   "t": "Obalit",
   "d": "Paličky nech okapat nad miskou, pak je přitlač do směsi ze všech stran. Pokládej na plech tak, aby se nedotýkaly. Mokrá ruka, suchá ruka.",
   "key": true,
   "i": [
    0
   ]
  },
  {
   "t": "Pokapat olejem",
   "d": "Rovnoměrně pokapej olejem. Bez něj zůstane obal bílý a moučný.",
   "i": [
    [
     11,
     0.7
    ]
   ]
  },
  {
   "t": "První pečení",
   "d": "Peč a nehýbej s nimi.",
   "s": 1500
  },
  {
   "t": "Obrátit a dopéct",
   "d": "Otoč, spodní stranu jen lehce potři zbytkem oleje. Mražené hranolky můžeš přidat teď. Když je obal měkký, zvyš na 220 °C a posledních 5 minut zapni gril.",
   "s": 1200,
   "i": [
    [
     11,
     0.3
    ]
   ]
  },
  {
   "t": "Odpočinek",
   "d": "Nech 5 minut stát, obal se ustálí.",
   "s": 300
  }
 ],
 "tips": [
  "Opadané kousky nepřimáčkávej zpět, strhneš další.",
  "Drcené neslazené kukuřičné lupínky drží líp a zůstanou křupavé i vychladlé (hlídej, ať jsou bezlepkové).",
  "Dip: zakysaná smetana s pažitkou, nebo kečup.",
  "Studené druhý den do krabičky."
 ],
 "notes": [
  {
   "who": "Lukáš",
   "date": "2026-09",
   "text": "Po obrácení byl obal měkký a opadával. Příště nechat paličky před obalením okapat."
  }
 ],
 "version": 3,
 "updated": "2026-10-23",
 "source": "chat 12. 9. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Strouhanka a mouka nahrazeny bezlepkovými, přidáno okapání před obalením."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "burtgulas",
 "title": "Buřtguláš z dunajské a uherské",
 "subtitle": "Z trvanlivých klobás. Sůl až úplně na konci.",
 "category": "Hlavní jídlo",
 "time": 40,
 "servings": 4,
 "equipment": [
  "hrnec"
 ],
 "tags": [
  "hit",
  "jedno-nadobi",
  "dvakrat"
 ],
 "kidsLiked": true,
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gulasch.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Gulasch.jpg"
 },
 "key": "Klobásy vyškvař nasucho, vyndej a vrať je až na konci jen prohřát. Kdyby se vařily celou dobu, ztvrdnou a omáčka se přesolí.",
 "ingredients": [
  {
   "n": "dunajská klobása",
   "a": 200,
   "u": "g"
  },
  {
   "n": "uherská klobása",
   "a": 200,
   "u": "g"
  },
  {
   "n": "cibule (asi 2 velké)",
   "a": 300,
   "u": "g"
  },
  {
   "n": "sádlo nebo olej (jen když je potřeba)",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "stroužky česneku",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "mletá sladká paprika",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "bezlepková mouka nebo bramborový škrob",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "rajčatový protlak",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "voda nebo vývar (bezlepkový)",
   "a": 600,
   "u": "ml"
  },
  {
   "n": "plnotučná hořčice (bezlepková)",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "majoránka",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "mletý kmín",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "pepř, kapka octa, sůl",
   "a": 0,
   "u": "podle chuti"
  }
 ],
 "steps": [
  {
   "t": "Krájení",
   "d": "Obě klobásy nakrájej na tenká kolečka (3 mm), cibuli nadrobno, česnek utři.",
   "i": [
    0,
    1,
    2,
    4
   ]
  },
  {
   "t": "Vyškvařit klobásy",
   "d": "Do suchého hrnce dej kolečka klobás a na středním stupni nech pustit tuk. Vyndej je děrovanou lžící na talíř, tuk nech v hrnci.",
   "s": 240,
   "key": true,
   "i": [
    0,
    1
   ]
  },
  {
   "t": "Cibule",
   "d": "Ve vypečeném tuku restuj cibuli dozlatova. Když je dno suché, přidej sádlo.",
   "s": 360,
   "i": [
    2,
    3
   ]
  },
  {
   "t": "Paprika mimo plotnu",
   "d": "Stáhni hrnec z plotny, vsyp papriku, mouku a kmín a rychle promíchej.",
   "i": [
    5,
    6,
    11
   ]
  },
  {
   "t": "Zalít a povařit",
   "d": "Vrať na plotnu, vmíchej protlak, za stálého míchání zalij vodou a mírně vař odkryté, až omáčka zhoustne.",
   "s": 1080,
   "i": [
    7,
    8
   ]
  },
  {
   "t": "Vrátit klobásy",
   "d": "Vrať kolečka klobás z talíře zpět do hrnce a jen prohřej.",
   "s": 300,
   "i": [
    0,
    1
   ]
  },
  {
   "t": "Dochutit",
   "d": "Vmíchej hořčici, majoránku a česnek, opepři a přidej kapku octa. Teprve teď ochutnej a případně osol.",
   "i": [
    9,
    10,
    4,
    12
   ]
  }
 ],
 "tips": [
  "Uherská je pálivější — mletou papriku jen sladkou.",
  "Dětem naber dřív, než dochutíš pepřem a octem.",
  "400 g klobás = 4 porce s chlebem, s přílohou i 5.",
  "Třetí den s přidanými párky pořád hit."
 ],
 "notes": [
  {
   "who": "Lukáš",
   "date": "2026-09",
   "text": "Vydrželo na tři dny, třetí den s párky — dětem chutnalo."
  }
 ],
 "version": 3,
 "updated": "2026-10-23",
 "source": "chat 8. 9. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Hladká mouka nahrazena bezlepkovou / škrobem."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "kure-na-paprice",
 "title": "Kuře na paprice v papiňáku",
 "subtitle": "Klasika hotová za necelou půlhodinu.",
 "category": "Hlavní jídlo",
 "time": 35,
 "servings": 2,
 "equipment": [
  "papinak"
 ],
 "tags": [
  "kure",
  "papinak",
  "rychle"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_Paprikas.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Chicken_Paprikas.jpg"
 },
 "key": "Papriku sypej do hrnce staženého z plotny a hned zalij. Spálená paprika je hořká a nejde zachránit.",
 "ingredients": [
  {
   "n": "kuřecí stehna s kostí",
   "a": 700,
   "u": "g"
  },
  {
   "n": "velká cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "sádlo nebo olej",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "mletá sladká paprika",
   "a": 1.5,
   "u": "tbsp"
  },
  {
   "n": "voda nebo vývar (bezlepkový)",
   "a": 200,
   "u": "ml"
  },
  {
   "n": "sůl",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "smetana ke šlehání 31 %",
   "a": 250,
   "u": "ml"
  },
  {
   "n": "bezlepková mouka nebo bramborový škrob",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "citronová šťáva (volitelně)",
   "a": 1,
   "u": "tsp"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Stehna osuš papírovou utěrkou a osol polovinou soli. Cibuli nakrájej najemno.",
   "i": [
    0,
    [
     5,
     0.5
    ],
    1
   ]
  },
  {
   "t": "Opéct maso",
   "d": "V otevřeném papiňáku rozehřej sádlo a stehna opeč z obou stran dozlatova. Vyndej je na talíř.",
   "s": 420,
   "i": [
    2,
    0
   ]
  },
  {
   "t": "Cibule",
   "d": "Ve výpeku smaž cibuli do sklovita až zlatova.",
   "s": 360,
   "i": [
    1
   ]
  },
  {
   "t": "Paprika mimo plotnu",
   "d": "Papiňák ODSTAV z plotny, vsyp papriku, promíchej a hned zalij vodou. Vrať na plotnu.",
   "key": true,
   "i": [
    3,
    4
   ]
  },
  {
   "t": "Vrátit stehna a natlakovat",
   "d": "Vrať stehna z talíře do papiňáku i se šťávou, která z nich vytekla. Zavři, natlakuj a od zasyčení vař na mírném stupni (po natlakování stáhni plotnu na ⅓). Vykostěná stehna 8 min, prsa 5 min.",
   "s": 720,
   "i": [
    0
   ]
  },
  {
   "t": "Odpustit tlak",
   "d": "Odstav z plotny a nech tlak klesnout sám (nebo po 5 minutách odpusť ventilem). Otevři a stehna přendej na talíř.",
   "s": 300
  },
  {
   "t": "Obrat maso z kostí",
   "d": "Až stehna trochu zchladnou, obereš maso vidličkou z kostí a kůže a natrháš na větší kusy. Kosti a kůži vyhoď. (Můžeš je nechat i vcelku.)"
  },
  {
   "t": "Zahustit omáčku",
   "d": "Mezitím ve smetaně rozšlehej mouku dohladka (vidličkou v hrnku), vlij do omáčky za stálého míchání a povař, až zhoustne.",
   "s": 240,
   "i": [
    6,
    7
   ]
  },
  {
   "t": "Vrátit maso",
   "d": "Vrať maso do omáčky, zamíchej a prohřej na mírném stupni. Už nevař prudce.",
   "s": 180,
   "i": [
    0
   ]
  },
  {
   "t": "Dochutit",
   "d": "Dosol zbytkem soli, případně přidej citronovou šťávu. Podávej s rýží, těstovinami nebo bezlepkovým knedlíkem.",
   "i": [
    [
     5,
     0.5
    ],
    8
   ]
  }
 ],
 "tips": [
  "Po natlakování stáhni plotnu hned na ⅓ výkonu.",
  "Příloha: rýže, bezlepkové těstoviny nebo bezlepkový knedlík.",
  "Nádobí hned umyj, smetana s paprikou zaschne do krusty."
 ],
 "notes": [],
 "version": 3,
 "updated": "2026-10-23",
 "source": "chat 23. 8. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Mouka a knedlík upraveny na bezlepkové."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "kure-plech-brambory",
 "title": "Kuře na plechu s bramborami a paprikami",
 "subtitle": "Plech rozdělený na dětskou a dospěláckou půlku. Jen nakrájet a čekat.",
 "category": "Hlavní jídlo",
 "time": 80,
 "servings": 4,
 "equipment": [
  "trouba",
  "plech"
 ],
 "tags": [
  "kure",
  "trouba",
  "jedno-nadobi"
 ],
 "kidsLiked": true,
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Roasted_chicken_and_potatoes.JPG?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Roasted_chicken_and_potatoes.JPG"
 },
 "key": "Kuře polož nad kořeněnou půlku. Dětské brambory musí ležet mimo kapající šťávu — přesně to rozhodne, jestli jim budou chutnat.",
 "ingredients": [
  {
   "n": "kuřecí čtvrtky nebo stehna",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "brambory (typ B)",
   "a": 1000,
   "u": "g"
  },
  {
   "n": "paprika",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "olej",
   "a": 4,
   "u": "tbsp"
  },
  {
   "n": "máslo (na dětské brambory)",
   "a": 20,
   "u": "g"
  },
  {
   "n": "stroužky česneku",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "mletá sladká paprika",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "sůl",
   "a": 0,
   "u": "podle chuti"
  }
 ],
 "steps": [
  {
   "t": "Trouba",
   "d": "200 °C (horkovzduch 180 °C), plech s pečicím papírem.",
   "s": 600
  },
  {
   "t": "Brambory",
   "d": "Brambory oloupej a nakrájej na stejné kusy cca 3 cm.",
   "i": [
    1
   ]
  },
  {
   "t": "Rozdělit plech",
   "d": "Brambory promíchej s olejem a solí a rozlož jednovrstvě. Cibuli nakrájej na měsíčky, česnek prolisuj. Na jednu půlku plechu přisyp mletou papriku, česnek a cibuli, druhou nech jen se solí.",
   "i": [
    4,
    8,
    7,
    6,
    3
   ]
  },
  {
   "t": "Kuře",
   "d": "Kuře osol a polož kůží nahoru nad kořeněnou půlku. Dětské brambory musí zůstat mimo kapající šťávu.",
   "key": true,
   "i": [
    0
   ]
  },
  {
   "t": "První pečení",
   "d": "Plech doprostřed trouby, nic nemíchej.",
   "s": 2100
  },
  {
   "t": "Papriky",
   "d": "Papriky nakrájej na širší proužky a rozházej kolem kuřete. Dětskou stranu opatrně promíchej.",
   "i": [
    2
   ]
  },
  {
   "t": "Dopéct",
   "d": "Peč, až kůže zezlátne a šťáva u kosti je čirá.",
   "s": 1500
  },
  {
   "t": "Odpočinek",
   "d": "Nech kuře 5 minut stát, dětské brambory pokapej rozpuštěným máslem.",
   "s": 300,
   "i": [
    5
   ]
  }
 ],
 "tips": [
  "Mletá paprika a bylinky jen na dospěláckou půlku.",
  "Kůži osuš utěrkou, líp zezlátne.",
  "Zbytky v troubě na 180 °C 12 minut, mikrovlnka udělá z brambor gumu.",
  "Nevyjde to? Dětské brambory uvař zvlášť a jen na konci dej na plech."
 ],
 "notes": [
  {
   "who": "Lukáš",
   "date": "2026-08",
   "text": "Kuře dětem chutnalo, brambory byly moc kořeněné — proto dělený plech."
  }
 ],
 "version": 3,
 "updated": "2026-10-23",
 "source": "chat 28. 8. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Opraveno přepočítávání množství (původní widget počítal suroviny pro 1 porci)."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "smetanove-testoviny",
 "title": "Smetanové těstoviny s kuřetem",
 "subtitle": "Rychlá krémová klasika za 30 minut.",
 "category": "Hlavní jídlo",
 "time": 30,
 "servings": 2,
 "equipment": [
  "panev24",
  "hrnec"
 ],
 "tags": [
  "kure",
  "testoviny",
  "rychle"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pasta_with_a_Chicken_Lemon_Cream_Sauce_(764644143).jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Pasta_with_a_Chicken_Lemon_Cream_Sauce_(764644143).jpg"
 },
 "key": "Kuře osmahni pořádně dozlatova a omáčku dělej ve stejné pánvi — připečené kousky dají chuť.",
 "ingredients": [
  {
   "n": "bezlepkové těstoviny (penne, vřetena)",
   "a": 200,
   "u": "g"
  },
  {
   "n": "kuřecí prsa",
   "a": 250,
   "u": "g"
  },
  {
   "n": "smetana ke šlehání 31 %",
   "a": 200,
   "u": "ml"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "olej",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "parmezán nebo tvrdý sýr",
   "a": 40,
   "u": "g"
  }
 ],
 "steps": [
  {
   "t": "Těstoviny",
   "d": "Vař v osolené vodě podle obalu. Před slitím odlož hrnek vody, pak sceď.",
   "s": 600,
   "i": [
    0
   ]
  },
  {
   "t": "Krájení",
   "d": "Kuře nakrájej na nudličky, cibuli nadrobno, česnek najemno.",
   "i": [
    1,
    3,
    4
   ]
  },
  {
   "t": "Kuře",
   "d": "Na oleji osmahni kuře dozlatova, osol a opepři. Vyndej na talíř.",
   "s": 360,
   "key": true,
   "i": [
    5,
    1,
    6,
    7
   ]
  },
  {
   "t": "Cibule a česnek",
   "d": "Ve stejné pánvi osmahni cibuli doměkka, pak chvilku česnek.",
   "s": 240,
   "i": [
    3,
    4
   ]
  },
  {
   "t": "Smetana a kuře",
   "d": "Vrať kuře z talíře do pánve, přilij smetanu a nech probublat. Hustou omáčku uvolni vodou z těstovin.",
   "s": 300,
   "i": [
    1,
    2
   ]
  },
  {
   "t": "Spojit",
   "d": "Vmíchej těstoviny a strouhaný sýr, dochuť solí a pepřem.",
   "i": [
    0,
    8
   ]
  }
 ],
 "tips": [
  "Cibuli pro děti nastrouhej nebo vynech.",
  "Hrášek nebo špenát na poslední minuty.",
  "Bez smetany: mléko s lžící másla."
 ],
 "notes": [],
 "version": 3,
 "updated": "2026-10-23",
 "source": "chat 9. 8. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Těstoviny upřesněny na bezlepkové."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "paprikova-pomazanka",
 "title": "Papriková pomazánka",
 "subtitle": "Jemná, bez vaření, za 10 minut plus odležení.",
 "category": "Svačina",
 "time": 40,
 "servings": 4,
 "equipment": [],
 "tags": [
  "rychle",
  "svacina"
 ],
 "key": "Papriku nakrájej na drobné kostičky a osuš na papírové utěrce. Jinak pomazánka pustí vodu.",
 "ingredients": [
  {
   "n": "pomazánkové máslo",
   "a": 250,
   "u": "g"
  },
  {
   "n": "červená paprika (cca 150 g)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "malá cibule (u dětí vynech)",
   "a": 0.5,
   "u": "ks"
  },
  {
   "n": "mletá sladká paprika",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "zakysaná smetana",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 0,
   "u": "špetka"
  },
  {
   "n": "nasekaná pažitka (nepovinné)",
   "a": 1,
   "u": "tbsp"
  }
 ],
 "steps": [
  {
   "t": "Paprika",
   "d": "Papriku nakrájej na kostičky 2–3 mm a osuš na papírové utěrce.",
   "key": true,
   "i": [
    1
   ]
  },
  {
   "t": "Cibule",
   "d": "Cibuli nakrájej najemno, přelij v cedníku horkou vodou a nech okapat.",
   "i": [
    2
   ]
  },
  {
   "t": "Mletá paprika",
   "d": "V malé misce rozmíchej mletou papriku se zakysanou smetanou dohladka.",
   "i": [
    3,
    4
   ]
  },
  {
   "t": "Základ",
   "d": "Pomazánkové máslo rozmíchej vidličkou, vmíchej paprikovou smetanu.",
   "i": [
    0
   ]
  },
  {
   "t": "Zbytek",
   "d": "Přidej papriku, cibuli, sůl, pepř a pažitku, zlehka promíchej a ochutnej.",
   "i": [
    1,
    2,
    5,
    6,
    7
   ]
  },
  {
   "t": "Odležet",
   "d": "Dej do lednice, chuť se propojí.",
   "s": 1800
  }
 ],
 "tips": [
  "Večer předem je druhý den ještě lepší, vydrží 2–3 dny.",
  "Pustí vodu? Slij a promíchej.",
  "Lučina nebo žervé místo pomazánkového másla = hustší.",
  "Na bezlepkový chléb nebo rýžové chlebíčky."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 6. 9. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "pho-bo",
 "title": "Rychlé pho bo",
 "subtitle": "Na kupovaném vývaru za 50 minut, z toho 35 se jen louhuje.",
 "category": "Polévka",
 "time": 50,
 "servings": 4,
 "equipment": [
  "hrnec",
  "panev24"
 ],
 "tags": [
  "polevka",
  "experiment"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ph%E1%BB%9F_b%C3%B2_(39425047901).jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Ph%E1%BB%9F_b%C3%B2_(39425047901).jpg"
 },
 "key": "Cibuli a zázvor opal na suché pánvi opravdu dočerna. To je rozdíl mezi pho a kořeněným bujónem.",
 "ingredients": [
  {
   "n": "hovězí vývar (krabicový, bezlepkový)",
   "a": 2000,
   "u": "ml"
  },
  {
   "n": "velká cibule (neloupaná)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "zázvor",
   "a": 60,
   "u": "g"
  },
  {
   "n": "badyán (hvězdičky)",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "skořice (tyčinka)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "hřebíček",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "rybí omáčka (zkontroluj lepek)",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "cukr",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "hovězí roštěná nebo zadní",
   "a": 400,
   "u": "g"
  },
  {
   "n": "široké rýžové nudle",
   "a": 250,
   "u": "g"
  },
  {
   "n": "jarní cibulka",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "koriandr",
   "a": 1,
   "u": "hrst"
  },
  {
   "n": "limetka",
   "a": 1,
   "u": "ks"
  }
 ],
 "steps": [
  {
   "t": "Maso do mrazáku",
   "d": "Maso dej na 20 minut do mrazáku, ztuhlé se krájí na tenké plátky mnohem líp.",
   "s": 1200,
   "i": [
    8
   ]
  },
  {
   "t": "Opálit",
   "d": "Cibuli přepul, zázvor podélně rozřízni (nemusíš loupat). Řezem dolů na suchou rozpálenou pánev a nech začernat. Poslední 2 minuty přihoď badyán, skořici a hřebíček.",
   "s": 480,
   "key": true,
   "i": [
    1,
    2,
    3,
    4,
    5
   ]
  },
  {
   "t": "Louhovat",
   "d": "Vývar přiveď k varu, vhoď všechno z pánve a nech táhnout pod pokličkou na mírném stupni.",
   "s": 2100,
   "i": [
    0
   ]
  },
  {
   "t": "Nakrájet maso",
   "d": "Mezitím ztuhlé maso nakrájej na co nejtenčí plátky přes vlákno.",
   "i": [
    8
   ]
  },
  {
   "t": "Nudle a bylinky",
   "d": "Nudle uvař podle obalu, sceď a propláchni studenou vodou. Jarní cibulku nakrájej, koriandr natrhej, limetku na klínky.",
   "s": 300,
   "i": [
    9,
    10,
    11,
    12
   ]
  },
  {
   "t": "Dochutit vývar",
   "d": "Vývar přeceď, koření a cibuli vyhoď. Vmíchej rybí omáčku a cukr. Má být výraznější, nudle to ztlumí.",
   "s": 180,
   "i": [
    6,
    7
   ]
  },
  {
   "t": "Servírovat",
   "d": "Do misek nudle, na ně syrové plátky masa a zalij vroucím vývarem, aby se maso uvařilo. Navrch cibulka, koriandr, limetka.",
   "i": [
    9,
    8,
    10,
    11,
    12
   ]
  }
 ],
 "tips": [
  "Dětská verze: vývar, nudle, maso, nic navrch.",
  "Vývar zdvojnásob — druhý den za 15 minut.",
  "Pánev po opalování jen vytři utěrkou."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 13. 9. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "cervene-kari",
 "title": "Červené kari s kuřetem a cuketou",
 "subtitle": "Krémové, z červené kari pasty, za 25 minut.",
 "category": "Hlavní jídlo",
 "time": 25,
 "servings": 2,
 "equipment": [
  "wok",
  "ryzovar"
 ],
 "tags": [
  "kure",
  "ryze",
  "rychle"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Red_thai_curry.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Red_thai_curry.jpg"
 },
 "key": "Kari pastu nech minutu rozvonět na oleji, než přidáš maso. Tady vzniká chuť.",
 "ingredients": [
  {
   "n": "kuřecí prsa",
   "a": 400,
   "u": "g"
  },
  {
   "n": "cuketa",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "kokosové mléko",
   "a": 400,
   "u": "ml"
  },
  {
   "n": "červená kari pasta (podle pálivosti)",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "olej",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "bezlepková sójovka (tamari)",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "rýže",
   "a": 150,
   "u": "g"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Kuře nakrájej na nudličky nebo kostky, cuketu na půlměsíčky, cibuli nadrobno, česnek prolisuj. Pusť rýži v rýžovaru.",
   "i": [
    0,
    1,
    4,
    5,
    9
   ]
  },
  {
   "t": "Základ",
   "d": "Ve woku na oleji orestuj cibuli a česnek do sklovita.",
   "s": 180,
   "i": [
    6,
    4,
    5
   ]
  },
  {
   "t": "Kari pasta",
   "d": "Přidej pastu a minutu restuj, až zavoní.",
   "s": 60,
   "key": true,
   "i": [
    3
   ]
  },
  {
   "t": "Kuře",
   "d": "Přidej kuře a restuj, až zvenku zbělá.",
   "s": 240,
   "i": [
    0
   ]
  },
  {
   "t": "Kokos",
   "d": "Vlij kokosové mléko a sójovku, přiveď k mírnému varu.",
   "s": 120,
   "i": [
    2,
    7
   ]
  },
  {
   "t": "Cuketa",
   "d": "Přidej cuketu, osol a probublávej, až změkne. Podávej s rýží.",
   "s": 540,
   "i": [
    1,
    8
   ]
  }
 ],
 "tips": [
  "Pasty dej nejdřív 1 tbsp, některé jsou dost pálivé. Pro děti spíš žluté kari.",
  "Na závěr pár kapek limetky nebo citronu.",
  "Hutné? Zřeď vodou nebo vývarem."
 ],
 "notes": [
  {
   "who": "Lukáš",
   "date": "2026-10-28",
   "text": "Uvařeno, povedlo se."
  }
 ],
 "version": 3,
 "updated": "2026-10-23",
 "source": "chat 6. 8. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Sójovka upřesněna na bezlepkovou."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ],
 "cookedSeed": 1,
 "cookedSeedLast": "2026-10-28"
},
{
 "id": "hovezi-na-cibuli",
 "title": "Restované hovězí na cibuli a česneku",
 "subtitle": "Jednoduché slané hovězí s rýží, bez cukru. Na dvě večeře.",
 "category": "Hlavní jídlo",
 "time": 30,
 "servings": 4,
 "equipment": [
  "wok",
  "ryzovar"
 ],
 "tags": [
  "rychle",
  "ryze",
  "dvakrat"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian_Beef_with_rice_and_noodles.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Mongolian_Beef_with_rice_and_noodles.jpg"
 },
 "key": "Maso opékej po dávkách na maximálním stupni jen 1–2 minuty. Přeplněná pánev ho dusí a ztvrdne.",
 "ingredients": [
  {
   "n": "hovězí (květová špička / nízký roštěnec), tenké plátky přes vlákno",
   "a": 700,
   "u": "g"
  },
  {
   "n": "velká cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "bezlepková sójovka",
   "a": 4,
   "u": "tbsp"
  },
  {
   "n": "bramborový škrob (na obalení)",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "olej",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "máslo",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "voda",
   "a": 60,
   "u": "ml"
  },
  {
   "n": "rýže",
   "a": 300,
   "u": "g"
  }
 ],
 "steps": [
  {
   "t": "Rýže",
   "d": "Rýži propláchni a pusť v rýžovaru.",
   "s": 720,
   "i": [
    9
   ]
  },
  {
   "t": "Krájení",
   "d": "Maso nakrájej na tenké plátky přes vlákno (pomůže 20 minut v mrazáku). Cibuli na tenké proužky, česnek nasekej.",
   "i": [
    0,
    1,
    2
   ]
  },
  {
   "t": "Obalit maso",
   "d": "Maso osuš utěrkou a lehce obal ve škrobu. Nesol.",
   "i": [
    0,
    4
   ]
  },
  {
   "t": "Opéct",
   "d": "Olej rozpal na maximum, maso opékej po dávkách do zhnědnutí. Vyndej na talíř.",
   "s": 120,
   "key": true,
   "i": [
    5,
    0
   ]
  },
  {
   "t": "Cibule",
   "d": "Ve stejném woku osmahni cibuli do sklovita, pak půl minuty česnek.",
   "s": 180,
   "i": [
    1,
    2
   ]
  },
  {
   "t": "Vrátit maso a dokončit",
   "d": "Vrať maso z talíře, zalij sójovkou a vodou a minutu prohřej. Opepři a nakonec vmíchej máslo. Podávej s rýží.",
   "s": 60,
   "i": [
    0,
    3,
    8,
    7,
    6
   ]
  }
 ],
 "tips": [
  "Sójovka je slaná — sol až nakonec.",
  "Na druhou večeři maso zvlášť od rýže, ohřát na pánvi s kapkou vody."
 ],
 "notes": [],
 "version": 3,
 "updated": "2026-10-23",
 "source": "chat 10. 8. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Mouka nahrazena škrobem, sójovka bezlepková."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "ryzove-nudle-syr",
 "title": "Rýžové nudle se sýrovou omáčkou",
 "subtitle": "Z taveného sýra a eidamu za pár minut. Pro Aničku.",
 "category": "Hlavní jídlo",
 "time": 15,
 "servings": 2,
 "equipment": [
  "panev24"
 ],
 "tags": [
  "rychle",
  "testoviny",
  "jedno-nadobi"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Cavatelli_in_cheese_sauce.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Cavatelli_in_cheese_sauce.jpg"
 },
 "key": "Tavený sýr rozpouštěj pomalu na nízkém stupni. Když je moc horko, sráží se a odděluje se tuk.",
 "ingredients": [
  {
   "n": "rýžové nudle",
   "a": 160,
   "u": "g"
  },
  {
   "n": "tavený sýr (Smetanito)",
   "a": 100,
   "u": "g"
  },
  {
   "n": "eidam nebo gouda, nastrouhaný",
   "a": 50,
   "u": "g"
  },
  {
   "n": "mléko (nebo voda z nudlí)",
   "a": 100,
   "u": "ml"
  },
  {
   "n": "Rama nebo máslo",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 0.25,
   "u": "tsp"
  },
  {
   "n": "mletý pepř (pro Aničku vynech)",
   "a": 0.25,
   "u": "tsp"
  },
  {
   "n": "žloutek (volitelně)",
   "a": 1,
   "u": "ks"
  }
 ],
 "steps": [
  {
   "t": "Nudle",
   "d": "Nudle spař nebo krátce povař podle sáčku, sceď a odlož trochu vody. Eidam nastrouhej.",
   "s": 300,
   "i": [
    0,
    2
   ]
  },
  {
   "t": "Základ",
   "d": "Na pánvi rozpusť Ramu, přilij mléko a prohřej (nevař).",
   "s": 60,
   "i": [
    4,
    3
   ]
  },
  {
   "t": "Sýry",
   "d": "Na nízkém stupni vmíchej tavený sýr dohladka, pak eidam.",
   "s": 120,
   "key": true,
   "i": [
    1,
    2
   ]
  },
  {
   "t": "Dochutit",
   "d": "Osol a opepři. Hustou omáčku rozvolni vodou z nudlí.",
   "i": [
    5,
    6
   ]
  },
  {
   "t": "Spojit",
   "d": "Vmíchej nudle. Volitelně stáhni z plotny a vmíchej žloutek.",
   "i": [
    0,
    7
   ]
  }
 ],
 "tips": [
  "Bez žloutku je to jistota, že se nic nesrazí.",
  "Šunka na kostičky = víc bílkovin.",
  "Část taveného sýra jde nahradit Lučinou."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 9. 8. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "miso-ramen",
 "title": "Krémový miso ramen s kuřetem",
 "subtitle": "Kuřecí vývar s misem a sójovým mlékem, opečená stehna a vejce.",
 "category": "Polévka",
 "time": 45,
 "servings": 4,
 "equipment": [
  "hrnec"
 ],
 "tags": [
  "polevka",
  "kure",
  "experiment"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Miso_Ramen.JPG?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Miso_Ramen.JPG"
 },
 "key": "Po přidání misa a mléka už vývar nesmí vařit. Mléko by se srazilo a miso ztratí chuť.",
 "ingredients": [
  {
   "n": "kuřecí stehna bez kosti",
   "a": 600,
   "u": "g"
  },
  {
   "n": "granulovaný česnek",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "černý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "sladká paprika",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "bezlepková sójovka (marináda)",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "olej",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "šalotky (nebo 1 malá cibule)",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "jarní cibulky",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "nastrouhaný zázvor",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "stroužky česneku",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "kuřecí vývar (bezlepkový)",
   "a": 1200,
   "u": "ml"
  },
  {
   "n": "světlá miso pasta (bez ječmene)",
   "a": 3,
   "u": "tbsp"
  },
  {
   "n": "bezlepková sójovka (vývar)",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "neslazené sójové mléko",
   "a": 400,
   "u": "ml"
  },
  {
   "n": "bezlepkové nudle (rýžové)",
   "a": 400,
   "u": "g"
  },
  {
   "n": "vejce",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "sójové klíčky (nepovinné)",
   "a": 150,
   "u": "g"
  },
  {
   "n": "chilli olej (jen dospělí)",
   "a": 1,
   "u": "tsp"
  }
 ],
 "steps": [
  {
   "t": "Marináda a krájení",
   "d": "Stehna obal v česneku, pepři, paprice a sójovce. Mezitím nakrájej šalotku, jarní cibulku (bílé a zelené části zvlášť) a česnek, nastrouhej zázvor.",
   "s": 600,
   "i": [
    0,
    1,
    2,
    3,
    4,
    6,
    7,
    9,
    8
   ]
  },
  {
   "t": "Vejce",
   "d": "V největším hrnci přiveď vodu k varu, opatrně vlož vejce. Pak rovnou do studené vody. Vodu nevylévej, přijdou do ní nudle.",
   "s": 390,
   "i": [
    15
   ]
  },
  {
   "t": "Kuře",
   "d": "V druhém hrnci rozpal olej a opékej stehna na středně vysokém stupni, v polovině otoč. Hotové přendej na prkénko a nech odpočinout.",
   "s": 600,
   "i": [
    5,
    0
   ]
  },
  {
   "t": "Základ vývaru",
   "d": "Stáhni na střední stupeň. Ve stejném hrnci (bez mytí) osmahni šalotku, bílé části cibulky, zázvor a česnek.",
   "s": 180,
   "i": [
    6,
    7,
    8,
    9
   ]
  },
  {
   "t": "Vývar",
   "d": "Zalij vývarem, seškrábni připečené zbytky ze dna a nech mírně probublávat.",
   "s": 600,
   "i": [
    10
   ]
  },
  {
   "t": "Nudle",
   "d": "Mezitím uvař nudle ve vodě po vejcích a sceď. Klíčky můžeš hodit k nudlím na poslední minutu.",
   "s": 240,
   "i": [
    14,
    16
   ]
  },
  {
   "t": "Nakrájet kuře a vejce",
   "d": "Odpočaté kuře nakrájej na plátky. Vejce oloupej a rozpul.",
   "i": [
    0,
    15
   ]
  },
  {
   "t": "Miso a mléko",
   "d": "Stupeň na minimum. Miso rozmíchej v naběračce vývaru, vlij zpět a přidej sójovku a mléko. Jen prohřej, nevař.",
   "s": 180,
   "key": true,
   "i": [
    11,
    12,
    13
   ]
  },
  {
   "t": "Servírovat",
   "d": "Do misek nudle, zalij vývarem, navrch plátky kuřete, půlky vajec, klíčky a zelené části cibulky. Dospělým chilli olej.",
   "i": [
    14,
    0,
    15,
    16,
    7,
    17
   ]
  }
 ],
 "tips": [
  "Miso kontroluj na složení — některé obsahují ječmen (lepek).",
  "Vývar skladuj zvlášť od nudlí.",
  "Vajíčka přes noc ve směsi sójovky a vody 1:1 = hnědá jako v ramen baru."
 ],
 "notes": [
  {
   "who": "Lukáš, Tomáš, Anička",
   "date": "2026-10-23",
   "text": "Uvařeno, povedlo se a chutnalo všem třem."
  }
 ],
 "version": 3,
 "updated": "2026-10-23",
 "source": "chat 17. 9. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-21",
   "text": "Sójovka, nudle a miso upřesněny na bezlepkové."
  },
  {
   "v": 3,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ],
 "kidsLiked": true,
 "cookedSeed": 1,
 "cookedSeedLast": "2026-10-23"
},
{
 "id": "kure-mrkev-kase",
 "title": "Kuře s mrkví a bramborovou kaší",
 "subtitle": "Šetrné jídlo v jednom hrnci, bez másla a mléka.",
 "category": "Hlavní jídlo",
 "time": 35,
 "servings": 2,
 "equipment": [
  "hrnec"
 ],
 "tags": [
  "kure",
  "jedno-nadobi",
  "setrne"
 ],
 "photo": {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Grilled_chicken_with_mashed_potato_and_spinach.jpg?width=900",
  "page": "https://commons.wikimedia.org/wiki/File:Grilled_chicken_with_mashed_potato_and_spinach.jpg"
 },
 "key": "Kaši řeď vodou z vaření, ne mlékem ani máslem.",
 "ingredients": [
  {
   "n": "kuřecí prsa",
   "a": 250,
   "u": "g"
  },
  {
   "n": "brambory (typ B)",
   "a": 500,
   "u": "g"
  },
  {
   "n": "mrkev (asi 2 ks)",
   "a": 200,
   "u": "g"
  },
  {
   "n": "sůl",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "voda",
   "a": 1000,
   "u": "ml"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Brambory a mrkev oloupej a nakrájej na kousky velikosti ořechu. Kuře nakrájej na kostky 2 cm.",
   "i": [
    1,
    2,
    0
   ]
  },
  {
   "t": "Zelenina",
   "d": "Brambory a mrkev dej do hrnce, zalij studenou vodou, osol a přiveď k varu. Pak vař mírně pod pokličkou.",
   "s": 300,
   "i": [
    1,
    2,
    4,
    3
   ]
  },
  {
   "t": "Kuře",
   "d": "Přidej kuře do stejného hrnce a vař, až jsou brambory měkké a kuře propečené.",
   "s": 900,
   "i": [
    0
   ]
  },
  {
   "t": "Kaše",
   "d": "Kuře vylov na talíř. Odlij hrnek vody z vaření, zbytek slij. Brambory s mrkví rozmačkej a řeď vodou z vaření do hladké kaše.",
   "key": true
  },
  {
   "t": "Podávání",
   "d": "Kaši dej na talíř, navrch kuře z talíře a zakápni lžící vody z vaření.",
   "i": [
    0
   ]
  }
 ],
 "tips": [
  "Bez bujónu — bývá ostrý a často s lepkem.",
  "Když je žaludek v pořádku, přidej máslo a koření.",
  "Ohřev s lžící vody na mírném stupni."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-10-23",
 "source": "chat 21. 9. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-10-23",
   "text": "Kroky doplněny o množství surovin a chybějící mezikroky (vrácení masa, krájení apod.)."
  }
 ]
},
{
 "id": "znojemska",
 "title": "Znojemská pečeně s volským okem",
 "subtitle": "Hovězí vcelku z papiňáku, krájené na plátky, hnědá omáčka s okurkami. Na dva dny.",
 "category": "Hlavní jídlo",
 "time": 105,
 "servings": 6,
 "equipment": [
  "papinak",
  "ryzovar",
  "panev24"
 ],
 "tags": [
  "papinak",
  "dvakrat",
  "ryze"
 ],
 "key": "Hnědou barvu omáčky dělá jen opečení. Maso opékej, dokud nemá tmavou kůrku, a cibuli, dokud není tmavě hnědá. Když spěcháš, omáčka bude šedá.",
 "ingredients": [
  {
   "n": "hovězí kýta nebo plec v celku",
   "a": 1200,
   "u": "g"
  },
  {
   "n": "cibule (cca 3 velké)",
   "a": 400,
   "u": "g"
  },
  {
   "n": "sádlo nebo olej",
   "a": 3,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 2,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "bobkový list",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "nové koření (kuličky)",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "celý pepř (kuličky)",
   "a": 6,
   "u": "ks"
  },
  {
   "n": "voda",
   "a": 500,
   "u": "ml"
  },
  {
   "n": "bramborový škrob",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "sterilované okurky",
   "a": 250,
   "u": "g"
  },
  {
   "n": "nálev z okurek",
   "a": 100,
   "u": "ml"
  },
  {
   "n": "vejce (na volská oka)",
   "a": 6,
   "u": "ks"
  },
  {
   "n": "olej na vejce",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "rýže",
   "a": 450,
   "u": "g"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Maso osuš papírovou utěrkou, ze všech stran osol a opepři. Cibuli nakrájej nadrobno, okurky na tenké nudličky. Nálev z okurek odlij do hrnku.",
   "i": [
    0,
    3,
    4,
    1,
    10,
    11
   ]
  },
  {
   "t": "Opéct maso",
   "d": "V otevřeném papiňáku rozpal sádlo a maso opeč ze všech stran do tmavě hnědé kůrky. Neotáčej ho, dokud se samo nepustí ode dna.",
   "s": 600,
   "key": true,
   "i": [
    2,
    0
   ]
  },
  {
   "t": "Cibule",
   "d": "Maso vyndej na talíř. Stáhni na střední stupeň a ve výpeku opeč cibuli do tmavě hnědé barvy. Když se začne chytat, přidej lžíci vody a seškrábni dno.",
   "s": 720,
   "key": true,
   "i": [
    1
   ]
  },
  {
   "t": "Zalít a zavřít",
   "d": "Vrať maso i se šťávou z talíře, přidej bobkový list, nové koření a celý pepř, zalij vodou. Zavři papiňák a na plném výkonu natlakuj.",
   "i": [
    0,
    5,
    6,
    7,
    8
   ]
  },
  {
   "t": "Pod tlakem",
   "d": "Jakmile začne syčet ventil, stáhni plotnu na ⅓ výkonu a vař pod tlakem.",
   "s": 3600
  },
  {
   "t": "Rýže",
   "d": "Zatímco je maso pod tlakem, propláchni rýži a pusť ji v rýžovaru. Řiď se pípnutím.",
   "i": [
    14
   ]
  },
  {
   "t": "Odpuštění",
   "d": "Vypni plotnu a nech papiňák samovolně odpustit.",
   "s": 600
  },
  {
   "t": "Kontrola masa",
   "d": "Otevři a zapíchni do masa vidličku. Má jít lehce dovnitř i ven. Když klade odpor, zavři a dej dalších 10 minut pod tlakem."
  },
  {
   "t": "Odpočinek masa",
   "d": "Maso vyndej na prkénko a přikryj alobalem nebo miskou, ať odpočine. Z omáčky vylov bobkový list a kuličky koření.",
   "s": 600
  },
  {
   "t": "Zahuštění",
   "d": "Škrob rozmíchej ve 4 tbsp studené vody, vlij za stálého míchání do omáčky a provař bez víka.",
   "s": 180,
   "i": [
    9
   ]
  },
  {
   "t": "Okurky",
   "d": "Přidej okurky a polovinu nálevu, povař. Ochutnej a podle potřeby přilij zbytek nálevu a dosol.",
   "s": 300,
   "i": [
    10,
    [
     11,
     0.5
    ]
   ]
  },
  {
   "t": "Volská oka",
   "d": "Na pánvi rozehřej olej, rozklep vejce (3–4 najednou) a smaž na mírném stupni, až bílek ztuhne a žloutek zůstane měkký. Mírně osol. Smaž jen tolik vajec, kolik se sní hned.",
   "s": 210,
   "i": [
    13,
    12
   ]
  },
  {
   "t": "Krájení a podávání",
   "d": "Maso nakrájej na plátky silné asi 1 cm, vždy napříč vlákny. Na talíř rýži, plátky masa, přelij omáčkou s okurkami a navrch volské oko.",
   "i": [
    0,
    14
   ]
  }
 ],
 "tips": [
  "Kýta, ořech nebo plec v jednom kuse. Kus se musí vejít na dno papiňáku, klidně ho rozpul na dva.",
  "Krájej napříč vlákny, jinak se plátky trhají a jsou tuhé.",
  "Zbytek ulož už nakrájený a ponořený v omáčce, druhý den nevyschne.",
  "Okurky a nálev až po otevření. Pod tlakem by okurky změkly a kyselost by nešla vzít zpátky.",
  "Vejce smaž čerstvá každý den, na den polovina vajec.",
  "Papiňák plň maximálně do ⅔ a po vylití hned namoč, připečená cibule pak jde dolů sama."
 ],
 "notes": [],
 "version": 2,
 "updated": "2026-11-13",
 "source": "chat 2. 11. 2026",
 "history": [
  {
   "v": 2,
   "date": "2026-11-13",
   "text": "Předěláno z guláše na pravou znojemskou: maso vcelku, hnědá omáčka bez protlaku a papriky."
  }
 ]
},
{
 "id": "massaman-kulicky",
 "title": "Thajské masové kuličky Massaman",
 "subtitle": "Hovězí kuličky v jemném kokosovém kari s bramborami a arašídy. Neostré.",
 "category": "Hlavní jídlo",
 "time": 45,
 "servings": 4,
 "equipment": [
  "wok",
  "ryzovar"
 ],
 "tags": [
  "dvakrat",
  "ryze"
 ],
 "photo": {
  "src": "img/massaman-kulicky.jpg",
  "credit": "Foto: Fit Foodie Lulu"
 },
 "key": "Kari pastu orestuj jen v husté kokosové smetaně z vrchu plechovky, dokud se neoddělí olej. Teprve pak přilij zbytek. Bez toho je omáčka plochá.",
 "ingredients": [
  {
   "n": "mleté hovězí (libové)",
   "a": 500,
   "u": "g"
  },
  {
   "n": "vejce",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "malá cibule, najemno nastrouhaná",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "bezlepková strouhanka",
   "a": 30,
   "u": "g"
  },
  {
   "n": "sůl",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "olej",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "massaman kari pasta (ověř, že je bez lepku)",
   "a": 3,
   "u": "tbsp"
  },
  {
   "n": "kokosové mléko (light), plechovka",
   "a": 400,
   "u": "ml"
  },
  {
   "n": "voda",
   "a": 150,
   "u": "ml"
  },
  {
   "n": "brambory, kostky 2 cm",
   "a": 400,
   "u": "g"
  },
  {
   "n": "mrkve, na plátky",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "rybí omáčka (bez pšenice)",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "limetková šťáva",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "pražené arašídy",
   "a": 30,
   "u": "g"
  },
  {
   "n": "čerstvý koriandr, nasekaný",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "jasmínová rýže",
   "a": 250,
   "u": "g"
  }
 ],
 "steps": [
  {
   "t": "Rýže do rýžovaru",
   "d": "Rýži propláchni a pusť v rýžovaru. Řiď se pípnutím.",
   "i": [
    16
   ]
  },
  {
   "t": "Kuličky",
   "d": "V míse smíchej maso, vejce, nastrouhanou cibuli, prolisovaný česnek, strouhanku a sůl. Nech 5 minut odpočinout a pak vlhkýma rukama vytvaruj asi 16 kuliček.",
   "s": 300,
   "i": [
    0,
    1,
    2,
    3,
    4,
    5
   ]
  },
  {
   "t": "Opéct kuličky",
   "d": "Ve woku rozehřej olej a kuličky opeč ze všech stran dozlatova. Nemusí být propečené, dojdou v omáčce. Vyndej je na talíř, wok nemyj.",
   "s": 360,
   "i": [
    6,
    0
   ]
  },
  {
   "t": "Orestovat pastu",
   "d": "Plechovku neprotřepávej. Do woku dej jen hustou smetanu z vrchu a kari pastu, restuj na středním stupni, až se začne oddělovat olej a pasta voní.",
   "s": 150,
   "key": true,
   "i": [
    7,
    [
     8,
     0.25
    ]
   ]
  },
  {
   "t": "Brambory a mrkev",
   "d": "Přilij zbytek kokosového mléka a vodu, přidej brambory a mrkev. Přiklop a vař na mírném stupni.",
   "s": 720,
   "i": [
    [
     8,
     0.75
    ],
    9,
    10,
    11
   ]
  },
  {
   "t": "Vrátit kuličky",
   "d": "Vrať kuličky i se šťávou z talíře a vař odkryté, až jsou brambory měkké a omáčka zhoustne. Jednu kuličku rozkroj, nesmí být růžová.",
   "s": 600,
   "i": [
    0
   ]
  },
  {
   "t": "Dochutit a podávat",
   "d": "Vmíchej rybí omáčku a limetkovou šťávu, ochutnej. Podávej na rýži, posypané arašídy a koriandrem. Chilli jen zvlášť pro dospělé.",
   "i": [
    12,
    13,
    14,
    15,
    16
   ]
  }
 ],
 "tips": [
  "Pasty Mae Ploy a Aroy-D bývají bez lepku, složení ale vždycky zkontroluj.",
  "Massaman pasta není k sehnání? Vezmi červenou kari pastu (o lžíci méně) a přidej špetku skořice a mletého kmínu.",
  "Bez rýže vychází porce zhruba na 390 kcal a 34 g bílkovin.",
  "Druhý den je omáčka hustší, při ohřevu přilij trochu vody.",
  "Wok hned po jídle zalij horkou vodou, kokosová omáčka pak nepřischne."
 ],
 "source": "chat 1. 11. 2026",
 "notes": [],
 "version": 1,
 "updated": "2026-11-13",
 "history": []
},
{
 "id": "bramboracka",
 "title": "Bramboračka",
 "subtitle": "Hustá bramborová polévka s houbami, majoránkou a vaječnou zavářkou.",
 "category": "Polévka",
 "time": 70,
 "servings": 5,
 "equipment": [
  "hrnec"
 ],
 "tags": [
  "polevka",
  "dvakrat",
  "jedno-nadobi"
 ],
 "key": "Majoránku a česnek přidej až po stažení z plotny. Varem ztratí vůni a česnek zhořkne.",
 "ingredients": [
  {
   "n": "brambory",
   "a": 750,
   "u": "g"
  },
  {
   "n": "mrkve",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "petržel (kořen)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "celer",
   "a": 80,
   "u": "g"
  },
  {
   "n": "cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "sušené houby",
   "a": 15,
   "u": "g"
  },
  {
   "n": "sádlo nebo olej",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "uzená slanina (volitelně)",
   "a": 100,
   "u": "g"
  },
  {
   "n": "voda nebo vývar",
   "a": 1800,
   "u": "ml"
  },
  {
   "n": "bobkové listy",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "kuličky pepře",
   "a": 5,
   "u": "ks"
  },
  {
   "n": "kmín",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "sůl",
   "a": 1.5,
   "u": "tsp"
  },
  {
   "n": "majoránka",
   "a": 2,
   "u": "tsp"
  },
  {
   "n": "stroužky česneku",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "bezlepková hladká mouka (jen když chceš hustší)",
   "a": 1.5,
   "u": "tbsp"
  },
  {
   "n": "vejce (zavářka)",
   "a": 2,
   "u": "ks"
  }
 ],
 "steps": [
  {
   "t": "Namoč houby",
   "d": "Houby zalij hrnkem horké vody a nech nabobtnat. Vodu nevylévej, přijde do polévky přes sítko (na dně bývá písek). Mezitím nakrájej zeleninu a brambory na kostky.",
   "s": 1800,
   "i": [
    5
   ]
  },
  {
   "t": "Osmahni základ",
   "d": "V hrnci rozehřej sádlo, osmahni cibuli a slaninu nakrájenou na kostičky, přidej mrkev, petržel a celer a krátce opeč.",
   "s": 300,
   "i": [
    6,
    4,
    7,
    1,
    2,
    3
   ]
  },
  {
   "t": "Uvař do měkka",
   "d": "Přidej brambory, houby i s přecezenou vodou, zalij vodou nebo vývarem, přidej bobkový list, pepř, kmín a sůl. Vař pod pokličkou, až jsou brambory měkké. V papiňáku stačí asi 8 minut pod tlakem.",
   "s": 1500,
   "i": [
    0,
    5,
    8,
    9,
    10,
    11,
    12
   ]
  },
  {
   "t": "Zahusti",
   "d": "Pár brambor rozmačkej vařečkou o stěnu hrnce. Když chceš polévku hustší, opraž mouku nasucho na pánvičce, rozmíchej ji v hrnku studené vody, vlij a provař.",
   "s": 300,
   "i": [
    15
   ]
  },
  {
   "t": "Zavářka",
   "d": "Vejce rozšlehej vidličkou. Polévka má jen lehce vřít. Lij vejce tenkým pramínkem a přitom míchej, hned potom stáhni z plotny.",
   "i": [
    16
   ]
  },
  {
   "t": "Dochuť mimo plotnu",
   "d": "Vmíchej majoránku rozemnutou v dlaních a prolisovaný česnek, ochutnej a dosol. Vylov bobkový list.",
   "key": true,
   "i": [
    13,
    14,
    12
   ]
  }
 ],
 "tips": [
  "Zavářku dej jen do části, kterou sníte první den. Další dny přidej při ohřevu půl rozšlehaného vejce na talíř.",
  "Zbytek rychle zchlaď, v lednici vydrží 3–4 dny. Ohřívej jen do prohřátí, nevař znovu.",
  "Nemraz ji, brambory po rozmrazení zmoučnatí.",
  "Třetí den do ní nakrájej párek, děti ji vezmou jako nové jídlo.",
  "Hrnec hned po dojedení napusť vodou, bramborový škrob jinak přischne."
 ],
 "source": "chat 9. 11. 2026",
 "notes": [],
 "version": 1,
 "updated": "2026-11-13",
 "history": []
},
{
 "id": "segedinsky-gulas",
 "title": "Segedínský guláš",
 "subtitle": "Vepřová plec s kysaným zelím a smetanou v papiňáku. Druhý den ještě lepší.",
 "category": "Hlavní jídlo",
 "time": 90,
 "servings": 6,
 "equipment": [
  "papinak"
 ],
 "tags": [
  "veprove",
  "dvakrat",
  "jedno-nadobi"
 ],
 "key": "Papriku přidej mimo plotnu, půl minuty míchej a hned zalij vodou. Spálená paprika zhořkne a nejde to spravit.",
 "ingredients": [
  {
   "n": "vepřová plec (nebo krkovice)",
   "a": 1000,
   "u": "g"
  },
  {
   "n": "kysané zelí",
   "a": 500,
   "u": "g"
  },
  {
   "n": "větší cibule",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "sádlo nebo olej",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "sladká mletá paprika",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "kmín celý",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "sůl",
   "a": 1.5,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "bobkový list",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "voda",
   "a": 300,
   "u": "ml"
  },
  {
   "n": "smetana ke šlehání",
   "a": 200,
   "u": "ml"
  },
  {
   "n": "bezlepková hladká mouka",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "cukr (podle chuti)",
   "a": 1,
   "u": "tsp"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Maso nakrájej na kostky asi 3 cm, cibuli nadrobno. Zelí sceď (nálev schovej), ochutnej a překroj nožem, ať nejsou dlouhé nitě.",
   "i": [
    0,
    2,
    1
   ]
  },
  {
   "t": "Cibule",
   "d": "V papiňáku bez poklice rozehřej sádlo a cibuli osmahni dozlatova.",
   "s": 480,
   "i": [
    3,
    2
   ]
  },
  {
   "t": "Maso",
   "d": "Přidej maso, sůl, pepř a kmín a za míchání nech maso ze všech stran zatáhnout.",
   "s": 300,
   "i": [
    0,
    6,
    7,
    5
   ]
  },
  {
   "t": "Paprika",
   "d": "Stáhni papiňák z plotny, vsyp papriku, půl minuty míchej a hned zalij vodou. Seškrábni případné připečeniny ode dna, ať se v tlaku nepřipálí.",
   "key": true,
   "i": [
    4,
    9
   ]
  },
  {
   "t": "Zelí a bobkový list",
   "d": "Na maso dej bobkový list a navrch zelí. Už nemíchej, zelí ať leží nahoře.",
   "i": [
    8,
    1
   ]
  },
  {
   "t": "Pod tlakem",
   "d": "Zavři papiňák a na plný výkon ho natlakuj. Jakmile se natlakuje, stáhni plotnu na ⅓ výkonu a počítej 30 minut.",
   "s": 1800
  },
  {
   "t": "Odpadnutí tlaku",
   "d": "Odstav z plotny a nech tlak 10 minut klesat sám, pak zbytek opatrně vypusť a otevři.",
   "s": 600
  },
  {
   "t": "Zahuštění",
   "d": "Smetanu rozšlehej s moukou dohladka, vlij do guláše a za občasného míchání provař bez poklice.",
   "s": 480,
   "i": [
    10,
    11
   ]
  },
  {
   "t": "Dochucení",
   "d": "Vylov bobkový list. Ochutnej, dosol a kyselost srovnej cukrem. Když je málo kyselý, přilij trochu nálevu ze zelí.",
   "i": [
    8,
    12
   ]
  }
 ],
 "tips": [
  "Hodně kyselé zelí krátce propláchni vodou, pro Aničku bude guláš jemnější.",
  "Vody je v papiňáku míň než v hrnci, protože se nevypařuje. Kdyby byl hotový guláš řídký, provař ho bez poklice o pár minut déle.",
  "Bez papiňáku: po paprice a vodě duš v hrnci pod pokličkou 45 minut, pak přidej zelí a duš dalších 30 minut do měkka, pak pokračuj zahuštěním.",
  "Sklokeramika drží teplo, po natlakování stáhni plotnu hned.",
  "Příloha: bezlepkový knedlík, brambory nebo rýže.",
  "Druhý den je lepší a dá se dobře zamrazit.",
  "Papiňák po vylití hned vypláchni, těsnění zvlášť."
 ],
 "source": "chat 13. 11. 2026",
 "notes": [
  {
   "who": "Lukáš",
   "date": "2026-11-13",
   "text": "Primárně nastavit na papiňák."
  },
  {
   "who": "Lukáš",
   "date": "2026-11-13",
   "text": "Uvařeno, povedlo se."
  }
 ],
 "version": 2,
 "updated": "2026-12-12",
 "history": [
  {
   "v": 2,
   "date": "2026-12-12",
   "text": "Hlavní postup je v papiňáku (30 min pod tlakem, vody 300 ml). Klasický postup v hrnci zůstal v tipech."
  }
 ]
},
{
 "id": "kureci-vyvar-zaludek",
 "title": "Kuřecí vývar pro nemocný žaludek",
 "subtitle": "Čistý odtučněný vývar z papiňáku s rýží a mrkví. Šetrné jídlo při nemoci.",
 "category": "Polévka",
 "time": 75,
 "servings": 4,
 "equipment": [
  "papinak",
  "hrnec"
 ],
 "tags": [
  "polevka",
  "setrne",
  "papinak"
 ],
 "key": "Vývar po scezení odtučni. Tuk nemocný žaludek dráždí nejvíc.",
 "ingredients": [
  {
   "n": "kuřecí stehna (klidně zmražená)",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "studená voda",
   "a": 2000,
   "u": "ml"
  },
  {
   "n": "mrkve",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "petržel (kořen)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "celer",
   "a": 50,
   "u": "g"
  },
  {
   "n": "cibule, překrojená i se slupkou",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "sůl",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "kuličky pepře",
   "a": 5,
   "u": "ks"
  },
  {
   "n": "bobkové listy",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "rýže (nebo bezlepkové nudle)",
   "a": 100,
   "u": "g"
  },
  {
   "n": "nasekaná petrželka (nepovinné)",
   "a": 1,
   "u": "tbsp"
  }
 ],
 "steps": [
  {
   "t": "Vše do hrnce",
   "d": "Do papiňáku dej stehna, očištěnou zeleninu vcelku, cibuli, sůl, pepř a bobkový list a zalij studenou vodou.",
   "i": [
    0,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    1
   ]
  },
  {
   "t": "Sebrat pěnu",
   "d": "Bez poklice přiveď pomalu k varu a lžící sbírej pěnu, dokud se tvoří. Vývar pak bude čistý.",
   "s": 900
  },
  {
   "t": "Vařit pod tlakem",
   "d": "Zavři papiňák, natlakuj a po syčení ventilu stáhni plotnu na ⅓ výkonu.",
   "s": 1800
  },
  {
   "t": "Nechat odtlakovat",
   "d": "Vypni plotnu a nech tlak klesnout sám.",
   "s": 600
  },
  {
   "t": "Uvařit rýži zvlášť",
   "d": "Mezitím uvař v hrnci rýži doměkka v osolené vodě a sceď ji. Ve vývaru by ho zakalila a nasála.",
   "s": 900,
   "i": [
    9
   ]
  },
  {
   "t": "Scedit a odtučnit",
   "d": "Vývar přeceď přes jemné sítko. Tuk z hladiny seber lžící nebo přilož papírovou utěrku. Když je čas, vývar zchlaď, tuk ztuhne a sundáš ho celý.",
   "key": true
  },
  {
   "t": "Dokončit",
   "d": "Maso ober od kůže a kostí a natrhej na kousky, mrkev nakrájej na kolečka. Do misky dej rýži, maso a mrkev, zalij horkým vývarem a posyp petrželkou.",
   "i": [
    0,
    2,
    9,
    10
   ]
  }
 ],
 "tips": [
  "Bez papiňáku vař v hrnci 1,5 hodiny na mírném stupni, jen aby se hladina lehce chvěla.",
  "V lednici vydrží 3 dny, dá se zamrazit po porcích.",
  "Když nemocný skoro nejí, dávej jen teplý vývar po doušcích, bez masa a rýže.",
  "Papiňák po vylití hned vypláchni, těsnění zvlášť."
 ],
 "source": "chat 2. 11. 2026",
 "notes": [],
 "version": 1,
 "updated": "2026-11-13",
 "history": []
},
{
 "id": "beef-stroganoff",
 "title": "Beef stroganoff",
 "subtitle": "Hovězí nudličky se žampiony ve smetanové omáčce. Na rýži za půl hodiny.",
 "category": "Hlavní jídlo",
 "time": 30,
 "servings": 4,
 "equipment": [
  "panev28",
  "ryzovar"
 ],
 "tags": [
  "hovezi",
  "stroganov",
  "rychle",
  "ryze",
  "dvakrat"
 ],
 "key": "Maso opékej po dávkách a ve smetaně ho jen 2 minuty prohřej. Vařením by ztvrdlo.",
 "ingredients": [
  {
   "n": "hovězí svíčková nebo roštěnec",
   "a": 500,
   "u": "g"
  },
  {
   "n": "žampiony",
   "a": 250,
   "u": "g"
  },
  {
   "n": "větší cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "bezlepková hladká mouka",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "rajčatový protlak",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "sladká mletá paprika",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "hořčice (bezlepková)",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "bezlepkový worcester",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "hovězí vývar (bezlepková kostka)",
   "a": 200,
   "u": "ml"
  },
  {
   "n": "zakysaná smetana",
   "a": 150,
   "u": "ml"
  },
  {
   "n": "olej",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "máslo",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "rýže (příloha)",
   "a": 250,
   "u": "g"
  },
  {
   "n": "kyselá okurka k servírování (nepovinné)",
   "a": 2,
   "u": "ks"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Maso nakrájej proti vláknům na nudličky silné cca 1 cm, osol, opepři a promíchej s moukou. Žampiony nakrájej na plátky, cibuli na tenké půlkolečka.",
   "i": [
    0,
    3,
    [
     12,
     0.5
    ],
    [
     13,
     0.5
    ],
    1,
    2
   ]
  },
  {
   "t": "Rýže",
   "d": "Dej vařit rýži, ať je hotová zároveň s omáčkou.",
   "i": [
    14
   ]
  },
  {
   "t": "Maso",
   "d": "Velkou pánev pořádně rozpal, dej olej a maso opékej po dávkách po 1–2 minutách, aby se nedusilo. Hotové dej na talíř.",
   "s": 120,
   "key": true,
   "i": [
    10
   ]
  },
  {
   "t": "Cibule a žampiony",
   "d": "Na stejné pánvi rozpusť máslo, 3 minuty smaž cibuli, pak přidej žampiony a smaž dalších 5–6 minut, až zhnědnou a odpaří se voda.",
   "s": 540,
   "i": [
    11,
    2,
    1
   ]
  },
  {
   "t": "Protlak a paprika",
   "d": "Přidej protlak a papriku a za stálého míchání smaž 1 minutu na mírném ohni.",
   "s": 60,
   "i": [
    4,
    5
   ]
  },
  {
   "t": "Omáčka",
   "d": "Zalij vývarem, přidej worcester a hořčici a 3 minuty povař, ať se omáčka trochu zredukuje.",
   "s": 180,
   "i": [
    8,
    7,
    6
   ]
  },
  {
   "t": "Smetana a maso",
   "d": "Přidej smetanu a vrať maso z talíře i se šťávou, která vytekla. Jen 2 minuty prohřej, nevař.",
   "s": 120,
   "i": [
    9,
    0
   ]
  },
  {
   "t": "Dochucení a servírování",
   "d": "Dochuť solí a pepřem. Podávej na rýži, na talíři může být kyselá okurka.",
   "i": [
    [
     12,
     0.5
    ],
    [
     13,
     0.5
    ],
    14,
    15
   ]
  }
 ],
 "tips": [
  "Svíčková nebo roštěnec jsou hotové za pár minut. Levnější maso z kýty nejdřív duš ve vývaru: v papiňáku cca 20 minut, v hrnci 40 minut. Smetanu a žampiony přidej až potom.",
  "Pro Aničku odeber porci omáčky před přidáním hořčice. Okurku nech stranou, žampiony nakrájej jemněji.",
  "Na kilo masa množství všech surovin zdvojnásob a maso opékej ve třech dávkách.",
  "Zbytky druhý den ohřívej pomalu s trochou vody nebo vývaru, maso tak zůstane měkké.",
  "Příloha může být i bramborová kaše nebo bezlepkové těstoviny."
 ],
 "source": "chat 11. 12. 2026",
 "notes": [],
 "version": 1,
 "updated": "2026-12-12",
 "history": []
},
{
 "id": "bramboraky",
 "title": "Bezlepkové bramboráky",
 "subtitle": "Tenké, křupavé, na rozpálené nerezové pánvi. Asi 14 kusů.",
 "category": "Hlavní jídlo",
 "time": 60,
 "servings": 4,
 "servingsLabel": "porcí (14 ks)",
 "equipment": [
  "panev28",
  "trouba"
 ],
 "tags": [
  "bezmasa"
 ],
 "key": "Brambory nastrouhej najemno, vymačkej a škrob vrať do těsta. Na rozpálené pánvi smaž jen 2 kusy najednou, 2,5 minuty z každé strany.",
 "ingredients": [
  {
   "n": "brambory (varný typ B nebo C)",
   "a": 1000,
   "u": "g"
  },
  {
   "n": "vejce",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "bezlepková hladká mouka",
   "a": 100,
   "u": "g"
  },
  {
   "n": "horké mléko",
   "a": 100,
   "u": "ml"
  },
  {
   "n": "stroužky česneku",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "majoránka",
   "a": 2,
   "u": "tsp"
  },
  {
   "n": "sůl",
   "a": 1.5,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.25,
   "u": "tsp"
  },
  {
   "n": "olej nebo sádlo na smažení",
   "a": 150,
   "u": "ml"
  }
 ],
 "steps": [
  {
   "t": "Nastrouhat",
   "d": "Oloupané brambory nastrouhej najemno (struhadlo nebo jemný kotouč v robotu).",
   "i": [
    0
   ]
  },
  {
   "t": "Vymačkat",
   "d": "Nech brambory chvíli v sítu nad miskou a pořádně vymačkej vodu. Vodu opatrně slij a usazený škrob na dně vrať do brambor.",
   "s": 300,
   "i": []
  },
  {
   "t": "Spařit",
   "d": "Přilij horké mléko a promíchej, brambory pak nezhnědnou.",
   "i": [
    3
   ]
  },
  {
   "t": "Zamíchat těsto",
   "d": "Přidej vejce, mouku, prolisovaný česnek, majoránku, sůl a pepř a promíchej.",
   "i": [
    1,
    2,
    4,
    5,
    6,
    7
   ]
  },
  {
   "t": "Rozpálit pánev",
   "d": "Velkou nerezovou pánev rozpal nasucho, až kapka vody po dně tančí. Pak trochu stáhni, přidej vrstvu tuku a chvilku ho nech rozehřát. Troubu předehřej na 100 °C.",
   "s": 180,
   "i": [
    [
     8,
     0.3
    ]
   ]
  },
  {
   "t": "Smažit první stranu",
   "d": "Dej na pánev max. 2 placky (naběračka těsta, roztáhni natenko) a smaž 2,5 minuty. V půlce doby je pootoč po směru hodinových ručiček, ať se propečou i po stranách. Neposouvej je, dokud se samy neuvolní.",
   "s": 150,
   "key": true,
   "i": [
    [
     8,
     0.3
    ]
   ]
  },
  {
   "t": "Otočit a dosmažit",
   "d": "Obrať a smaž druhou stranu také 2,5 minuty do zlatova.",
   "s": 150
  },
  {
   "t": "Odkapat a držet v teple",
   "d": "Hotové dej na mřížku s papírovou utěrkou pod ní, nebo na plech s pečicím papírem do trouby na 100 °C. Mezi dávkami promíchej těsto (škrob se usazuje), vytři z pánve spálené kousky a dolej tuk. Pokračuj do spotřebování těsta.",
   "i": [
    [
     8,
     0.4
    ]
   ]
  }
 ],
 "tips": [
  "Strouhej najemno. Když těsto pustí vodu, jen promíchej a přidej lžíci mouky.",
  "Pro Aničku odeber část těsta do zvláštní misky před přidáním česneku a pepře.",
  "Pánev musí být opravdu rozpálená, jinak se placky přichytí. Nerez rozpal nasucho a až potom přidej tuk.",
  "Po tréninku přidej k bramborákům uzené maso nebo vejce na bílkoviny.",
  "Struhadlo a robot opláchni hned, zaschlý škrob drží.",
  "Hotové bramboráky nedávej na sebe. Na mřížce zůstanou křupavé."
 ],
 "source": "chat 28. 11. 2026",
 "notes": [],
 "version": 1,
 "updated": "2026-12-12",
 "history": []
},
{
 "id": "vejce-do-skla",
 "title": "Vejce do skla",
 "subtitle": "Vejce vařená naměkko s máslem a pažitkou ve sklenici. Za 10 minut.",
 "category": "Svačina",
 "time": 10,
 "servings": 1,
 "equipment": [
  "hrnec"
 ],
 "tags": [
  "rychle",
  "bezmasa"
 ],
 "key": "Čas je všechno: 6 minut od vložení do vroucí vody dá krémový žloutek (u vajec XL přidej asi 30 sekund).",
 "ingredients": [
  {
   "n": "vejce (M/L, z lednice)",
   "a": 2,
   "u": "ks"
  },
  {
   "n": "máslo",
   "a": 0.5,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 0.25,
   "u": "tsp"
  },
  {
   "n": "mletý pepř (volitelně)",
   "a": 0,
   "u": "špetka"
  },
  {
   "n": "pažitka",
   "a": 1,
   "u": "tbsp"
  }
 ],
 "steps": [
  {
   "t": "Voda",
   "d": "V hrnci přiveď k varu tolik vody, aby vejce byla celá ponořená.",
   "i": []
  },
  {
   "t": "Vaření",
   "d": "Vejce opatrně vlož lžící do vroucí vody a vař 6 minut na mírném varu.",
   "s": 360,
   "key": true,
   "i": [
    0
   ]
  },
  {
   "t": "Zchlazení",
   "d": "Vejce slij a nech asi 30 sekund pod studenou vodou. Mezitím nahřej skleničku horkou vodou z konvice a vodu vylij.",
   "s": 30
  },
  {
   "t": "Loupání",
   "d": "Naklepej celou skořápku a oloupej pod tenkým proudem vody.",
   "i": []
  },
  {
   "t": "Do skla",
   "d": "Do nahřáté skleničky dej máslo a vejce, rozkroj lžičkou, osol, opepři a posyp pažitkou. Hned podávej.",
   "i": [
    1,
    2,
    3,
    4
   ]
  }
 ],
 "tips": [
  "5 minut je hodně tekuté, 6 minut krémový žloutek, 7 minut skoro tuhý. Platí pro velikost M/L rovnou z lednice.",
  "Skleničku nahřej horkou vodou, vejce nevystydne.",
  "K tomu opečený bezlepkový chleba. Víc bílkovin: přidej 3. vejce nebo plátek šunky (zkontroluj, že je bez lepku).",
  "Pro Aničku bez pepře a pažitky."
 ],
 "source": "chat 28. 11. 2026",
 "notes": [],
 "version": 1,
 "updated": "2026-12-12",
 "history": []
},
{
 "id": "rizky",
 "title": "Kuřecí a vepřové řízky",
 "subtitle": "Bezlepkové řízky z krkovice a kuřecích prsou, smažené na pánvi.",
 "category": "Hlavní jídlo",
 "time": 45,
 "servings": 4,
 "equipment": [
  "panev28",
  "trouba",
  "plech"
 ],
 "tags": [
  "kure",
  "veprove",
  "dvakrat"
 ],
 "key": "Maso osol 10 minut před obalením a obalené kousky nech 5 minut usadit. Obal se pak při smažení netrhá.",
 "ingredients": [
  {
   "n": "vepřová krkovice, plátky",
   "a": 500,
   "u": "g"
  },
  {
   "n": "kuřecí prsa",
   "a": 600,
   "u": "g"
  },
  {
   "n": "bezlepková hladká mouka",
   "a": 100,
   "u": "g"
  },
  {
   "n": "vejce",
   "a": 4,
   "u": "ks"
  },
  {
   "n": "kukuřičná strouhanka (bezlepková)",
   "a": 200,
   "u": "g"
  },
  {
   "n": "sůl",
   "a": 2.5,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "řepkový nebo slunečnicový olej",
   "a": 12,
   "u": "tbsp"
  },
  {
   "n": "citron k podávání",
   "a": 1,
   "u": "ks"
  }
 ],
 "steps": [
  {
   "t": "Naklepat maso",
   "d": "Krkovici nařež na plátky cca 1 cm a naklepej na 5–6 mm, na okrajích u tuku párkrát nařízni. Kuřecí prsa rozkroj podélně na tenčí plátky a naklepej na cca 1 cm. Klepej přes fólii nebo pytlík.",
   "i": [
    0,
    1
   ]
  },
  {
   "t": "Osolit a nechat odpočinout",
   "d": "Maso osol z obou stran (pepř až na talíři). Mezitím předehřej troubu na 90 °C a na plech dej pečicí papír s roštem.",
   "s": 600,
   "i": [
    [
     5,
     0.8
    ]
   ]
  },
  {
   "t": "Obalovací linka",
   "d": "Postav tři talíře za sebou: mouka, vejce rozšlehaná s ½ tsp soli, strouhanka. Na konec dej plech s pečicím papírem na obalené kousky.",
   "i": [
    2,
    3,
    [
     5,
     0.2
    ],
    4
   ]
  },
  {
   "t": "Obalit a nechat usadit",
   "d": "Maso nejdřív obal v mouce a otřep přebytek, pak ve vejci a nakonec ve strouhance, kterou pořádně přitlač. Obalené kousky nech 5 minut.",
   "s": 300
  },
  {
   "t": "Smažit první stranu",
   "d": "Na velké pánvi rozehřej olej (hladina cca 5 mm) na středně vysokou, strouhanka v něm má hned živě zasyčet. Smaž po 2–3 kusech, ať olej neklesne. Kuřecí cca 3 minuty, vepřové o půl minuty déle.",
   "s": 180,
   "i": [
    7
   ]
  },
  {
   "t": "Obrátit a dosmažit",
   "d": "Otoč a smaž druhou stranu dozlatova. Kuřecí musí být uvnitř bílé bez růžové, vepřové s čirou šťávou.",
   "s": 180
  },
  {
   "t": "Odkapat a držet v teple",
   "d": "Hotové řízky dej na rošt na plechu do trouby na 90 °C. Mezi várkami vyber z oleje spálené drobky a v případě potřeby dolij olej. Podávej s citronem a pepřem na talíři.",
   "i": [
    6,
    8
   ]
  }
 ],
 "tips": [
  "Extra panenský olivový olej na smažení nepoužívej, kouří a hořkne.",
  "Kukuřičná strouhanka hnědne rychleji než klasická. Raději dej o minutu víc na střední než na maximum.",
  "Bezlepkovou mouku vždy pořádně otřepej. Přebytek vytváří lepivou vrstvu a obal se loupe.",
  "Kuřecí a vepřové syrové dávej na oddělené talíře a prkénka. Po obalování si hned umyj ruce.",
  "Pro Aničku: kuřecí jen se solí, bez pepře, nakrájené na proužky.",
  "Po smažení nech olej vychladnout a pánev vytři papírovou utěrkou, než ji dáš do myčky.",
  "Zbytky druhý den: ohřej v horkovzdušné troubě na 180 °C asi 8 minut, aby zase zkřupaly. V mikrovlnce by obal změkl. Hodí se k bramborové kaši nebo do sendviče.",
  "Méně oleje: obalené kousky postříkej olejem a peč v horkovzdušné troubě na 200 °C cca 12–15 minut, v půlce otoč. Obal je méně křupavý."
 ],
 "source": "chat 19. 11. 2026",
 "notes": [],
 "version": 1,
 "updated": "2026-12-12",
 "history": []
},
{
 "id": "bramborova-kase-rychla",
 "title": "Rychlá bramborová kaše",
 "subtitle": "Jemná kaše z papiňáku za 25 minut. Příloha k řízkům, kuřeti nebo guláši.",
 "category": "Příloha",
 "time": 25,
 "servings": 4,
 "equipment": [
  "papinak",
  "mikrovlnka"
 ],
 "tags": [
  "rychle",
  "papinak",
  "bezmasa"
 ],
 "key": "Kaši mačkej mačkadlem, nikdy ne mixérem. Z bramborového škrobu by byla lepivá guma. Mléko a máslo přidej teplé.",
 "ingredients": [
  {
   "n": "brambory, moučné nebo polomoučné",
   "a": 800,
   "u": "g"
  },
  {
   "n": "máslo",
   "a": 60,
   "u": "g"
  },
  {
   "n": "mléko",
   "a": 200,
   "u": "ml"
  },
  {
   "n": "sůl",
   "a": 1.5,
   "u": "tsp"
  },
  {
   "n": "muškátový oříšek (volitelně)",
   "a": 0.25,
   "u": "tsp"
  }
 ],
 "steps": [
  {
   "t": "Nakrájet brambory",
   "d": "Brambory oloupej a nakrájej na kostky cca 2 cm. Čím menší kousky, tím rychleji změknou. Dej je do papiňáku, zalij studenou vodou tak akorát, aby byly ponořené, a osol.",
   "i": [
    0,
    [
     3,
     0.4
    ]
   ]
  },
  {
   "t": "Uvařit do měkka",
   "d": "Zavři papiňák, natlakuj ho a od natlakování vař 5 minut. Pak tlak vypusť a otevři.",
   "s": 300
  },
  {
   "t": "Scedit a odpařit",
   "d": "Brambory dobře scedit, vrátit do prázdného horkého hrnce a nechat minutu odpařit, aby byla kaše hustá, ne vodová. Mezitím v mikrovlnce ohřej mléko s máslem (cca 1 minutu).",
   "s": 60,
   "i": [
    2,
    1
   ]
  },
  {
   "t": "Rozmačkat a dochutit",
   "d": "Brambory rozmačkej mačkadlem, zalij teplým mlékem s máslem a zamíchej dohladka. Dochuť solí a muškátem, podle potřeby přidej trochu mléka na řidší konzistenci.",
   "i": [
    [
     3,
     0.6
    ],
    4
   ]
  }
 ],
 "tips": [
  "Bez papiňáku brambory vař v hrnci na mírném ohni asi 12 minut, dokud se vidlička nezabodne bez odporu.",
  "Mléko a máslo vždy teplé. Studené ochladí brambory a kaše je hrudkovitá.",
  "Víc výživy: místo části mléka dej 2 lžíce zakysané smetany nebo kus bezlepkového tvarohu.",
  "Zbylá kaše vydrží v lednici 2 dny. Ohřej ji v mikrovlnce s lžící mléka a promíchej."
 ],
 "source": "chat 19. 11. 2026",
 "notes": [],
 "version": 1,
 "updated": "2026-12-12",
 "history": []
},
{
 "id": "spagety-rajcatovy-krem",
 "title": "Špagety v rajčatovém krému s masem",
 "subtitle": "Mleté hovězí s celými rajčaty, bazalkou a sýrem. Mírné, jedna pánev a hrnec.",
 "category": "Hlavní jídlo",
 "time": 40,
 "servings": 4,
 "equipment": [
  "wok",
  "hrnec"
 ],
 "tags": [
  "testoviny",
  "hovezi"
 ],
 "key": "Bezlepkové špagety uvař o minutu kratší dobu, než píše obal, a hned je promíchej s omáčkou. Voda z vaření omáčku pojí.",
 "ingredients": [
  {
   "n": "bezlepkové špagety",
   "a": 400,
   "u": "g"
  },
  {
   "n": "mleté hovězí maso",
   "a": 500,
   "u": "g"
  },
  {
   "n": "zralá rajčata, celá",
   "a": 5,
   "u": "ks"
  },
  {
   "n": "větší cibule",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "stroužky česneku",
   "a": 3,
   "u": "ks"
  },
  {
   "n": "strouhaná mozzarella nebo eidam",
   "a": 150,
   "u": "g"
  },
  {
   "n": "čerstvá bazalka (1 květináček)",
   "a": 15,
   "u": "g"
  },
  {
   "n": "olej",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "sladká mletá paprika",
   "a": 1,
   "u": "tbsp"
  },
  {
   "n": "sůl",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "mletý pepř",
   "a": 0.5,
   "u": "tsp"
  },
  {
   "n": "voda z vaření těstovin",
   "a": 100,
   "u": "ml"
  }
 ],
 "steps": [
  {
   "t": "Příprava",
   "d": "Cibuli nakrájej nadrobno, česnek prolisuj, sýr nastrouhej a bazalku natrhej. Rajčata jen omyj, nech celá.",
   "i": [
    3,
    4,
    5,
    6,
    2
   ]
  },
  {
   "t": "Cibule",
   "d": "Ve větší pánvi s vysokým okrajem nebo ve woku rozehřej olej a na středním ohni restuj cibuli do sklovata.",
   "s": 240,
   "i": [
    7,
    3
   ]
  },
  {
   "t": "Rajčata a maso",
   "d": "Doprostřed rozdrol mleté maso, kolem něj rozlož celá rajčata. Přikryj pokličkou a duš na středním ohni, až rajčata praskne a změknou. Mezitím dej vařit velký hrnec osolené vody.",
   "s": 900,
   "i": [
    1,
    2
   ]
  },
  {
   "t": "Rozmačkat",
   "d": "Sundej poklici, rajčata rozmačkej a rozetři vařečkou. Maso rozdrob a vše promíchej do hustší omáčky. Vař odkryté, až omáčka zhoustne.",
   "s": 480
  },
  {
   "t": "Těstoviny",
   "d": "Do vroucí vody dej bezlepkové špagety a uvař je o minutu kratší dobu, než píše obal. Před sceděním odlij 100 ml vody z vaření.",
   "s": 480,
   "i": [
    0,
    11
   ]
  },
  {
   "t": "Dochutit, bazalka, sýr",
   "d": "Do omáčky vmíchej česnek, sůl, pepř a sladkou papriku. Po minutě přidej bazalku a pak sýr. Míchej, až se sýr rozpustí a omáčka je krémová.",
   "s": 180,
   "i": [
    4,
    9,
    10,
    8,
    6,
    5
   ]
  },
  {
   "t": "Spojit",
   "d": "Scezené špagety dej do pánve, přilij vodu z vaření a na mírném ohni dobře promíchej, aby se omáčka obalila. Podávej hned.",
   "s": 120,
   "i": [
    11
   ]
  }
 ],
 "tips": [
  "Pro 4 porce vychází půl kila masa, pro 8 porcí rovnou kilo.",
  "Napoprvé vyšla omáčka řidší než ve videu, proto je tu delší odkryté vaření, míň vody z vaření a víc sýra na konec. Kdyby byla pořád řidší, vař odkryté o pár minut déle.",
  "Pro Aničku dávej jen sladkou papriku a pepř klidně vynech. Pokud jí vadí kousky, omáčku před přidáním sýra projeď tyčovým mixérem.",
  "Bezlepkové těstoviny nenechávej stát, hned je promíchej s omáčkou.",
  "Pánev po vaření hned zalij horkou vodou, přisychající sýr se pak sám rozpustí.",
  "Na meal prep uvař omáčku bez sýra a těstovin (do kroku Rozmačkat), zamraz po porcích a sýr s těstovinami dodělej při ohřevu.",
  "Zbytky druhý den ohřej v mikrovlnce s lžící vody, omáčka přes noc zhoustne.",
  "Čerstvá bazalka bývá v Penny, Tescu i Lidlu u bylinek, v zimě spíš v květináči. Bez ní dej sušenou bazalku nebo špetku oregana."
 ],
 "source": "chat 21. 11. 2026",
 "notes": [],
 "version": 1,
 "updated": "2026-12-12",
 "history": []
},
{
 "id": "zalivka-z-vypeku",
 "title": "Máslovo-sójová zálivka z výpeku",
 "subtitle": "Rychlá omáčka z pánve po steacích, ať rýže není suchá. Hotová za 5 minut.",
 "category": "Omáčka",
 "time": 5,
 "servings": 4,
 "equipment": [],
 "tags": [
  "rychle",
  "ryze"
 ],
 "key": "Máslo zašlehej až mimo oheň. Zálivka zůstane hladká a lesklá.",
 "ingredients": [
  {
   "n": "výpek z pánve po steacích",
   "a": 0,
   "u": "všechen"
  },
  {
   "n": "bezlepkový vývar nebo voda",
   "a": 200,
   "u": "ml"
  },
  {
   "n": "bezlepková sójovka",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "studené máslo",
   "a": 25,
   "u": "g"
  },
  {
   "n": "med",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "kukuřičný škrob",
   "a": 1,
   "u": "tsp"
  },
  {
   "n": "studená voda na škrob",
   "a": 2,
   "u": "tbsp"
  },
  {
   "n": "stroužek česneku (volitelně)",
   "a": 1,
   "u": "ks"
  },
  {
   "n": "citron (volitelně)",
   "a": 0,
   "u": "pár kapek"
  }
 ],
 "steps": [
  {
   "t": "Steaky stranou",
   "d": "Steaky dej na talíř a přikryj. Pokud je na pánvi moc tuku, část slij. Šťávu, která ze steaků vyteče na talíř, přilij později do zálivky.",
   "i": [
    0
   ]
  },
  {
   "t": "Česnek",
   "d": "Na mírném ohni 30 sekund orestuj prolisovaný česnek.",
   "s": 30,
   "i": [
    7
   ]
  },
  {
   "t": "Vývar",
   "d": "Zalij vývarem a vařečkou seškrábni připečené kousky ode dna, v nich je nejvíc chuti.",
   "i": [
    1
   ]
  },
  {
   "t": "Med a sójovka",
   "d": "Přidej med a 1 lžíci sójovky a nech 1–2 minuty probublat.",
   "s": 90,
   "i": [
    4,
    [
     2,
     0.5
    ]
   ]
  },
  {
   "t": "Zahustit",
   "d": "Škrob rozmíchej ve studené vodě, vmíchej do zálivky a vař asi 30 sekund do zhoustnutí.",
   "s": 30,
   "i": [
    5,
    6
   ]
  },
  {
   "t": "Máslo a dochucení",
   "d": "Stáhni z ohně a zašlehej studené máslo. Přilij šťávu ze steaků z talíře, ochutnej a podle potřeby dolij sójovku nebo pár kapek citronu.",
   "key": true,
   "i": [
    3,
    [
     2,
     0.5
    ],
    8
   ]
  }
 ],
 "tips": [
  "Když je výpek černý a hořký, vytři pánev a udělej zálivku jen z másla, vývaru a sójovky.",
  "Pro Aničku nech zálivku jemnou, pepř nebo chilli si dospělí přidají na talíři.",
  "Hodí se i na kuřecí prsa nebo řízky bez omáčky, na rýži i na brambory."
 ],
 "source": "chat 4. 12. 2026",
 "notes": [],
 "version": 1,
 "updated": "2026-12-12",
 "history": []
}
];
