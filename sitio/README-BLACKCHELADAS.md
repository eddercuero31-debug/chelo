# Black Cheladas · web

Sitio estático de una sola página (Astro 7 + Tailwind 4, sobre la plantilla AstroWind). El carrito funciona en el navegador y termina en WhatsApp. Sin backend ni base de datos.

## Instalar y desarrollar

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera /dist (estático)
npm run preview   # sirve /dist
npx astro check   # comprobación de tipos
```

Requiere Node 22.22.3 o superior (ver `engines` en `package.json`). Las fuentes (Montserrat y Lilita One) se descargan de Fontsource durante el build y quedan auto-hospedadas.

## Dónde se edita

Todo lo comercial está en **`src/data/tienda.ts`** (el archivo tiene instrucciones arriba):

- WhatsApp (`whatsapp`), ciudad, redes (`redes`: si están vacías no se muestran).
- Precios y presentaciones (`productos`). El "ahorro" se calcula solo.
- Sabores (`sabores`): `disponible: true/false`. Al activar Maracuyá, la Mixta pasa sola a 2+2+2 y 8+8+8.

Otros archivos útiles:

- Textos de misión/visión: `src/components/widgets/MisionVision.astro`.
- Aviso de consumo responsable: `src/data/tienda.ts` (`avisoLargo`, `avisoCorto`).
- Colores y tipografías: `src/assets/styles/tailwind.css` (bloque `@theme`) y `astro.config.ts` (fuentes).
- SEO, idioma y URL del sitio: `src/config.yaml` (`site.site` = https://blackcheladas.vercel.app).
- Carrito (panel, formulario y mensaje de WhatsApp): `src/components/widgets/Carrito.astro`.

## Assets PROVISIONALES

Los archivos de `src/assets/brand/` (`logo.*`, `logo-claro.*`, `mascota.*`, `patron.png`), `src/assets/images/default.png` (imagen Open Graph) y los favicons de `public/` se generaron desde `logo edder.ai` (página 1, redibujando los trazados vectoriales sin fondo ni patrón). Son **provisionales hasta que Edder envíe los vectores oficiales** del logo y de Chelo. Para reemplazarlos, sustituye los archivos con el mismo nombre.

Las etiquetas antiguas de `manual_marca/assets` no se usan (muestran la palabra "Clamato", que no puede aparecer en la web).

## Licencia de la plantilla

Plantilla base: [AstroWind](https://github.com/onwidget/astrowind) © 2023 onWidget, licencia **MIT** (`LICENSE.md`, se conserva el aviso de copyright). La MIT no exige crédito visible en la web, solo conservar ese aviso en el código.

## Publicación

No se ha publicado nada. Cuando se apruebe: Vercel (plan gratis), proyecto `blackcheladas`, framework Astro, comando `npm run build`, carpeta de salida `dist`.
