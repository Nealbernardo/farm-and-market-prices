const $ = id => document.getElementById(id);
const URI = ["Palay at bigas", "Gulay", "Prutas", "Iba pa"];
URI.forEach(u => {
  $("uri").add(new Option(u));
  $("porma").elements.uri.add(new Option(u));
});

const db = SUPABASE_URL && SUPABASE_KEY ? supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
let datos = [];
let akingId = null;

function abiso(teksto) {
  $("abiso").textContent = teksto;
  $("abiso").hidden = !teksto;
}

function elemento(tag, teksto, klase) {
  const el = document.createElement(tag);
  el.textContent = teksto;
  if (klase) el.className = klase;
  return el;
}

function ipakita() {
  const salita = $("hanap").value.toLowerCase();
  const susi = d => (d.produkto + "|" + d.lugar).trim().toLowerCase();
  const nakita = new Set();
  $("listahan").replaceChildren();

  // Nakaayos mula pinakabago, kaya ang una sa bawat produkto at lugar ang kasalukuyan.
  datos.forEach((d, i) => {
    if (nakita.has(susi(d))) return;
    nakita.add(susi(d));
    if ($("uri").value && d.uri !== $("uri").value) return;
    if (!susi(d).includes(salita)) return;

    const dati = datos.slice(i + 1).find(x => susi(x) === susi(d));
    const kard = document.createElement("article");
    kard.append(
      elemento("h2", d.produkto),
      elemento("p", "₱" + Number(d.presyo).toFixed(2) + " / kilo", "halaga"),
      elemento("p", d.lugar),
      elemento("p", "Iniulat: " + new Date(d.petsa).toLocaleDateString("fil-PH", { dateStyle: "medium" }))
    );
    if (dati) {
      const agwat = d.presyo - dati.presyo;
      kard.append(elemento("p", agwat === 0 ? "Walang pagbabago" :
        (agwat > 0 ? "▲ Tumaas ng ₱" : "▼ Bumaba ng ₱") + Math.abs(agwat).toFixed(2)));
    }
    if (akingId && d.user_id === akingId) {
      const burahin = elemento("button", "Burahin ang ulat ko");
      burahin.onclick = async () => {
        if (!confirm("Burahin ang ulat na ito?")) return;
        const { error } = await db.from("presyo").delete().eq("id", d.id);
        if (error) return abiso("Hindi nabura: " + error.message);
        kunin();
      };
      kard.append(burahin);
    }
    $("listahan").append(kard);
  });

  if (!$("listahan").children.length) $("listahan").append(elemento("p", "Wala pang presyong maipapakita."));
}

async function kunin() {
  const { data, error } = await db.from("presyo").select("*")
    .order("petsa", { ascending: false }).limit(1000);
  if (error) return abiso("Hindi makuha ang mga presyo: " + error.message);
  datos = data;
  ipakita();
}

$("hanap").oninput = ipakita;
$("uri").onchange = ipakita;

if (!db) {
  abiso("Demo lang ito: halimbawa ang mga presyo. Ilagay ang Supabase URL at key sa config.js.");
  datos = [
    { produkto: "Palay (tuyo)", uri: "Palay at bigas", presyo: 20, lugar: "Palengke A", petsa: new Date() },
    { produkto: "Kamatis", uri: "Gulay", presyo: 60, lugar: "Palengke B", petsa: new Date() },
  ];
  ipakita();
} else {
  db.auth.onAuthStateChange((_, session) => {
    akingId = session?.user.id ?? null;
    $("login").hidden = !!akingId;
    $("tagaulat").hidden = !akingId;
    ipakita();
  });
  kunin();
}

$("login").onsubmit = async e => {
  e.preventDefault();
  if (!db) return abiso("I-setup muna ang config.js.");
  const { error } = await db.auth.signInWithPassword(Object.fromEntries(new FormData(e.target)));
  abiso(error ? "Hindi makapag-log in: " + error.message : "");
  if (!error) e.target.reset();
};

$("porma").onsubmit = async e => {
  e.preventDefault();
  const bago = Object.fromEntries(new FormData(e.target));
  bago.produkto = bago.produkto.trim();
  bago.lugar = bago.lugar.trim();
  const { error } = await db.from("presyo").insert(bago);
  if (error) return abiso("Hindi naidagdag: " + error.message);
  abiso("Naidagdag na ang presyo.");
  e.target.reset();
  kunin();
};

$("labas").onclick = () => db.auth.signOut();