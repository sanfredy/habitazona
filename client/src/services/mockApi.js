const wait = (ms) => new Promise(res => setTimeout(res, ms));

export function generarPublicaciones(size = 500) {
  const zonas = ["Suba","Chapinero","Teusaquillo","Usaquén","Kennedy","Engativá","Usme","Chía","Soacha"];
  const tipos = ["Habitación","Apartamento","Estudio"];
  const base = [];
  for (let i = 0; i < size; i++) {
    const z = zonas[i % zonas.length];
    const t = tipos[i % tipos.length];
    base.push({
      _id: String(i + 1),
      titulo: `${t} en ${z} #${i + 1}`,
      precio: 400000 + (i % 20) * 50000,
      tipo: t,
      zona: z,
      descripcion: "Inmueble de ejemplo con servicios y buena ubicación.",
      fotos: [],
      contacto: { telefono:"3000000000", email:"demo@x.com", nombre:"Contacto" },
      destacado: i % 9 === 0
    });
  }
  return base;
}

/**
 * GET /publicaciones con filtros básicos y paginación
 * params: { page, pageSize, zona, minPrecio, maxPrecio, tipo }
 */
export async function fetchPublicaciones(params = {}) {
  const { page = 1, pageSize = 24, zona = "", minPrecio = 0, maxPrecio = Infinity, tipo = "" } = params;
  await wait(450);

  if (!globalThis.__PUB_CACHE__) {
    globalThis.__PUB_CACHE__ = generarPublicaciones(500);
  }
  let data = globalThis.__PUB_CACHE__;

  if (zona) data = data.filter(p => p.zona === zona);
  if (Number.isFinite(minPrecio)) data = data.filter(p => p.precio >= minPrecio);
  if (Number.isFinite(maxPrecio) && maxPrecio !== Infinity) data = data.filter(p => p.precio <= maxPrecio);
  if (tipo) data = data.filter(p => p.tipo === tipo);

  const total = data.length;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const items = data.slice(start, end);

  return { items, total, page, pageSize };
}
