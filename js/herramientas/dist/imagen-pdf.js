import { a as e, n as t, r as n, t as r } from "./c-obrero-Ccewa55X.js";
// js/herramientas/fuente/obrero-pintor.js
var i = {
	...r,
	R: "#e63946",
	r: "#a4161a",
	H: "#c9a26b",
	p: "#e9d3a8",
	c: "#e7edf4",
	x: "#cdd8e4",
	B: "#4fa6f0",
	b: "#8fd2ff",
	Y: "#ffd23f",
	n: "#3d6b8c",
	w: "#f4f8ff",
	G: "#22a35f",
	g: "#3ee089",
	L: "#9fb3c8"
}, a = 24, o = 4, s = {
	x: 13,
	y: 3,
	an: 11,
	al: 9
}, c = {
	x: 2,
	y: 7,
	an: 7,
	al: 5
};
function l(e, t) {
	let n = (e - .76) ** 2 + ((t - .24) * .9) ** 2 < .018, r = .32 + Math.abs(e - .38) * 1.1;
	return t > .8 ? (Math.round(e * 10) + Math.round(t * 10)) % 3 ? "G" : "g" : t > r ? t < r + .1 ? "w" : "n" : n ? "Y" : t < .4 ? "B" : "b";
}
function u(e, t) {
	if (e < .08 || e > .92 || t < .06 || t > .94) return "W";
	if (t < .2) return e < .38 ? "R" : "W";
	if (t < .62) return e > .14 && e < .86 ? l((e - .14) / .72, (t - .2) / .42) : "W";
	let n = Math.floor((t - .62) * 18);
	return n % 2 ? "W" : e < (n === 4 ? .6 : .86) ? "L" : "W";
}
var d = {
	"a-pdf": {
		origen: l,
		destino: u
	},
	"a-img": {
		origen: u,
		destino: l
	}
};
function f(e) {
	for (let t = 0; t < 40; t++) e(t, 17, t % 7 == 3 ? "t" : "D"), e(t, 18, "d");
	for (let t = 13; t <= 16; t++) e(3, t, "d"), e(7, t, "d");
	for (let t = 1; t <= 9; t++) e(t, 13, "D");
	for (let t = 1; t <= 9; t++) for (let n = 6; n <= 12; n++) (t === 1 || t === 9 || n === 6 || n === 12) && e(t, n, "t");
	e(5, 6, "R"), e(18, 1, "d");
	for (let t = 13; t <= 16; t++) e(18, t, "d");
	[
		[15, 14],
		[14, 15],
		[13, 16],
		[21, 14],
		[22, 15],
		[23, 16]
	].forEach(([t, n]) => e(t, n, "d"));
	for (let t = 12; t <= 24; t++) e(t, 2, "t"), e(t, 12, "t"), e(t, 13, "D");
	for (let t = 3; t <= 11; t++) e(12, t, "t"), e(24, t, "t");
}
function ee(e, r) {
	t.forEach((t, i) => {
		[...i === 6 && r ? n : t].forEach((t, n) => {
			t !== "." && e(a + n, o + i, t);
		});
	});
}
function p(e) {
	[
		[37, 12],
		[38, 12],
		[37, 13]
	].forEach(([t, n]) => e(t, n, "K"));
	for (let t = 37; t <= 39; t++) for (let n = 14; n <= 15; n++) e(t, n, "p");
	e(37, 14, "R"), e(39, 14, "B"), e(38, 15, "Y"), e(39, 15, "G");
}
function m(e, t, n, r) {
	let i = Math.min(13, Math.max(7, t + 2)), a = n % 2;
	e(26, i + 1, "K"), e(25, i, "K"), e(25, i + 1, "K"), e(24, i - 1, "H"), e(23 - a, i - 2, r);
}
function h(e) {
	e.setAttribute("viewBox", "0 0 40 22"), e.setAttribute("shape-rendering", "crispEdges");
	let t = matchMedia("(prefers-reduced-motion: reduce)").matches, n = s.an * s.al, r = d["a-pdf"], a = 0, o = 0, l = 0, u = null;
	function h() {
		let a = [], u = (e, t, n) => a.push(`<rect x="${e}" y="${t}" width="1.02" height="1.02" fill="${i[n]}"/>`);
		f(u);
		for (let e = 0; e < c.al; e++) for (let t = 0; t < c.an; t++) u(c.x + t, c.y + e, r.origen((t + .5) / c.an, (e + .5) / c.al));
		for (let e = 0; e < n; e++) {
			let t = e % s.an, n = Math.floor(e / s.an), i = e < o ? r.destino((t + .5) / s.an, (n + .5) / s.al) : (t + n) % 4 ? "c" : "x";
			u(s.x + t, s.y + n, i);
		}
		let d = Math.min(n - 1, o), h = Math.floor(d / s.an), g = r.destino((d % s.an + .5) / s.an, (h + .5) / s.al);
		ee(u, l % 14 == 6), p(u), m(u, s.y + h, t ? 0 : l, g), e.innerHTML = a.join("");
	}
	function g() {
		l++, o < a && (o = Math.min(a, o + Math.max(1, Math.ceil((a - o) * .25)))), h();
	}
	return {
		iniciar(e) {
			r = d[e] || d["a-pdf"], l = 0, a = 0, o = 0, h(), !t && !u && (u = setInterval(g, 150));
		},
		avance(e) {
			a = Math.round(Math.min(100, Math.max(0, e)) / 100 * n), t && (o = a, h());
		},
		detener() {
			clearInterval(u), u = null;
		}
	};
}
// js/herramientas/fuente/zip.js
var g = (/* @__PURE__ */ new Uint32Array(256)).map((e, t) => {
	let n = t;
	for (let e = 0; e < 8; e++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1;
	return n >>> 0;
});
function te(e) {
	let t = 0xffffffff;
	for (let n = 0; n < e.length; n++) t = g[(t ^ e[n]) & 255] ^ t >>> 8;
	return (t ^ 0xffffffff) >>> 0;
}
async function ne(e) {
	let t = /* @__PURE__ */ new Date(), n = t.getHours() << 11 | t.getMinutes() << 5 | t.getSeconds() >> 1, r = t.getFullYear() - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate(), i = [], a = [], o = 0;
	for (let { nombre: t, blob: s } of e) {
		let e = new Uint8Array(await s.arrayBuffer()), c = new TextEncoder().encode(t), l = te(e), u = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(30));
		u.setUint32(0, 67324752, !0), u.setUint16(4, 20, !0), u.setUint16(6, 2048, !0), u.setUint16(8, 0, !0), u.setUint16(10, n, !0), u.setUint16(12, r, !0), u.setUint32(14, l, !0), u.setUint32(18, e.length, !0), u.setUint32(22, e.length, !0), u.setUint16(26, c.length, !0), i.push(u, c, e);
		let d = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(46));
		d.setUint32(0, 33639248, !0), d.setUint16(4, 20, !0), d.setUint16(6, 20, !0), d.setUint16(8, 2048, !0), d.setUint16(12, n, !0), d.setUint16(14, r, !0), d.setUint32(16, l, !0), d.setUint32(20, e.length, !0), d.setUint32(24, e.length, !0), d.setUint16(28, c.length, !0), d.setUint32(42, o, !0), a.push(d, c), o += 30 + c.length + e.length;
	}
	let s = a.reduce((e, t) => e + t.byteLength, 0), c = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(22));
	return c.setUint32(0, 0x6054b50, !0), c.setUint16(8, e.length, !0), c.setUint16(10, e.length, !0), c.setUint32(12, s, !0), c.setUint32(16, o, !0), new Blob([
		...i,
		...a,
		c
	], { type: "application/zip" });
}
// js/herramientas/fuente/imagen-pdf.js
var _ = 1048576, v = class extends Error {}, y = Object.freeze({
	imagen: 30 * _,
	imagenes: 30,
	total: 150 * _,
	megapixeles: 5e7,
	pdf: 30 * _,
	paginas: 50,
	lado: 4096
}), re = {
	a4: [595.28, 841.89],
	carta: [612, 792]
}, ie = {
	ninguno: 0,
	pequeno: 18,
	normal: 36
}, b = 2600, x = "construccionunal:imagen-pdf", ae = {
	modo: ["a-pdf", "a-img"],
	hoja: [
		"a4",
		"carta",
		"imagen"
	],
	margen: [
		"ninguno",
		"pequeno",
		"normal"
	],
	formato: ["png", "jpg"],
	ppp: ["150", "300"]
}, S = (e) => document.querySelector(e), C = S("#imagen-pdf"), w = S("#conv-zona"), T = S("#conv-archivos"), oe = S("#conv-zona-titulo"), se = S("#conv-zona-sub"), E = S("#conv-lista"), D = S("#conv-vacio"), O = S("#conv-registro"), k = S("#conv-boton"), ce = S("#conv-boton-texto"), A = S("#conv-progreso"), j = S("#conv-descargar"), le = S("#conv-descargar-nombre"), M = S("#conv-galeria"), N = S("#conv-nombre"), ue = S("#conv-sufijo"), de = S("#conv-ventana-nombre"), P = S("#conv-dialogo"), fe = S("#conv-dialogo-titulo"), pe = S("#conv-dialogo-texto"), me = S("#conv-dialogo-relleno"), he = {
	hoja: S("#conv-hoja"),
	margen: S("#conv-margen"),
	formato: S("#conv-formato"),
	ppp: S("#conv-ppp")
}, F = h(S("#conv-escena")), I = [], L = null, ge = 1, R = !1, z = [], B = null, V = {
	"a-pdf": "imagenes",
	"a-img": "paginas"
};
function _e() {
	let e = {
		modo: "a-pdf",
		hoja: "a4",
		margen: "pequeno",
		formato: "png",
		ppp: "150"
	};
	try {
		let t = JSON.parse(localStorage.getItem(x) || "{}");
		for (let n of Object.keys(e)) ae[n].includes(t?.[n]) && (e[n] = t[n]);
	} catch {}
	return e;
}
var H = _e();
function ve() {
	try {
		localStorage.setItem(x, JSON.stringify(H));
	} catch {}
}
var U = (e) => e < _ ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / _).toFixed(1)} MB`, W = (e) => new Promise((t) => setTimeout(t, e)), ye = (e, t = 28) => e.length > t ? e.slice(0, t - 1) + "…" : e, be = () => H.modo === "a-pdf" ? "imagenes" : "paginas", G = (e) => e.normalize("NFC").replace(/\.(pdf|png|jpe?g|webp|zip)$/i, "").replace(/[^\p{L}\p{N} ._-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 80) || be(), xe = (e, t, n) => new Promise((r, i) => e.toBlob((e) => e ? r(e) : i(/* @__PURE__ */ Error("canvas")), t, n));
function K(e, t = "") {
	let n = document.createElement("p");
	for (t && (n.className = `unir__${t}`), n.textContent = e, O.append(n); O.children.length > 40;) O.firstElementChild.remove();
	O.scrollTop = O.scrollHeight;
}
function Se(e, t, n, r) {
	let i = [...t].map((e) => e.charCodeAt(0));
	for (let t = Math.max(0, n); t <= Math.min(e.length, r) - i.length; t++) {
		let n = 0;
		for (; n < i.length && e[t + n] === i[n];) n++;
		if (n === i.length) return t;
	}
	return -1;
}
function Ce(e) {
	return e[0] === 255 && e[1] === 216 && e[2] === 255 ? "jpg" : [
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	].every((t, n) => e[n] === t) ? "png" : String.fromCharCode(...e.subarray(0, 4)) === "RIFF" && String.fromCharCode(...e.subarray(8, 12)) === "WEBP" ? "webp" : null;
}
function we(e, t) {
	let n = new DataView(e.buffer, e.byteOffset, e.byteLength);
	if (t === "png") return e.length > 24 ? [n.getUint32(16), n.getUint32(20)] : null;
	if (t === "webp") {
		let t = String.fromCharCode(...e.subarray(12, 16));
		if (t === "VP8X" && e.length > 30) return [1 + (e[24] | e[25] << 8 | e[26] << 16), 1 + (e[27] | e[28] << 8 | e[29] << 16)];
		if (t === "VP8 " && e.length > 30) return [n.getUint16(26, !0) & 16383, n.getUint16(28, !0) & 16383];
		if (t === "VP8L" && e.length > 25) {
			let e = n.getUint32(21, !0);
			return [1 + (e & 16383), 1 + (e >> 14 & 16383)];
		}
		return null;
	}
	let r = 2;
	for (; r + 9 < e.length;) {
		if (e[r] !== 255) return null;
		let t = e[r + 1];
		if (t === 255) r++;
		else {
			if (t >= 192 && t <= 207 && t !== 196 && t !== 200 && t !== 204) return [n.getUint16(r + 7), n.getUint16(r + 5)];
			r += t === 216 || t >= 208 && t <= 215 ? 2 : 2 + n.getUint16(r + 2);
		}
	}
	return null;
}
async function Te(e) {
	if (!(e instanceof File)) throw new v("no es un archivo");
	if (e.size === 0) throw new v("está vacío");
	if (e.size > y.imagen) throw new v(`pesa ${U(e.size)} (máximo 30 MB)`);
	if (I.length >= y.imagenes) throw new v("ya hay 30 imágenes en la lista");
	if (I.reduce((e, t) => e + t.archivo.size, 0) + e.size > y.total) throw new v("se pasaría de 150 MB en total");
	let t = new Uint8Array(await e.arrayBuffer()), n = Ce(t);
	if (!n) throw new v("no es una imagen JPG, PNG o WebP real");
	let r = we(t, n);
	if (!r || r[0] < 1 || r[1] < 1) throw new v("la imagen está dañada");
	if (r[0] * r[1] > y.megapixeles) throw new v(`es demasiado grande (${Math.round(r[0] * r[1] / 1e6)} MP, máximo 50)`);
	let i;
	try {
		i = await createImageBitmap(e);
	} catch {
		throw new v("no se pudo abrir la imagen");
	}
	let { width: a, height: o } = i;
	return i.close(), {
		tipo: n,
		ancho: a,
		alto: o
	};
}
async function Ee() {
	if (!B) {
		let [e, t] = await Promise.all([import("./c-pdf-BjYgXHLi.js"), import("./c-pdf.worker.min-B6vSV1nb.js")]);
		e.GlobalWorkerOptions.workerSrc = t.default, B = e;
	}
	return B;
}
async function De(e) {
	if (!(e instanceof File)) throw new v("no es un archivo");
	if (e.size === 0) throw new v("está vacío");
	if (e.size > y.pdf) throw new v(`pesa ${U(e.size)} (máximo 30 MB)`);
	let t = new Uint8Array(await e.arrayBuffer()), n = Se(t, "%PDF-", 0, 1024), r = n >= 0 ? String.fromCharCode(t[n + 5], t[n + 6]) : "";
	if (n < 0 || !/^[12]\.$/.test(r)) throw new v("no es un PDF real (su contenido no empieza como PDF)");
	if (Se(t, "%%EOF", t.length - 2048, t.length) < 0) throw new v("está incompleto o dañado (no tiene fin de PDF)");
	let i = await Ee(), a;
	try {
		a = await i.getDocument({
			data: t,
			enableXfa: !1,
			disableAutoFetch: !0,
			disableStream: !0
		}).promise;
	} catch (e) {
		throw e?.name === "PasswordException" ? new v("tiene contraseña: quítasela primero") : new v("no se pudo leer como PDF");
	}
	if (a.numPages < 1) throw a.destroy(), new v("no tiene páginas");
	if (a.numPages > y.paginas) throw a.destroy(), new v(`tiene ${a.numPages} páginas (máximo ${y.paginas})`);
	return a;
}
async function Oe(e) {
	if (R) return;
	let t = [...e];
	if (t.length) {
		if (R = !0, Y(), Q(), H.modo === "a-pdf") for (let e of t) {
			let t = e.name.slice(0, 120);
			try {
				let { tipo: n, ancho: r, alto: i } = await Te(e);
				I.push({
					id: ge++,
					nombre: t,
					archivo: e,
					tipo: n,
					ancho: r,
					alto: i,
					miniatura: URL.createObjectURL(e)
				}), K(`✓ ${t} · ${r}×${i} · ${U(e.size)}`, "ok");
			} catch (e) {
				K(`✗ ${t}: ${e instanceof v ? e.message : "no se pudo abrir la imagen"}`, "mal");
			}
		}
		else {
			let e = t[0], n = e.name.slice(0, 120);
			t.length > 1 && K("Este modo convierte un PDF a la vez: se toma el primero", "dim"), B || K("Cargando el lector de PDF (solo la primera vez)…", "dim");
			try {
				let t = await De(e);
				ke(), L = {
					nombre: n,
					tamano: e.size,
					paginas: t.numPages,
					doc: t
				}, V["a-img"] = N.value = G(n), K(`✓ ${n} · ${t.numPages} pág. · ${U(e.size)}`, "ok");
			} catch (e) {
				K(`✗ ${n}: ${e instanceof v ? e.message : "no se pudo leer como PDF"}`, "mal");
			}
		}
		R = !1, J();
	}
}
function ke() {
	L?.doc.destroy(), L = null;
}
T.addEventListener("change", () => {
	Oe(T.files), T.value = "";
}), ["dragenter", "dragover"].forEach((e) => w.addEventListener(e, (e) => {
	e.preventDefault(), w.classList.add("unir__zona--encima");
})), ["dragleave", "drop"].forEach((e) => w.addEventListener(e, (e) => {
	e.preventDefault(), w.classList.remove("unir__zona--encima");
})), w.addEventListener("drop", (e) => Oe(e.dataTransfer?.files || [])), ["dragover", "drop"].forEach((e) => addEventListener(e, (e) => {
	w.contains(e.target) || e.preventDefault();
}));
function q(e, t, n, r) {
	let i = document.createElement("button");
	return i.type = "button", i.dataset.accion = e, i.textContent = t, i.setAttribute("aria-label", n), i.disabled = r, i;
}
function Ae(e, t, n, r, i, a) {
	let o = document.createElement("li");
	o.className = "unir__item conv__item", o.dataset.id = e;
	let s = document.createElement("span");
	s.className = "unir__num", s.textContent = t;
	let c = document.createElement("span");
	if (c.className = "conv__mini", i) {
		let e = document.createElement("img");
		e.src = i, e.alt = "", e.loading = "lazy", e.decoding = "async", c.append(e);
	} else c.textContent = "PDF";
	let l = document.createElement("span");
	l.className = "unir__info";
	let u = document.createElement("span");
	u.className = "unir__archivo", u.textContent = n, u.title = n;
	let d = document.createElement("span");
	d.className = "unir__detalle", d.textContent = r, l.append(u, d);
	let f = document.createElement("span");
	return f.className = "unir__mover", f.append(...a), o.append(s, c, l, f), o;
}
function J() {
	H.modo === "a-pdf" ? (E.replaceChildren(...I.map((e, t) => Ae(e.id, String(t + 1).padStart(2, "0"), e.nombre, `${e.ancho}×${e.alto} · ${U(e.archivo.size)}`, e.miniatura, [
		q("subir", "↑", `Subir: ${e.nombre}`, t === 0),
		q("bajar", "↓", `Bajar: ${e.nombre}`, t === I.length - 1),
		q("quitar", "×", `Quitar: ${e.nombre}`, !1)
	]))), D.textContent = "Aún no hay imágenes. Cada imagen será una página, en el orden de la lista.", D.hidden = I.length > 0) : (E.replaceChildren(...L ? [Ae("pdf", "01", L.nombre, `${L.paginas} pág. · ${U(L.tamano)}`, null, [q("quitar", "×", `Quitar: ${L.nombre}`, !1)])] : []), D.textContent = "Aún no hay PDF. Cada página saldrá como una imagen.", D.hidden = !!L), Y();
}
function Y() {
	H.modo === "a-pdf" ? (k.disabled = R || I.length < 1, ce.textContent = I.length ? `Crear PDF · ${I.length} pág.` : "Crear PDF") : (k.disabled = R || !L, ce.textContent = L ? `Sacar ${L.paginas} ${L.paginas === 1 ? "imagen" : "imágenes"} ${H.formato.toUpperCase()}` : "Convertir a imagen");
}
E.addEventListener("click", (e) => {
	let t = e.target.closest("button[data-accion]");
	if (!t || R) return;
	let n = t.dataset.accion;
	if (Q(), H.modo === "a-img") {
		ke(), J(), T.focus();
		return;
	}
	let r = Number(t.closest("li").dataset.id), i = I.findIndex((e) => e.id === r);
	if (i < 0) return;
	if (n === "quitar") URL.revokeObjectURL(I.splice(i, 1)[0].miniatura);
	else {
		let e = n === "subir" ? i - 1 : i + 1;
		if (e < 0 || e >= I.length) return;
		[I[i], I[e]] = [I[e], I[i]];
	}
	J();
	let a = n === "quitar" ? E.children[Math.min(i, I.length - 1)] : E.querySelector(`[data-id="${r}"]`);
	(a?.querySelector(`[data-accion="${n}"]:not(:disabled)`) || a?.querySelector("button:not(:disabled)") || T).focus();
});
function X() {
	let e = H.modo === "a-pdf";
	C.querySelectorAll("input[name=\"conv-modo\"]").forEach((e) => {
		e.checked = e.value === H.modo;
	}), C.querySelectorAll("[data-para]").forEach((e) => {
		e.hidden = e.dataset.para !== H.modo;
	}), T.accept = e ? "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" : "application/pdf,.pdf", T.multiple = e, oe.textContent = e ? "Arrastra tus imágenes aquí" : "Arrastra tu PDF aquí", se.replaceChildren("o ", Object.assign(document.createElement("u"), { textContent: e ? "elige imágenes" : "elige un PDF" }), e ? " · JPG, PNG o WebP · hasta 30, máx. 30 MB cada una" : " · máx. 30 MB y 50 páginas"), de.textContent = e ? "Imagen a PDF" : "PDF a imagen", ue.textContent = e ? ".pdf" : `-01.${H.formato}`, N.parentElement.classList.toggle("conv__nombre-campo--largo", !e), N.value = V[H.modo], J();
}
C.querySelectorAll("input[name=\"conv-modo\"]").forEach((e) => e.addEventListener("change", () => {
	e.checked && !R && (H.modo = e.value, ve(), Q(), X(), K(`› modo ${H.modo === "a-pdf" ? "imagen → pdf" : "pdf → imagen"}`, "dim"));
}));
for (let [e, t] of Object.entries(he)) t.value = H[e], t.addEventListener("change", () => {
	ae[e].includes(t.value) && (H[e] = t.value, ve(), Q(), e === "formato" && (ue.textContent = `-01.${H.formato}`), Y());
});
function Z(e, t) {
	pe.textContent = e, me.style.transform = `scaleX(${t / 100})`, A.value = t, F.avance(t);
}
function je() {
	fe.textContent = H.modo === "a-pdf" ? "Pintando tu PDF…" : "Pintando tus imágenes…", F.iniciar(H.modo), Z("preparando", 2), P.showModal();
}
async function Me() {
	P.classList.add("unir__dialogo--saliendo"), await W(matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 200), P.close(), P.classList.remove("unir__dialogo--saliendo"), F.detener();
}
P.addEventListener("cancel", (e) => {
	R && e.preventDefault();
});
function Q() {
	z.forEach((e) => URL.revokeObjectURL(e)), z = [], j.hidden = !0, j.removeAttribute("href"), M.replaceChildren(), M.hidden = !0;
}
function $(e, t) {
	let n = URL.createObjectURL(e);
	z.push(n), j.href = n, j.download = t, le.textContent = t, j.hidden = !1;
}
async function Ne(t) {
	let n = await e.create(), r = ie[H.margen];
	for (let [e, t] of I.entries()) {
		Z(`pintando ${ye(t.nombre)}  (${e + 1}/${I.length})`, 5 + Math.round(e / I.length * 75));
		let i = await createImageBitmap(t.archivo), a = Math.min(1, y.lado / Math.max(i.width, i.height)), o = Math.max(1, Math.round(i.width * a)), s = Math.max(1, Math.round(i.height * a)), c = document.createElement("canvas");
		c.width = o, c.height = s;
		let l = c.getContext("2d"), u = t.tipo === "png";
		u || (l.fillStyle = "#fff", l.fillRect(0, 0, o, s)), l.drawImage(i, 0, 0, o, s), i.close();
		let d = await xe(c, u ? "image/png" : "image/jpeg", .92);
		c.width = c.height = 0;
		let f = new Uint8Array(await d.arrayBuffer()), ee = u ? await n.embedPng(f) : await n.embedJpg(f), p, m, h, g;
		if (H.hoja === "imagen") h = o * .75, g = s * .75, p = h + r * 2, m = g + r * 2;
		else {
			[p, m] = re[H.hoja], o > s && ([p, m] = [m, p]);
			let e = Math.min((p - r * 2) / o, (m - r * 2) / s);
			h = o * e, g = s * e;
		}
		n.addPage([p, m]).drawImage(ee, {
			x: (p - h) / 2,
			y: (m - g) / 2,
			width: h,
			height: g
		}), await new Promise(requestAnimationFrame), await W(Math.max(0, b * .5 / I.length - 60));
	}
	n.setTitle(t), n.setProducer("Construcción UNAL · Imagen a PDF"), n.setCreator("Construcción UNAL Medellín · Herramientas"), Z("barnizando el PDF", 84);
	let i = await n.save({ useObjectStreams: !0 });
	Z("verificando el resultado", 92);
	let a = await e.load(i, { updateMetadata: !1 });
	if (String.fromCharCode(...i.subarray(0, 5)) !== "%PDF-" || a.getPageCount() !== I.length) throw Error("verificación");
	return {
		blob: new Blob([i], { type: "application/pdf" }),
		resumen: `${I.length} pág. · ${U(i.length)}`
	};
}
async function Pe(e) {
	let { AnnotationMode: t } = B, n = H.formato === "jpg" ? "image/jpeg" : "image/png", r = [];
	for (let i = 1; i <= L.paginas; i++) {
		Z(`pintando página ${i} de ${L.paginas}`, 5 + Math.round((i - 1) / L.paginas * 75));
		let a = await L.doc.getPage(i), o = Number(H.ppp) / 72, s = a.getViewport({ scale: 1 }), c = Math.max(s.width, s.height) * o;
		c > y.lado && (o *= y.lado / c);
		let l = a.getViewport({ scale: o }), u = document.createElement("canvas");
		u.width = Math.max(1, Math.floor(l.width)), u.height = Math.max(1, Math.floor(l.height)), await a.render({
			canvas: u,
			viewport: l,
			annotationMode: t.ENABLE,
			background: "#ffffff"
		}).promise;
		let d = await xe(u, n, .9);
		u.width = u.height = 0, a.cleanup(), r.push({
			nombre: `${e}-${String(i).padStart(2, "0")}.${H.formato}`,
			blob: d
		}), await W(Math.max(0, b * .5 / L.paginas - 60));
	}
	let i = r.reduce((e, t) => e + t.blob.size, 0);
	return {
		salidas: r,
		resumen: `${r.length} ${r.length === 1 ? "imagen" : "imágenes"} · ${U(i)}`
	};
}
function Fe(e) {
	M.replaceChildren(...e.map((e, t) => {
		let n = URL.createObjectURL(e.blob);
		z.push(n);
		let r = document.createElement("a");
		r.className = "conv__pagina", r.href = n, r.download = e.nombre, r.setAttribute("aria-label", `Descargar página ${t + 1}: ${e.nombre}`);
		let i = document.createElement("img");
		i.src = n, i.alt = "", i.loading = "lazy", i.decoding = "async";
		let a = document.createElement("span");
		return a.textContent = `pág. ${t + 1}`, r.append(i, a), r;
	})), M.hidden = !1;
}
k.addEventListener("click", async () => {
	if (R || (H.modo === "a-pdf" ? !I.length : !L)) return;
	R = !0, Y(), Q(), A.hidden = !1, A.value = 0;
	let e = G(N.value);
	V[H.modo] = N.value = e;
	let t = H.modo === "a-pdf";
	K(t ? `› pintar ${I.length} ${I.length === 1 ? "imagen" : "imágenes"} en un PDF` : `› pintar ${L.paginas} pág. como ${H.formato.toUpperCase()} a ${H.ppp} ppp`, "dim");
	let n = performance.now();
	je(), await W(350);
	let r = !1;
	try {
		let i, a;
		if (t) {
			let t = await Ne(e);
			a = `${e}.pdf`, $(t.blob, a), i = t.resumen;
		} else {
			let t = await Pe(e);
			t.salidas.length === 1 ? (a = t.salidas[0].nombre, $(t.salidas[0].blob, a)) : (Z("empacando el .zip", 88), a = `${e}.zip`, $(await ne(t.salidas), a)), Fe(t.salidas), i = t.resumen;
		}
		let o = b - (performance.now() - n);
		o > 0 && await W(o), Z("listo ✓ obra terminada", 100), await W(650), r = !0, K(`✓ listo: ${a} · ${i}`, "ok");
	} catch {
		Q(), K(t ? "✗ no se pudo crear el PDF. Prueba con menos imágenes o más pequeñas." : "✗ no se pudo convertir el PDF. Prueba con menos resolución o revisa que el archivo no esté dañado.", "mal");
	} finally {
		R = !1, P.open && await Me(), r && j.focus(), setTimeout(() => {
			A.hidden = !0;
		}, 600), Y();
	}
}), N.addEventListener("input", () => {
	V[H.modo] = N.value, Q();
}), N.addEventListener("blur", () => {
	V[H.modo] = N.value = G(N.value);
}), X(), K("Listo. Los archivos no salen de este dispositivo.", "dim");
