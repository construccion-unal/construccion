/* Cada herramienta carga su código la primera vez que se abre: la página no baja todo de golpe. */
(() => {
  const base = document.currentScript.src.replace(/cargar\.js.*$/, '');
  const cargadas = new Set();
  const cargar = {
    corone: () => new Promise((ok, mal) => {
      const s = document.createElement('script');
      s.src = `${base}corone.js`; s.onload = ok; s.onerror = mal;
      document.body.append(s);
    }),
    papa: () => import(`${base}papa.js`),
    'unir-pdf': () => import(`${base}dist/unir-pdf.js`),
    'imagen-pdf': () => import(`${base}dist/imagen-pdf.js`),
  };
  function alAbrir(d) {
    const id = d.dataset.herramienta;
    if (!d.open || cargadas.has(id)) return;
    cargadas.add(id);
    cargar[id]?.().catch(() => cargadas.delete(id));
  }
  document.querySelectorAll('details.herramienta').forEach((d) => d.addEventListener('toggle', () => alAbrir(d)));
  // Enlaces directos (herramientas.html#unir-pdf) abren su tarjeta
  function desdeHash() {
    const d = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (d instanceof HTMLDetailsElement && d.classList.contains('herramienta')) { d.open = true; alAbrir(d); }
  }
  addEventListener('hashchange', desdeHash);
  desdeHash();
})();
