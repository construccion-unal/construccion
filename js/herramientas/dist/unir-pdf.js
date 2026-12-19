import { a as e, c as t, i as n, o as r, s as i } from "./c-obrero-Ccewa55X.js";
// js/herramientas/fuente/unir-pdf.js
var a = 1048576, o = class extends Error {}, s = Object.freeze({
	porArchivo: 30 * a,
	total: 100 * a,
	archivos: 30
}), c = /* @__PURE__ */ new Set([
	"JavaScript",
	"Launch",
	"SubmitForm",
	"ImportData",
	"ResetForm",
	"GoToE",
	"GoToR",
	"Rendition",
	"Movie",
	"Sound",
	"RichMediaExecute"
]), l = /* @__PURE__ */ new Set([
	"FileAttachment",
	"Movie",
	"Sound",
	"Screen",
	"RichMedia",
	"3D"
]), u = (e) => document.querySelector(e), d = u("#unir-zona"), f = u("#unir-archivos"), p = u("#unir-lista"), m = u("#unir-vacio"), h = u("#unir-registro"), g = u("#unir-boton"), _ = u("#unir-boton-texto"), v = u("#unir-progreso"), y = u("#unir-descargar"), b = u("#unir-nombre"), x = u("#unir-dialogo"), S = u("#unir-dialogo-texto"), C = u("#unir-dialogo-relleno"), w = n(u("#unir-escena")), T = 2200, E = [], D = 1, O = !1, k = null, A = (e) => e < a ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / a).toFixed(1)} MB`, j = () => E.reduce((e, t) => e + t.tamano, 0), M = (e) => e.normalize("NFC").replace(/\.pdf$/i, "").replace(/[^\p{L}\p{N} ._-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 80) || "unido";
function N(e, t = "") {
	let n = document.createElement("p");
	for (t && (n.className = `unir__${t}`), n.textContent = e, h.append(n); h.children.length > 40;) h.firstElementChild.remove();
	h.scrollTop = h.scrollHeight;
}
function P(e, t, n, r) {
	let i = [...t].map((e) => e.charCodeAt(0));
	for (let t = Math.max(0, n); t <= Math.min(e.length, r) - i.length; t++) {
		let n = 0;
		for (; n < i.length && e[t + n] === i[n];) n++;
		if (n === i.length) return t;
	}
	return -1;
}
async function F(t) {
	if (!(t instanceof File)) throw new o("no es un archivo");
	if (t.size === 0) throw new o("está vacío");
	if (t.size > s.porArchivo) throw new o(`pesa ${A(t.size)} (máximo 30 MB)`);
	if (E.length >= s.archivos) throw new o("ya hay 30 archivos en la lista");
	if (j() + t.size > s.total) throw new o("se pasaría de 100 MB en total");
	let n = new Uint8Array(await t.arrayBuffer()), r = P(n, "%PDF-", 0, 1024), i = r >= 0 ? String.fromCharCode(n[r + 5], n[r + 6]) : "";
	if (r < 0 || !/^[12]\.$/.test(i)) throw new o("no es un PDF real (su contenido no empieza como PDF)");
	if (P(n, "%%EOF", n.length - 2048, n.length) < 0) throw new o("está incompleto o dañado (no tiene fin de PDF)");
	let a;
	try {
		a = await e.load(n, {
			updateMetadata: !1,
			throwOnInvalidObject: !1
		});
	} catch (e) {
		throw /encrypt/i.test(String(e?.message)) ? new o("tiene contraseña o está cifrado") : new o("no se pudo leer como PDF");
	}
	if (a.isEncrypted) throw new o("tiene contraseña o está cifrado");
	let c = 0;
	try {
		c = a.getPageCount();
	} catch {
		throw new o("no se pudo leer como PDF");
	}
	if (c < 1) throw new o("no tiene páginas");
	return {
		bytes: n,
		paginas: c
	};
}
async function I(e) {
	if (O) return;
	let t = [...e];
	if (t.length) {
		O = !0, R(), G();
		for (let e of t) {
			let t = e.name.slice(0, 120);
			try {
				let { bytes: n, paginas: r } = await F(e);
				E.push({
					id: D++,
					nombre: t,
					bytes: n,
					paginas: r,
					tamano: e.size
				}), N(`✓ ${t} · ${r} pág. · ${A(e.size)}`, "ok");
			} catch (e) {
				N(`✗ ${t}: ${e instanceof o ? e.message : "no se pudo leer como PDF"}`, "mal");
			}
		}
		O = !1, L();
	}
}
function L() {
	p.replaceChildren(...E.map((e, t) => {
		let n = document.createElement("li");
		n.className = "unir__item", n.dataset.id = e.id;
		let r = document.createElement("span");
		r.className = "unir__num", r.textContent = String(t + 1).padStart(2, "0");
		let i = document.createElement("span");
		i.className = "unir__info";
		let a = document.createElement("span");
		a.className = "unir__archivo", a.textContent = e.nombre, a.title = e.nombre;
		let o = document.createElement("span");
		o.className = "unir__detalle", o.textContent = `${e.paginas} pág. · ${A(e.tamano)}`, i.append(a, o);
		let s = document.createElement("span");
		s.className = "unir__mover";
		let c = (t, n, r, i) => {
			let a = document.createElement("button");
			return a.type = "button", a.dataset.accion = t, a.textContent = n, a.setAttribute("aria-label", `${r}: ${e.nombre}`), a.disabled = i, a;
		};
		return s.append(c("subir", "↑", "Subir", t === 0), c("bajar", "↓", "Bajar", t === E.length - 1), c("quitar", "×", "Quitar", !1)), n.append(r, i, s), n;
	})), m.hidden = E.length > 0, R();
}
function R() {
	let e = E.reduce((e, t) => e + t.paginas, 0);
	g.disabled = O || E.length < 2, _.textContent = E.length < 2 ? E.length ? "Agrega otro PDF" : "Unir PDF" : `Unir ${E.length} PDF · ${e} pág.`;
}
p.addEventListener("click", (e) => {
	let t = e.target.closest("button[data-accion]");
	if (!t || O) return;
	let n = E.findIndex((e) => e.id === Number(t.closest("li").dataset.id));
	if (n < 0) return;
	let r = t.dataset.accion;
	if (r === "quitar") E.splice(n, 1);
	else {
		let e = r === "subir" ? n - 1 : n + 1;
		if (e < 0 || e >= E.length) return;
		[E[n], E[e]] = [E[e], E[n]];
	}
	G(), L();
	let i = r === "quitar" ? p.children[Math.min(n, E.length - 1)] : p.querySelector(`[data-id="${t.closest("li").dataset.id}"]`);
	(i?.querySelector(`[data-accion="${r}"]:not(:disabled)`) || i?.querySelector("button:not(:disabled)") || f).focus();
}), f.addEventListener("change", () => {
	I(f.files), f.value = "";
}), ["dragenter", "dragover"].forEach((e) => d.addEventListener(e, (e) => {
	e.preventDefault(), d.classList.add("unir__zona--encima");
})), ["dragleave", "drop"].forEach((e) => d.addEventListener(e, (e) => {
	e.preventDefault(), d.classList.remove("unir__zona--encima");
})), d.addEventListener("drop", (e) => I(e.dataTransfer?.files || [])), ["dragover", "drop"].forEach((e) => addEventListener(e, (e) => {
	d.contains(e.target) || e.preventDefault();
}));
function z(e) {
	return e instanceof i ? e.decodeText() : "";
}
function B(e, n) {
	let a = e.node;
	a.delete(i.of("AA"));
	let o = a.lookupMaybe(i.of("Annots"), t);
	if (!o) return;
	let s = [];
	for (let e = 0; e < o.size(); e++) {
		let t = o.get(e), a = n.context.lookupMaybe(t, r);
		if (!a || l.has(z(a.get(i.of("Subtype"))))) continue;
		a.delete(i.of("AA"));
		let u = a.lookupMaybe(i.of("A"), r);
		u && c.has(z(u.get(i.of("S")))) && a.delete(i.of("A")), u?.has(i.of("Next")) && u.delete(i.of("Next")), s.push(t);
	}
	a.set(i.of("Annots"), n.context.obj(s));
}
var V = (e) => new Promise((t) => setTimeout(t, e));
function H(e, t) {
	S.textContent = e, C.style.transform = `scaleX(${t / 100})`, v.value = t;
}
function U() {
	H("preparando", 2), w.iniciar(), x.showModal();
}
async function W() {
	x.classList.add("unir__dialogo--saliendo"), await V(matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 200), x.close(), x.classList.remove("unir__dialogo--saliendo"), w.detener();
}
x.addEventListener("cancel", (e) => {
	O && e.preventDefault();
});
function G() {
	k && URL.revokeObjectURL(k), k = null, y.hidden = !0, y.removeAttribute("href");
}
g.addEventListener("click", async () => {
	if (O || E.length < 2) return;
	O = !0, R(), G(), v.hidden = !1, v.value = 0, N(`› unir ${E.length} archivos`, "dim");
	let t = performance.now();
	U(), await V(350);
	let n = !1;
	try {
		let r = await e.create(), i = 0;
		for (let [t, n] of E.entries()) {
			H(`cat ${n.nombre.length > 28 ? n.nombre.slice(0, 27) + "…" : n.nombre}  (${t + 1}/${E.length})`, 5 + Math.round(t / E.length * 70));
			let a = await e.load(n.bytes, {
				updateMetadata: !1,
				throwOnInvalidObject: !1
			}), o = await r.copyPages(a, a.getPageIndices());
			o.forEach((e) => {
				B(e, r), r.addPage(e);
			}), i += o.length, await new Promise(requestAnimationFrame), await V(Math.max(0, T * .55 / E.length - 60));
		}
		let a = M(b.value);
		r.setTitle(a), r.setProducer("Construcción UNAL · Unir PDF"), r.setCreator("Construcción UNAL Medellín · Herramientas"), H("limpiando scripts y adjuntos", 80), await V(250);
		let o = await r.save({ useObjectStreams: !0 });
		H("verificando el resultado", 90);
		let s = String.fromCharCode(...o.subarray(0, 5)), c = await e.load(o, { updateMetadata: !1 });
		if (s !== "%PDF-" || c.getPageCount() !== i) throw Error("el resultado no pasó la verificación");
		let l = T - (performance.now() - t);
		l > 0 && await V(l), H(`listo ✓ ${i} páginas`, 100), await V(550), n = !0, k = URL.createObjectURL(new Blob([o], { type: "application/pdf" })), y.href = k, y.download = `${a}.pdf`, u("#unir-descargar-nombre").textContent = `${a}.pdf`, y.hidden = !1, N(`✓ listo: ${a}.pdf · ${i} pág. · ${A(o.length)}`, "ok");
	} catch {
		N("✗ no se pudo unir los archivos. Revisa que sigan siendo PDF válidos e inténtalo de nuevo.", "mal");
	} finally {
		O = !1, x.open && await W(), n && y.focus(), setTimeout(() => {
			v.hidden = !0;
		}, 600), R();
	}
}), b.addEventListener("input", G), b.addEventListener("blur", () => {
	b.value = M(b.value);
}), L(), N("Listo. Los archivos no salen de este dispositivo.", "dim");
