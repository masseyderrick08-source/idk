# PokeSnug — Temas Shopify optimizados para conversión

## ⭐ Entrega principal: tu Shrine PRO optimizado

**[`dist/pokesnug-shrine-optimized.zip`](dist/pokesnug-shrine-optimized.zip)** — tu export
real de Shrine PRO 1.3.0 (pokesnug.com) con estos cambios encima, sin tocar nada más:

1. **Home = solo portada + botón.** Se eliminó el separador decorativo; queda tu slideshow
   ("Cozy up with PokeSnug" → botón "Explore!" directo al producto).
2. **Zona de compra independiente de apps.** Tu página de producto no tenía precio ni
   selector de variantes propios: dependía del app block "Upsell Koala Bundles". Sin ese app
   instalado la página quedaba muerta (por eso no era interactuable). Ahora tiene bloques
   nativos de Shrine: precio con badge de oferta, selector de variantes (personaje en
   desplegable + tallas en píldoras).
3. **Bundle nativo de Shrine** (`bundle_offer`): "🔥 BUNDLE & SAVE — 2ND ONESIE 10% OFF",
   pack doble del onesie con su propio botón "GRAB THE DUO PACK", selector de variantes por
   unidad y precios que se actualizan al cambiar variante. El bloque del app Koala queda
   oculto (no borrado): puedes reactivarlo desde el editor si vuelves a usar el app.
4. **Más confianza:** línea verde "30-Day Money-Back Guarantee" bajo los badges de pago.
   Se conservan tus bloques de urgencia, beneficios con emojis, checkpoints de envío,
   sticky add-to-cart, reviews y testimonios.

⚠️ **Para que el 10% del bundle se aplique de verdad al pagar:** crea un descuento automático
en *Admin → Descuentos → Importe de descuento en productos → Automático* (cantidad mínima 2,
10%). El widget muestra el precio rebajado; el descuento real lo aplica Shopify.

Validado con `shopify theme check`: 0 errores, 0 avisos.

---

## Alternativa: tema propio construido desde cero

También está `dist/pokesnug-max-conversion.zip` (tema OS 2.0 creado desde cero con las mismas ideas), por si algún día quieres una base sin licencia de Shrine. El código fuente vive en `theme/`; el de tu Shrine modificado en `shrine/`.
