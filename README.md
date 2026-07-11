# PokeSnug — Max Conversion (Tema Shopify OS 2.0)

Tema Shopify construido desde cero para una **tienda de un solo producto tipo dropshipping**
(basado en pokesnug.com y su PokeSnug Onesie), optimizado al máximo para conversión y confianza.
El zip importable está en [`dist/pokesnug-max-conversion.zip`](dist/pokesnug-max-conversion.zip).

## Cómo instalarlo

1. En tu admin de Shopify ve a **Tienda online → Temas**.
2. Pulsa **Añadir tema → Subir archivo zip** y sube `dist/pokesnug-max-conversion.zip`.
3. Pulsa **Personalizar**: sube tu logo, la imagen de portada (foto lifestyle del onesie) y asigna el producto al botón del hero.
4. **Publica** el tema.

## Estructura tipo dropshipping de 1 producto

**Home = solo portada + botón.** La página de inicio es únicamente un hero a pantalla
completa con el titular "Cozy up with PokeSnug", chips de confianza (envío gratis /
garantía 30 días / envío en 24 h) y un botón grande que lleva directo a la página del
producto. El botón enlaza automáticamente a tu primer producto aunque no configures
nada — no hay clics muertos.

**Página de producto = la máquina de vender:**
- **Bundle & Save** (compra por cantidad): 1x precio normal, 2x −10% "Most popular",
  3x −15% "Best value". Cantidades, descuentos, textos y badges configurables desde el
  editor. Al elegir un nivel se ajusta la cantidad del carrito y los precios se
  recalculan al cambiar de variante.
  ⚠️ **Importante:** crea también el descuento automático real en
  *Admin → Descuentos → Importe de descuento en productos → automático, con cantidad mínima*
  para que el % se aplique de verdad en el checkout.
- Prueba social bajo el título ("⭐⭐⭐⭐⭐ Trusted by 200+ verified customers" — editable).
- Precio con tachado y badge de ahorro ("SAVE 13%").
- Selector de variantes tipo píldora (28 personajes × tallas, como pokesnug.com).
- Indicador de escasez real por inventario + cuenta atrás de oferta opcional.
- **Caja de garantía** de 30 días + **iconos de pago** (Visa, PayPal, Klarna…) bajo el botón.
- Sticky add-to-cart al hacer scroll, botón dinámico "Buy it now".
- Acordeones: envío (24 h / 7–15 días con tracking), devoluciones y **guía de tallas**.

**Confianza en toda la tienda** (clave en una tienda nueva):
- Barra rotativa: "🚚 Free Worldwide Shipping" / "🔒 30-Day Money-Back Guarantee" / "📦 Ships Within 24 Hours".
- Carrito drawer con barra de envío gratis y sellos de seguridad.
- Iconos de métodos de pago en el footer y popup de email con descuento.
- Paleta azul/blanco tipo Pokémon como la web original.

## Configuración recomendada tras instalar

1. Sube la **imagen de portada** del hero (foto real del producto en uso convierte más).
2. Asigna el **producto** en la sección Hero (o déjalo automático).
3. Crea el **descuento automático por cantidad** que coincida con los bundles (2+ → 10%, 3+ → 15%).
4. Crea un código de descuento del 10% para el popup de email.
5. Ajusta las afirmaciones de confianza a lo que realmente ofreces (garantía, plazos).

## Estructura

```
theme/          Código fuente del tema (OS 2.0)
dist/           Zip importable a Shopify
```

Validado con `shopify theme check`: 0 errores.
