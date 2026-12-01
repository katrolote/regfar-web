# REGFAR – Sitio web rediseñado

Rediseño de la página de inicio de **Regulaciones Farmacéuticas S.A.** (regfar.com) con la misma información y paleta de colores, corregido y bilingüe (Español / English).

## Mejoras
- Hero con mensaje visible al instante y botones claros (Más información / WhatsApp).
- Encabezado fijo y compacto, con menú hamburguesa en celular.
- Selector de idioma **ES / EN** funcional (recuerda la elección; también acepta `?lang=en`).
- Tipografía unificada (Lexend + DM Sans) y mayúsculas normales en español.
- Tarjetas de servicios clicables, secciones ordenadas y sin espacios vacíos.
- Botón flotante de WhatsApp y banda de contacto.
- Accesibilidad y SEO: un solo H1, textos alternativos, `lang` dinámico.

## Archivos
- `index.html` – estructura
- `styles.css` – estilos (paleta original en `:root`)
- `i18n.js` – textos en español e inglés
- `script.js` – cambio de idioma, menú móvil, animaciones

## Ver en local
Abrir `index.html` en el navegador, o:

```
python -m http.server 5510
```

## Publicar gratis
En GitHub: **Settings → Pages → Branch: main / (root)**.
