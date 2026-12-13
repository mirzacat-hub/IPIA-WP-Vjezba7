# IPI Akademija – Kursevi IPI (Web programiranje 2025/2026)

Statički web-sajt (HTML5, CSS3, JavaScript) bez build koraka i bez frameworka.

## Pokretanje
1. Klonirajte repozitorij ili preuzmite folder.
2. Otvorite `index.html` u pregledniku, ili pokrenite lokalni server: `python -m http.server 8000` pa otvorite `http://localhost:8000`.
3. Za Kanban "Snimi kao PNG" potrebna je internet veza (biblioteka html2canvas se učitava s cdnjs.com).

## Struktura
```
index.html, popis.html, raspored.html, kontakt.html   osnovne stranice
StudentFunZone.html                                    pregled igara i alata
bingo.html, kviz.html                                  prethodne vježbe
visionboard.html, kanban.html, whiteboard.html         nove stranice (lab. vježbe 7)
css/   izgled.css (zajednički) + visionboard.css, kanban.css, whiteboard.css
js/    visionboard.js, kanban.js, whiteboard.js
slike/ logo, ilustracije, pluto.jpg (tekstura), marker.png (kursor)
```

## Izmjene u odnosu na osnovno rješenje
- Meni "Student Fun Zone" ima padajući podmeni s 5 stavki; aktivna stranica je istaknuta.
- Ispravljena neispravna veza u `index.html` (nedostajući `">` na linku Student Fun Zone) i `mailto` adresa.
- Ispravljeno neispravno CSS pravilo `nav { padding: }`.
- Novi font, sjene, tamnija pozadina i prilagođeni mobilni prikaz.
- Stilovi novih stranica su ograničeni klasom na `<body>` (`.page-vision`, `.page-kanban`, `.page-whiteboard`) da se ne sudaraju sa zajedničkim `button`, `label` i `article img` pravilima.

## Funkcije
### Vision Board
Dodavanje Post-it bilješki, slika i citata; povlačenje mišem (ograničeno na ploču); uređivanje teksta klikom; ✕ za brisanje pojedinačne stavke; **Snimi** sprema ploču u `localStorage`; **Očisti ploču** briše sve uz potvrdu.

### Kanban ploča
Tri kolone (To Do, In Progress, Done). Zadatak se dodaje dugmetom ili tasterom Enter, povlači između kolona i unutar kolone (mijenja redoslijed), briše pojedinačno sa ✕. Stanje se automatski sprema u `localStorage`. **Snimi kao PNG** pravi sliku ploče, **Očisti ploču** briše sve uz potvrdu.

### Interaktivni Whiteboard
Crtanje mišem, dodirom i olovkom (Pointer Events), izbor boje i debljine četke, gumica (briše piksele), čišćenje i snimanje u PNG s bijelom pozadinom.

## Poznata ograničenja
- Podaci u `localStorage` vezani su za preglednik i adresu stranice.
- PDF izvoz whiteboarda nije implementiran (vježba traži samo PNG).
