/**
 * ============================================================
 *  BLACK CHELADAS · DATOS DE LA TIENDA (único archivo a editar)
 * ============================================================
 *
 *  Cómo editar (sin tocar el diseño):
 *
 *  - WhatsApp:  cambia `whatsapp` (solo números, con código de país, sin + ni espacios).
 *  - Redes:     escribe la URL completa en `redes.instagram`, `redes.tiktok`
 *               o `redes.facebook`. Si queda vacío ("") NO se muestra.
 *  - Precios:   cambia `precio` de cada producto en `productos`. El "ahorro"
 *               se calcula solo: unidades × precio del sobre − precio.
 *  - Sabores:   `disponible: true` lo vende; `disponible: false` lo muestra como
 *               "Próximamente" y sin botón de compra.
 *               Al poner Maracuyá en `disponible: true`, la caja Mixta pasa sola
 *               a repartirse 2+2+2 (caja de 6) y 8+8+8 (caja de 24).
 *  - Mixta:     reparto a partes iguales entre los sabores disponibles
 *               (se calcula; no hay que escribir nada).
 *  - Para añadir un producto: copia un bloque de `productos` y cambia el `id`.
 *    `sabores` puede incluir los ids de sabor y "mixta".
 *
 *  Los precios están en dólares (USD). Se muestran como $5,50.
 */

export interface Sabor {
  id: string;
  nombre: string;
  color: string;
  disponible: boolean;
  desc?: string;
}

export interface Producto {
  id: string;
  nombre: string;
  unidades: number;
  precio: number;
  /** ids de sabor; "mixta" = reparto a partes iguales entre sabores disponibles */
  sabores: string[];
}

export const tienda = {
  nombre: 'Black Cheladas',
  eslogan: 'Tu michelada lista en un sobre',
  whatsapp: '593995446617',
  ciudad: 'Manta, Manabí, Ecuador',
  /** URL pública (se usa también en config.yaml → site) */
  url: 'https://blackcheladas.vercel.app',

  // Si el valor está vacío, la red NO se muestra en la web.
  redes: {
    instagram: '',
    tiktok: '',
    facebook: '',
  },

  sabores: [
    {
      id: 'tomate',
      nombre: 'Tomate',
      color: '#D11718',
      disponible: true,
      desc: 'Michelada roja estilo clamato',
    },
    {
      id: 'pepino',
      nombre: 'Pepino',
      color: '#4CB26B',
      disponible: true,
      desc: 'Michelada fresca de pepino',
    },
    {
      id: 'maracuya',
      nombre: 'Maracuyá',
      color: '#E89604',
      disponible: true,
      desc: 'Michelada tropical de maracuyá',
    },
  ] as Sabor[],

  productos: [
    { id: 'sobre', nombre: 'Sobre individual', unidades: 1, precio: 1.0, sabores: ['tomate', 'pepino', 'maracuya'] },
    { id: 'caja6', nombre: 'Caja de 6', unidades: 6, precio: 5.5, sabores: ['tomate', 'pepino', 'maracuya', 'mixta'] },
    { id: 'caja24', nombre: 'Caja de 24', unidades: 24, precio: 20.0, sabores: ['tomate', 'pepino', 'maracuya', 'mixta'] },
  ] as Producto[],

  avisoCorto: 'Producto sin alcohol · solo mayores de 18 años',
  avisoLargo: 'Producto sin alcohol. Las micheladas se preparan con cerveza: solo para mayores de 18 años. Disfruta con responsabilidad.',
};

export type Tienda = typeof tienda;

// ---------- Cálculos derivados (no editar) ----------

export const saboresDisponibles = tienda.sabores.filter((s) => s.disponible);
export const saboresProximos = tienda.sabores.filter((s) => !s.disponible);

/** Precio de un sobre individual (base para calcular el ahorro). */
const precioSobre = tienda.productos.find((p) => p.unidades === 1)?.precio ?? 0;

export const ahorro = (p: Producto): number => Math.max(0, Math.round((p.unidades * precioSobre - p.precio) * 100) / 100);

/** Reparto de la Mixta a partes iguales entre sabores disponibles. */
export const repartoMixta = (p: Producto): { sabor: Sabor; cantidad: number }[] => {
  const n = saboresDisponibles.length || 1;
  return saboresDisponibles.map((sabor, i) => ({
    sabor,
    // si no divide exacto, el resto va a los primeros sabores
    cantidad: Math.floor(p.unidades / n) + (i < p.unidades % n ? 1 : 0),
  }));
};

export const textoMixta = (p: Producto): string => {
  const r = repartoMixta(p);
  return `${r.map((x) => x.cantidad).join('+')}`;
};

/** "3 Tomate + 3 Pepino" */
export const detalleMixta = (p: Producto): string =>
  repartoMixta(p)
    .map((x) => `${x.cantidad} ${x.sabor.nombre}`)
    .join(' + ');

/** $5,50 */
export const dinero = (n: number): string => '$' + n.toFixed(2).replace('.', ',');

/** Sabores comprables de un producto, con la Mixta ya resuelta (oculta Mixta si solo hay 1 sabor disponible). */
export interface OpcionSabor {
  id: string;
  nombre: string;
  color: string;
  detalle?: string;
}

export const opcionesDe = (p: Producto): OpcionSabor[] => {
  const out: OpcionSabor[] = [];
  for (const id of p.sabores) {
    if (id === 'mixta') {
      if (saboresDisponibles.length > 1) {
        out.push({ id: 'mixta', nombre: 'Mixta', color: '#751521', detalle: detalleMixta(p) });
      }
      continue;
    }
    const s = tienda.sabores.find((x) => x.id === id);
    if (s && s.disponible) out.push({ id: s.id, nombre: s.nombre, color: s.color });
  }
  return out;
};

/** Datos mínimos que necesita el carrito en el navegador (se serializan a la página). */
export const datosCliente = {
  whatsapp: tienda.whatsapp,
  avisoCorto: tienda.avisoCorto,
  productos: tienda.productos.map((p) => ({
    id: p.id,
    nombre: p.nombre,
    unidades: p.unidades,
    precio: p.precio,
    opciones: opcionesDe(p),
  })),
};

// ---------- Preguntas frecuentes ----------
/**
 * Cómo editarlas: cada pregunta es { p: pregunta, r: respuesta } y se muestran
 * en este orden en la sección "Preguntas frecuentes" (y en el SEO de Google).
 * Para añadir una, copia una línea y cambia el texto; para quitarla, bórrala.
 * La respuesta sobre las cajas calcula el ahorro sola con los precios de `productos`.
 */
const ahorroDe = (id: string): string => {
  const prod = tienda.productos.find((x) => x.id === id);
  return prod ? dinero(ahorro(prod)) : dinero(0);
};

export const preguntas: { p: string; r: string }[] = [
  {
    p: '¿Las bases tienen alcohol?',
    r: 'No. Black Cheladas es una base sin alcohol: la michelada se completa con tu cerveza favorita, así que es solo para mayores de 18 años.',
  },
  {
    p: '¿Cómo preparo mi michelada?',
    r: 'Llena tu vaso con hielo, echa el sobre de 50 ml, completa con tu cerveza bien fría (330 ml) y mezcla. Un sobre rinde una michelada.',
  },
  {
    p: '¿Cómo los guardo?',
    r: 'Refrigerados entre 4 °C y 8 °C. No los congeles. Revisa la fecha de vencimiento impresa en el sobre.',
  },
  {
    p: '¿Hacen entregas?',
    r: 'Sí, entregamos a domicilio en Manta y también puedes retirar tu pedido. El costo del envío y el punto de retiro se confirman por WhatsApp según tu sector.',
  },
  {
    p: '¿Cómo pago?',
    r: 'En efectivo o por transferencia. Lo coordinamos por WhatsApp al confirmar tu pedido.',
  },
  {
    p: '¿Cuál me conviene para una reunión?',
    r: `Mientras más grande la caja, menos pagas por sobre: la caja de 6 te ahorra ${ahorroDe('caja6')} y la de 24, ${ahorroDe('caja24')}. Para pedidos más grandes, escríbenos por WhatsApp.`,
  },
  {
    p: '¿Qué sabores tienen?',
    r: 'Tomate, Pepino y Maracuyá. La caja Mixta trae los tres sabores por partes iguales.',
  },
];
