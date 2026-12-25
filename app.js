"use strict";
{
const C = window.INVITATION, $ = id => document.getElementById(id);
const el = (tag, texte, classe) => { const e = document.createElement(tag); if (texte != null) e.textContent = texte; if (classe) e.className = classe; return e; };
const mettre = (id, t) => { $(id).textContent = t; };
const debut = new Date(C.debut), fin = new Date(C.fin), JOUR = 864e5;
const nomJour = (d, w) => new Intl.DateTimeFormat("fr-FR", { weekday: w || "long", timeZone: "Africa/Ouagadougou" }).format(d);
const dateLongue = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Ouagadougou" }).format(debut);
const Date1 = dateLongue[0].toUpperCase() + dateLongue.slice(1);
const wa = (numero, texte) => "https://wa.me/" + String(numero).replace(/\D/g, "") + "?text=" + encodeURIComponent(texte);
const versMaps = lieu => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(lieu);


/* Textes */
mettre("logo", C.nom); mettre("enseigne", C.nom); $("enseigne").style.setProperty("--n", Math.max(10, C.nom.length)); mettre("type", C.type); mettre("date", Date1 + ", " + C.ville);
C.nom.split(/(?<=-)|\s+/).forEach((m, i) => { $("prenom").append(el("span", m)); $("prenom").style.setProperty("--l", Math.max(2, i + 1)); });
mettre("titre-mot", C.titreMot); mettre("mot", C.mot); mettre("organisateur", C.organisateur); mettre("tenue", C.tenue); mettre("limite", C.reponseAvant);
mettre("pied-noms", C.nom); mettre("pied-date", C.type + ", " + dateLongue + ", " + C.ville);
if (C.photos.accueil) { $("photo-accueil").src = C.photos.accueil; $("photo-accueil").alt = C.descriptions.accueil; } else { $("photo-accueil").hidden = true; $("accueil").classList.add("sans-photo"); }
if (C.temoin) {
  mettre("temoin-titre", C.temoin.titre); mettre("temoin-texte", C.temoin.texte); mettre("temoin-nom", C.temoin.nom);
  if (C.photos.temoin) { $("photo-temoin").src = C.photos.temoin; $("photo-temoin").alt = C.descriptions.temoin; } else { document.querySelector(".temoin-photo").hidden = true; $("temoin").classList.add("seul"); }
} else $("temoin").hidden = true;
C.qualites.forEach(q => $("qualite").append(el("option", q)));

/* Les boutiques : un rideau de fer se lève sur chaque allée */
C.allees.forEach(x => {
  const li = el("li", null, "boutique"), d = el("div", null, "interieur");
  d.append(el("h3", x.nom), el("p", x.nombre, "nombre"), el("p", x.detail)); const r = el("i", null, "rideau"); r.setAttribute("aria-hidden", "true"); li.append(d, r); $("boutiques").append(li);
});
$("demo").hidden = !C.demo;
$("contact").href = wa(C.whatsapp, "Bonjour, j'ai une question sur " + C.evenement + ".");
if (C.signature.whatsapp) {
  const a = el("a", C.signature.texte); a.href = wa(C.signature.whatsapp, "Bonjour, je voudrais une invitation comme celle de " + C.evenement + ".");
  a.target = "_blank"; a.rel = "noopener noreferrer"; $("signature").append(a);
} else mettre("signature", C.signature.texte);
$("signe").hidden = !C.signature.texte;

/* Lien personnalisé : index.html?invite=Tante Fati */
const invite = (new URLSearchParams(location.search).get("invite") || "").trim().slice(0, 60);
mettre("pour", invite ? invite + ", nous vous attendons" : "Nous vous attendons");
if (invite) $("nom").value = invite;
mettre("voile-texte", invite ? invite + ", " + C.ouverture : C.ouverture[0].toUpperCase() + C.ouverture.slice(1));

/* Temps restant, en une phrase */
const jours = Math.floor(debut / JOUR) - Math.floor(Date.now() / JOUR);
if (jours < 0) mettre("pour", "Le marché est ouvert");
mettre("attente", jours > 1 ? "Dans " + jours + " jours, à " + C.programme[0].heure : jours === 1 ? "C'est demain, à " + C.programme[0].heure : jours === 0 ? "C'est aujourd'hui" : "Merci d'avoir été là");

/* Nom long : il rétrécit pour tenir sur l'écran */
function ajuster() {
  const t = $("prenom"); t.style.fontSize = "";
  const s = getComputedStyle(t.parentElement), place = t.parentElement.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), r = document.createRange(); r.selectNodeContents(t);
  const large = r.getBoundingClientRect().width;
  if (place > 0 && large > place) t.style.fontSize = Math.floor(parseFloat(getComputedStyle(t).fontSize) * place / large) + "px";
}
ajuster(); addEventListener("resize", ajuster); document.fonts.ready.then(ajuster); addEventListener("load", ajuster);

/* Programme : les ciseaux avancent d'une étape à l'autre */
C.programme.forEach(p => {
  const li = el("li"), aide = el("div", null, "aide");
  li.append(el("p", p.heure, "heure"), el("h3", p.titre), el("p", p.lieu, "ou"), el("p", p.detail));
  if (p.contact) { const t = el("p", null, "guide"); t.append(el("b", p.contact.nom), " " + p.contact.accueil + "\u00a0: ", el("span", p.contact.numero)); li.append(t); }
  if (p.recherche) { const a = el("a", "Itinéraire", "btn plein"); a.href = versMaps(p.recherche); a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", "Itinéraire vers " + p.lieu); aide.append(a); }
  if (p.contact) { const a = el("a", "Appeler " + p.contact.nom, "btn trait"); a.href = "tel:" + p.contact.numero.replace(/[^+\d]/g, ""); aide.append(a); }
  if (aide.childElementCount) li.append(aide);
  $("etapes").append(li);
});
/* Lieu */
mettre("lieu-nom", C.lieu.nom); mettre("lieu-adresse", C.lieu.adresse); mettre("lieu-repere", C.lieu.repere);
$("itineraire").href = versMaps(C.lieu.recherche);
$("carte").src = "https://www.google.com/maps?q=" + encodeURIComponent(C.lieu.recherche) + "&z=14&hl=fr&output=embed";

/* Contacts */
C.contacts.forEach(c => {
  const d = el("div"), g = el("div"), b = el("a", "Appeler", "btn trait");
  g.append(el("span", c.service), el("strong", c.numero), el("span", c.nom)); b.href = "tel:" + c.numero.replace(/[^+\d]/g, ""); b.setAttribute("aria-label", "Appeler " + c.nom + ", " + c.service);
  d.append(g, b); $("comptes").append(d);
});

const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Agenda (.ics : iPhone, Android, ordinateur) */
$("agenda").addEventListener("click", () => {
  const f = d => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, ""), s = t => t.replace(/([\\,;])/g, "\\$1");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Invitation//FR", "BEGIN:VEVENT", "UID:" + f(debut) + "@invitation", "DTSTAMP:" + f(Date.now()), "DTSTART:" + f(debut), "DTEND:" + f(fin), "SUMMARY:" + s(C.evenement[0].toUpperCase() + C.evenement.slice(1)), "LOCATION:" + s(C.programme[0].lieu), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = el("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "inauguration.ics"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
});

/* Réponse */
const form = $("formulaire"), CLE = "reponses-" + C.debut + C.nom;
const lire = () => { try { const r = JSON.parse(localStorage.getItem(CLE)); return Array.isArray(r) ? r : []; } catch { return []; } };
let idReponse = null;
const erreur = (champs, id, t) => { mettre(id, t); champs.forEach(c => t ? c.setAttribute("aria-invalid", "true") : c.removeAttribute("aria-invalid")); };
const radios = [...form.elements.vient];
const vientOK = () => form.elements.vient.value !== "";
radios.forEach(r => r.addEventListener("change", () => { $("bloc-nombre").hidden = r.value === "non"; erreur(radios, "err-vient", ""); }));
$("nom").addEventListener("input", () => { if ($("nom").value.trim()) erreur([$("nom")], "err-nom", ""); });
const nouvelId = () => [...crypto.getRandomValues(new Uint8Array(16))].map(o => o.toString(16).padStart(2, "0")).join("");
/* Envoi au tableau en ligne. En cas d'échec, la réponse part par WhatsApp. */
async function envoyer(r) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
  try {
    const rep = await fetch(C.listeEnLigne, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ ...r, site_web: $("site_web").value }), signal: c.signal });
    return rep.ok && (await rep.json()).ok === true;
  } catch { return false; } finally { clearTimeout(t); }
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  if ($("envoyer").disabled) return;
  const nom = $("nom").value.trim();
  erreur([$("nom")], "err-nom", nom ? "" : "Écrivez votre nom pour que nous sachions qui répond.");
  erreur(radios, "err-vient", vientOK() ? "" : "Choisissez l'une des deux réponses.");
  if (!nom) return $("nom").focus();
  if (!vientOK()) return radios[0].focus();
  const vient = form.elements.vient.value === "oui";
  const r = { id: idReponse || (idReponse = nouvelId()), nom, vient, nombre: vient ? Number($("nombre").value) : 0, message: "" };
  const structure = $("message").value.trim(), numero = C.prefixe + "-" + r.id.slice(0, 4).toUpperCase();
  r.message = $("qualite").value + (structure ? ", " + structure : "") + (vient ? ". Laissez-passer " + numero : "");
  let enregistre = false;
  if (C.listeEnLigne) {
    $("envoyer").disabled = true; mettre("envoyer", "Envoi en cours…");
    enregistre = await envoyer(r);
    $("envoyer").disabled = false; mettre("envoyer", "Envoyer ma réponse");
  } else try { localStorage.setItem(CLE, JSON.stringify([...lire().filter(x => x.id !== r.id), r])); } catch {}
  if (vient) dessinerPasse(r, structure, numero);
  $("passe").hidden = $("garder").hidden = !vient;
  mettre("merci-titre", vient ? "Votre laissez-passer" : "Merci de nous prévenir, " + nom);
  mettre("merci-texte", enregistre ? "Votre réponse est enregistrée." + (vient ? " Montrez ce laissez-passer à l'entrée." : "")
    : (C.listeEnLigne ? "L'enregistrement n'a pas fonctionné. " : "Dernière étape. ") + "Envoyez votre réponse sur WhatsApp. Le message est déjà écrit.");
  mettre("merci-wa", enregistre ? "Prévenir aussi sur WhatsApp" : "Envoyer sur WhatsApp");
  $("merci-wa").className = "btn large " + (enregistre ? "trait" : "or");
  $("merci-wa").href = wa(C.whatsapp, (vient ? "Bonjour, ici " + nom + ". Je confirme ma présence à " + C.evenement + ". Nombre de personnes : " + r.nombre + "." : "Bonjour, ici " + nom + ". Je ne pourrai pas être à " + C.evenement + ".") + (r.message ? "\n" + r.message : ""));
  form.hidden = true; $("merci").hidden = false; $("merci").focus();
  $("reponse").scrollIntoView({ behavior: calme ? "auto" : "smooth" });
});
$("modifier").addEventListener("click", () => { form.hidden = false; $("merci").hidden = true; $("nom").focus(); });

/* Laissez-passer : une vraie image, que l'invité garde dans son téléphone */
function dessinerPasse(r, structure, numero) {
  const c = $("passe"), x = c.getContext("2d"), P = "Bowlby One", T = "Instrument Sans, system-ui, sans-serif";
  const ecrire = (t, px, y, taille, police, couleur, max) => { let k = taille; x.fillStyle = couleur; do { x.font = police.replace("%", k); k -= 2; } while (x.measureText(t).width > max && k > 22); while (x.measureText(t).width > max && t.length > 4) t = t.slice(0, -2) + "…"; x.fillText(t, px, y); };
  x.fillStyle = "#fff"; x.fillRect(0, 0, 1200, 680);
  for (let i = 0; i < 12; i++) { x.fillStyle = i % 2 ? "#fff3cf" : "#c92512"; x.beginPath(); x.moveTo(i * 100, 0); x.lineTo(i * 100 + 100, 0); x.lineTo(i * 100 + 100, 74); x.arc(i * 100 + 50, 74, 50, 0, Math.PI); x.fill(); }
  ecrire(C.type, 60, 196, 34, "600 %px " + T, "#1c1a17", 700); ecrire(C.nom, 60, 272, 76, "400 %px '" + P + "'", "#08756e", 720);
  ecrire(r.nom, 60, 400, 72, "700 %px " + T, "#1c1a17", 1080); ecrire($("qualite").value + (structure ? ", " + structure : ""), 60, 456, 38, "600 %px " + T, "#1c1a17", 1080);
  x.fillStyle = "#ffc21f"; x.fillRect(0, 520, 1200, 160);
  ecrire(numero, 60, 628, 78, "400 %px '" + P + "'", "#1c1a17", 520);
  x.textAlign = "right"; ecrire(Date1 + ", " + C.programme[0].heure, 1140, 592, 32, "700 %px " + T, "#1c1a17", 620); ecrire(r.nombre > 1 ? "Valable pour " + r.nombre + " personnes" : "Valable pour 1 personne", 1140, 636, 32, "600 %px " + T, "#1c1a17", 620); x.textAlign = "left";
  c.setAttribute("aria-label", "Laissez-passer " + numero + " au nom de " + r.nom);
}
$("garder").addEventListener("click", () => $("passe").toBlob(b => {
  const a = el("a"); a.href = URL.createObjectURL(b); a.download = "laissez-passer.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}, "image/png"));

/* Ouverture : on la passe si le lien mène déjà à une rubrique */
const voile = $("voile"), racine = document.documentElement, reste = [document.querySelector(".tete"), $("contenu"), document.querySelector("footer"), $("barre")];
const fermeture = o => { reste.forEach(e => { e.inert = o; }); racine.classList.toggle("ferme", o); };
function ouvrirInvitation() {
  if (voile.classList.contains("ouvert")) return;
  voile.classList.add("ouvert"); racine.classList.remove("avant"); document.body.classList.add("jour"); fermeture(false);
  setTimeout(() => { voile.hidden = true; }, calme ? 0 : 2100);
}
if (location.hash) voile.hidden = true;
else { racine.classList.add("avant"); fermeture(true); $("ouvrir").focus({ preventScroll: true }); }
$("ouvrir").addEventListener("click", ouvrirInvitation);
/* On peut aussi couper d'un geste, en passant le doigt à travers le ruban */
let depart = null;
voile.addEventListener("pointerdown", e => { depart = e.clientY; });
voile.addEventListener("pointermove", e => { const r = $("ruban").getBoundingClientRect(); if (depart !== null && (depart - r.top - r.height / 2) * (e.clientY - r.top - r.height / 2) < 0) ouvrirInvitation(); });
["pointerup", "pointercancel"].forEach(t => voile.addEventListener(t, () => { depart = null; }));
$("ruban").addEventListener("click", ouvrirInvitation);

/* En-tête et barre rapide */
let surAccueil = true, surReponse = false;
const barre = () => $("barre").classList.toggle("visible", !surAccueil && !surReponse);
new IntersectionObserver(es => { surAccueil = es[0].isIntersecting; barre(); }, { rootMargin: "-64px 0px 0px" }).observe($("accueil"));
new IntersectionObserver(es => { surReponse = es[0].isIntersecting; barre(); }, { rootMargin: "0px 0px -20%" }).observe($("reponse"));

const haut = () => document.body.classList.toggle("sur-accueil", scrollY < 40);
haut(); addEventListener("scroll", haut, { passive: true });

/* Mouvement au défilement */
const etapes = [...$("etapes").children], borne = v => Math.min(1, Math.max(0, v));
let prevu = false, attente = [];
const defiler = () => {
  prevu = false;
  const h = innerHeight, y = scrollY, c = $("course").getBoundingClientRect();
  const vus = [];
  if (attente.length) { const fin = y + h >= document.documentElement.scrollHeight - 4; attente.forEach(e => { if (fin || e.getBoundingClientRect().top < h * .88) vus.push(e); }); }
  if (!calme && y < h * 1.2) $("accueil").style.setProperty("--defile", y + "px");
  if (c.top < h && c.bottom > 0) {
    const couche = matchMedia("(min-width: 1101px)").matches;
    const p = couche ? borne((h * .75 - c.top) / (h * .55)) : borne((h * .5 - c.top) / c.height);
    $("course").style.setProperty("--p", p.toFixed(4));
    etapes.forEach((e, i) => { const r = e.getBoundingClientRect(); e.classList.toggle("faite", couche ? p >= i / etapes.length : c.top + p * c.height >= r.top + 10); });
  }
  vus.forEach(e => e.classList.add("la")); if (vus.length) attente = attente.filter(e => !vus.includes(e));
};
const demander = () => { if (!prevu) { prevu = true; requestAnimationFrame(defiler); } };
addEventListener("scroll", demander, { passive: true }); addEventListener("resize", demander); addEventListener("load", demander);
if (!calme) {
  const guetter = (choix, classe) => document.querySelectorAll(choix).forEach(e => { e.classList.add(classe); attente.push(e); });
  guetter(".mot h2, .allees h2, .programme h2, .temoin-texte>*, .lieu h2, .contacts h2, .reponse h2, #mot, .etapes li, .comptes>div, #formulaire>*, .pied>*", "monte"); guetter(".temoin-photo", "flotte"); guetter(".boutique", "fermee");
}
defiler();

/* Menu mobile */
const menu = $("menu"), burger = $("burger");
const ouvrir = o => { menu.classList.toggle("ouvert", o); burger.setAttribute("aria-expanded", o); if (o) { $("fermer").focus(); } };
const estOuvert = () => menu.classList.contains("ouvert");
burger.addEventListener("click", () => ouvrir(true));
$("fermer").addEventListener("click", () => { ouvrir(false); burger.focus(); });
menu.addEventListener("click", e => { if (e.target.closest("a")) ouvrir(false); });
document.addEventListener("click", e => { if (estOuvert() && !menu.contains(e.target) && !burger.contains(e.target)) ouvrir(false); });
document.addEventListener("keydown", e => {
  if (!estOuvert()) return;
  if (e.key === "Escape") { ouvrir(false); burger.focus(); }
  if (e.key === "Tab") {
    const f = [...menu.querySelectorAll("button,a:not([hidden])")], a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* Rubrique en cours */
const liens = [...menu.querySelectorAll("a")];
const vue = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) liens.forEach(l => l.hash === "#" + e.target.id ? l.setAttribute("aria-current", "location") : l.removeAttribute("aria-current")); }), { rootMargin: "-45% 0px -50%" });
document.querySelectorAll("main section").forEach(s => vue.observe(s));
}
