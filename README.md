# IPI Akademija – Kursevi IPI

Ovo je moj projekat iz predmeta Web programiranje (2025/2026) na Internacionalnoj poslovno-informacionoj akademiji Tuzla. Polazna tačka bio je sajt IPI Akademije koji pratimo kroz cijeli semestar. Na njega sam dodao novi dio pod nazivom **Student Fun Zone** s pet stranica: Bingo, Kviz, Vision Board, Kanban ploča i Interaktivni Whiteboard.

Sajt je napravljen samo pomoću HTML5, CSS3 i JavaScripta. Ne koristim nikakav framework niti build alat.

## Kako pokrenuti projekat

1. Klonirajte ili preuzmite repozitorij na računar.
2. Otvori se fajl `index.html` u pregledniku.

Ako želite pokrenuti sajt preko lokalnog servera, dovoljno je u glavnom folderu pokrenuti naredbu:

```
python -m http.server 8000
```

a zatim u pregledniku otvoriti `http://localhost:8000`.

Jedina stvar koja traži internet vezu je dugme "Snimi kao PNG" na Kanban ploči, jer se biblioteka html2canvas učitava s cdnjs.com.

## Struktura projekta

```
index.html               početna stranica (O kursevima)
popis.html               popis kurseva
raspored.html            raspored kurseva
kontakt.html             kontakt
StudentFunZone.html      pregled svih igara i alata
bingo.html               Bingo
kviz.html                Kviz
visionboard.html         Vision Board
kanban.html              Kanban ploča
whiteboard.html          Interaktivni Whiteboard
favicon.ico

css/
  izgled.css             zajednički stil cijelog sajta
  bingo.css
  kviz.css
  visionboard.css
  kanban.css
  whiteboard.css

js/
  bingo.js
  kviz.js
  visionboard.js
  kanban.js
  whiteboard.js

slike/                   logo, ilustracije, tekstura pluta, kursor markera
```

Svaka nova stranica ima svoj CSS i svoj JavaScript fajl, a svi dijele zajednički `izgled.css`.

## Šta sam uradio i promijenio na postojećem sajtu

- Meni **Student Fun Zone** sam pretvorio u padajući podmeni s pet stavki. Podmeni se otvara prelaskom miša, a radi i tastaturom.
- Aktivna stranica je u meniju istaknuta tamnijom bojom, a kod stranica iz Student Fun Zone istaknut je i roditeljski meni.
- Promijenio sam font, dodao sjene na zaglavlje i sadržaj, zatamnio pozadinu i dodao prilagođen prikaz za male ekrane.
- Stranica Student Fun Zone sada prikazuje svih pet igara kao kartice s kratkim opisom.
- U `index.html` sam ispravio neispravan link na Student Fun Zone, kojem je nedostajao kraj oznake, pa meni nije radio. Ispravio sam i `mailto` adresu u kojoj su bili razmaci.
- U `izgled.css` sam ispravio pravilo `nav` u kojem je osobina `padding` bila ostavljena bez vrijednosti.
- Svaku novu stranicu sam nazvao posebno (`visionboard.html`, `kanban.html`, `whiteboard.html`), jer sajt može imati samo jedan `index.html`.

## Opis stranica i funkcija

### Bingo

Pri svakom pokretanju generira se novi karton veličine 5x5. Kolone prate pravila igre: B ima brojeve od 1 do 15, I od 16 do 30, N od 31 do 45, G od 46 do 60 i O od 61 do 75. Središnje polje je slobodno.

Dugme **Izvuci broj** izvlači nasumičan broj koji se ne može ponoviti, a svi izvučeni brojevi ispisuju se u listi s desne strane. Na kartonu mogu se označiti samo brojevi koji su već izvučeni. Ako pokušam označiti broj koji još nije izvučen, dobijem obavještenje. Igra se završava kada je popunjen red, kolona ili dijagonala, a polja pobjedničke linije bojaju se zeleno. Dugme **Nova igra** generira novi karton.

### Kviz

Kviz ima osam pitanja o HTML-u, CSS-u i JavaScriptu. Redoslijed pitanja i ponuđenih odgovora miješa se pri svakom pokretanju. Nakon svakog odgovora tačan odgovor se označi zelenom, a pogrešan crvenom bojom, uz kratko objašnjenje. Na kraju se prikazuje rezultat, a najbolji rezultat se sprema u `localStorage`. Pitanja se nalaze u nizu `QUESTIONS` na početku fajla `js/kviz.js`, pa se lako mogu mijenjati i dopunjavati.

### Vision Board

Ploča izgleda kao tabla od pluta. Dugmadima mogu dodati Post-it bilješku u nasumičnoj boji, sliku ili citat. Elementi se povlače mišem, ali ne mogu izaći izvan ploče, a element koji posljednji uhvatim uvijek dolazi na vrh. Tekst u bilješkama i citatima uređujem klikom. Svaki element ima znak ✕ koji se pojavi kad pređem mišem preko njega i briše samo taj element.

Dugme **Snimi** sprema cijelu ploču u `localStorage`, pa se ona vraća nakon osvježavanja stranice. Dugme **Očisti ploču** briše sve nakon potvrde.

### Kanban ploča

Ploča ima tri kolone: To Do, In Progress i Done, a pored naziva svake kolone piše koliko zadataka sadrži. Zadatak dodajem dugmetom **Dodaj zadatak**, i to ili klikom na "Dodaj" ili tasterom Enter. Zadatke povlačim između kolona, a mogu im mijenjati i redoslijed unutar iste kolone. Svaki zadatak ima ✕ za pojedinačno brisanje.

Stanje ploče se automatski sprema u `localStorage` nakon svake promjene, pa zadaci ostaju i nakon zatvaranja preglednika. Dugme **Snimi kao PNG** pravi sliku ploče, a **Očisti ploču** briše sve zadatke nakon potvrde.

### Interaktivni Whiteboard

Na platnu crtam mišem, prstom ili olovkom. Biram boju i debljinu četke, a pored klizača se vidi trenutna debljina u pikselima. Gumica briše samo nacrtane piksele, a ne boji platno u bijelo. Dugme **Čista ploča** briše cijeli crtež, a **Snimi kao PNG** sprema crtež kao sliku s bijelom pozadinom. Kursor iznad platna je marker.

## Problemi na koje sam naišao i kako sam ih riješio

- **Sukob stilova.** Zajednički `izgled.css` već stilizira elemente `button`, `label` i `article img`, pa su se novi stilovi sudarali sa starim. Riješio sam to tako da je svaka nova stranica dobila svoju klasu na `<body>` (`page-vision`, `page-kanban`, `page-whiteboard`, `page-bingo`, `page-kviz`), a svi njihovi CSS selektori počinju tom klasom.
- **Dupla dugmad za brisanje na Vision Boardu.** Kod iz vježbe sprema HTML elementa zajedno s dugmetom, a pri učitavanju dodaje novo dugme, pa nakon svakog osvježavanja ploče svaka stavka dobije još jedno. Sada spremam samo tekst, putanju slike i položaj, a elemente pri učitavanju gradim iznova.
- **Veličina teksture pluta.** Originalna slika `pluto.png` ima skoro 10 MB i usporavala je učitavanje. Pretvorio sam je u `pluto.jpg` od oko 450 KB bez vidljive razlike.
- **Putanje do slika.** Kod u vježbi očekuje slike u folderu `slike/`, a CSS se nalazi u folderu `css/`, pa sam putanje u CSS-u morao pisati s `../slike/`.
- **Znakovi sa kvačicama.** Fajlovi iz vježbe imali su pokvaren prikaz slova č, ć, š, ž i đ. Sve fajlove sam spremio u UTF-8 kodiranju.
- **Gumica na Whiteboardu.** U vježbi gumica crta bijelom bojom, što bi pokvarilo crtež čim se promijeni boja pozadine. Zato gumica sada briše piksele, a prilikom snimanja crtež se postavlja na bijelu pozadinu.
- **Povlačenje na dodir.** Umjesto zasebnog koda za miš i za dodir koristim Pointer Events, pa isti kod radi na računaru, tabletu i telefonu.
- **Redoslijed zadataka na Kanbanu.** U osnovnoj verziji zadatak uvijek završi na dnu kolone, a ja sam dodao računanje pozicije spuštanja pa se zadatak umetne tačno ispred zadatka iznad kojeg ga spustim.

## Poznata ograničenja

- Podaci u `localStorage` vezani su za određeni preglednik i adresu stranice, pa se ne prenose na drugi računar.
- Snimanje Kanban ploče kao PNG traži internet vezu.
- Whiteboard se snima samo kao PNG, a PDF izvoz nije implementiran.
- Padajući podmeni se otvara prelaskom miša ili fokusom tastature. Na ekranima osjetljivim na dodir dodir na Student Fun Zone vodi na stranicu s pregledom svih pet igara.

## Korištene tehnologije

- HTML5
- CSS3 (Flexbox, Grid, media query)
- JavaScript (DOM, Pointer Events, Drag and Drop API, Canvas API, localStorage)
- html2canvas 1.4.1 (samo za PNG snimak Kanban ploče)
