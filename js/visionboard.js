// ======= Vision Board =======
const board = document.getElementById("board");
const status = document.getElementById("status");
const STORAGE_KEY = "ipiVisionBoardItems";

const colors = ["color1", "color2", "color3", "color4", "color5", "color6"];
const sampleImages = ["slika1.png", "slika2.png", "slika3.png", "slika4.png"].map(n => "slike/" + n);
const sampleQuotes = [
  "\u201CSvaka dovoljno napredna tehnologija jednaka je magiji.\u201D \u2013 Arthur C. Clarke",
  "\u201CTehnologija je riječ koja opisuje nešto što još ne funkcionira.\u201D \u2013 Douglas Adams",
  "\u201CNe osnivate zajednice. Zajednice već postoje. Pitanje koje treba postaviti je kako im možete pomoći da budu bolje.\u201D \u2013 Mark Zuckerberg"
];

let topZ = 1;

function showStatus(msg) {
  status.textContent = msg;
  setTimeout(() => { if (status.textContent === msg) status.textContent = ""; }, 3000);
}

function randomPos() {
  const maxX = Math.max(10, board.clientWidth - 220);
  const maxY = Math.max(10, board.clientHeight - 150);
  return { left: Math.random() * maxX + "px", top: Math.random() * maxY + "px" };
}

// ----- Povlacenje i brisanje -----
function makeDraggable(el) {
  const del = document.createElement("button");
  del.type = "button";
  del.className = "delete-btn";
  del.textContent = "\u2715";
  del.setAttribute("aria-label", "Ukloni");
  del.addEventListener("click", e => { e.stopPropagation(); el.remove(); });
  del.addEventListener("pointerdown", e => e.stopPropagation());
  el.appendChild(del);

  el.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    el.style.zIndex = ++topZ;
    const offsetX = e.clientX - el.offsetLeft;
    const offsetY = e.clientY - el.offsetTop;
    document.body.style.userSelect = "none";

    function move(ev) {
      const x = Math.min(Math.max(0, ev.clientX - offsetX), board.clientWidth - el.offsetWidth);
      const y = Math.min(Math.max(0, ev.clientY - offsetY), board.clientHeight - el.offsetHeight);
      el.style.left = x + "px";
      el.style.top = y + "px";
    }
    function end() {
      document.body.style.userSelect = "";
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", end);
      document.removeEventListener("pointercancel", end);
    }
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", end);
    document.addEventListener("pointercancel", end);
  });
}

// ----- Kreiranje elemenata -----
function buildItem(type, data) {
  const el = document.createElement("div");
  el.className = data.className;
  el.style.left = data.left;
  el.style.top = data.top;
  el.style.zIndex = ++topZ;

  if (type === "image") {
    const img = document.createElement("img");
    img.src = data.src;
    img.alt = "Slika na ploči";
    el.appendChild(img);
  } else {
    const txt = document.createElement("div");
    txt.className = "txt";
    txt.contentEditable = "true";
    txt.textContent = data.text;
    el.appendChild(txt);
  }
  makeDraggable(el);
  board.appendChild(el);
}

function addNote() {
  buildItem("note", { className: "note " + colors[Math.floor(Math.random() * colors.length)], text: "Napiši nešto...", ...randomPos() });
}
function addImage() {
  buildItem("image", { className: "pinned-img", src: sampleImages[Math.floor(Math.random() * sampleImages.length)], ...randomPos() });
}
function addQuote() {
  buildItem("quote", { className: "quote", text: sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)], ...randomPos() });
}

document.getElementById("addNoteBtn").addEventListener("click", addNote);
document.getElementById("addImageBtn").addEventListener("click", addImage);
document.getElementById("addQuoteBtn").addEventListener("click", addQuote);

// ----- Snimanje / ucitavanje -----
function saveBoard() {
  const items = [...board.children].map(el => {
    const type = el.classList.contains("note") ? "note" : el.classList.contains("quote") ? "quote" : "image";
    return {
      type,
      className: el.className,
      left: el.style.left,
      top: el.style.top,
      text: type === "image" ? "" : el.querySelector(".txt").innerText,
      src: type === "image" ? el.querySelector("img").getAttribute("src") : ""
    };
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  showStatus("Ploča je snimljena (" + items.length + " elemenata).");
}

function loadBoard() {
  let items;
  try { items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch (e) { items = []; }
  items.forEach(item => buildItem(item.type, item));
}

document.getElementById("saveBtn").addEventListener("click", saveBoard);

document.getElementById("clearBtn").addEventListener("click", () => {
  if (confirm("Očistiti ploču? Snimljeni sadržaj će također biti obrisan.")) {
    board.innerHTML = "";
    localStorage.removeItem(STORAGE_KEY);
    showStatus("Ploča je očišćena.");
  }
});

loadBoard();
