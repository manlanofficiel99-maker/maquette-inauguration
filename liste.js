"use strict";
{
const C = window.INVITATION, $ = id => document.getElementById(id);
const el = (tag, t) => { const e = document.createElement(tag); if (t != null) e.textContent = t; return e; };
const exemples = [
  ["Véronique Zongo", true, 2, "Commerçant. Laissez-passer TT-4B7E"], ["Moussa Ilboudo", true, 1, "Presse, Radio du quartier. Laissez-passer TT-91D2"], ["Honorine Compaoré", true, 3, "Habitant du quartier. Laissez-passer TT-C05A"],
  ["Adama Diallo", false, 0, "Partenaire"], ["Awa Ouédraogo", true, 4, "Commerçant. Laissez-passer TT-3F68"], ["Souleymane Traoré", true, 2, "Officiel. Laissez-passer TT-A21C"]
].map(([nom, vient, nombre, message]) => ({ nom, vient, nombre, message }));
let recues = [];
try { const r = JSON.parse(localStorage.getItem("reponses-" + C.debut + C.nom)); if (Array.isArray(r)) recues = r; } catch {}
const tout = [...recues.reverse(), ...(C.demo ? exemples : [])];
$("logo").textContent = C.nom;
if (C.listeEnLigne) {
  $("acces").hidden = true; $("enligne").hidden = false;
  if (/^https:\/\/docs\.google\.com\//.test(C.tableau)) $("tableau").href = C.tableau; else $("tableau").hidden = true;
}
if (C.demo) { $("indice").textContent = "Code de démonstration : " + C.codeListe; $("indice").hidden = false; }

$("acces").addEventListener("submit", e => {
  e.preventDefault();
  if ($("code").value !== C.codeListe) { $("err-code").textContent = "Ce code n'est pas le bon. Demandez-le à l'organisateur."; $("code").setAttribute("aria-invalid", "true"); $("code").focus(); return; }
  $("acces").hidden = true; $("liste").hidden = false; $("liste").focus({ preventScroll: true }); scrollTo(0, 0);
});
const oui = tout.filter(r => r.vient);
[["personnes attendues", oui.reduce((s, r) => s + (Number(r.nombre) || 0), 0)], ["réponses oui", oui.length], ["réponses non", tout.length - oui.length]].forEach(([n, v]) => { const d = el("div"); d.append(el("dt", n), el("dd", v)); $("chiffres").append(d); });
tout.forEach(r => { const tr = el("tr"), m = el("td", r.message); m.className = "mobile-non"; tr.append(el("td", r.nom), el("td", r.vient ? "Vient" : "Absent"), el("td", r.nombre), m); $("lignes").append(tr); });
$("note").textContent = (C.demo ? "Les six derniers invités sont des exemples. " : "") + "Cette version affiche les réponses données sur cet appareil.";

$("export").addEventListener("click", () => {
  const c = v => { let s = String(v ?? ""); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const csv = "\ufeff" + [["Nom", "Réponse", "Personnes", "Qualité"], ...tout.map(r => [r.nom, r.vient ? "Vient" : "Absent", r.nombre, r.message])].map(l => l.map(c).join(";")).join("\r\n");
  const a = el("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "invites.csv"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
});
}
