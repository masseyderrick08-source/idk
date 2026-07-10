# PokeSnug — Max Conversion (Tema Shopify OS 2.0)

Tema Shopify completo construido desde cero y optimizado al máximo para **conversión**.
El zip importable está en [`dist/pokesnug-max-conversion.zip`](dist/pokesnug-max-conversion.zip).

## Cómo instalarlo

1. En tu admin de Shopify ve a **Tienda online → Temas**.
2. Pulsa **Añadir tema → Subir archivo zip**.
3. Sube `dist/pokesnug-max-conversion.zip`.
4. Pulsa **Personalizar** para asignar tu logo, menú, colección destacada e imágenes.
5. Cuando esté listo, pulsa **Publicar**.

Tus productos, colecciones, páginas y pedidos viven en Shopify Admin, así que
aparecen automáticamente al activar el tema — no se pierde nada.

## Optimizaciones de conversión incluidas

**En toda la tienda**
- Barra de anuncios rotativa (envío gratis / prueba social / devoluciones).
- Header sticky con carrito tipo drawer (el cliente nunca abandona la página).
- Barra de progreso de **envío gratis** en el carrito ("Te faltan X€ para el envío GRATIS").
- Popup de captura de email con descuento (retrasado y con frecuencia configurable).
- Badges de confianza (envío, devoluciones, pago seguro, soporte humano).
- Iconos de métodos de pago en el footer.

**Página de producto**
- Botón *Añadir al carrito* + botón de pago dinámico (*Buy it now*).
- **Sticky add-to-cart** que aparece al hacer scroll (móvil y escritorio).
- Indicador de escasez real ("¡Solo quedan X en stock!") basado en el inventario.
- Cuenta atrás de oferta configurable por fecha.
- Badge de ahorro ("-30%") y precio tachado.
- Estrellas de reseñas (metafields estándar `reviews.rating` — compatible con apps de reseñas).
- Selector de variantes tipo píldora con actualización instantánea de precio/stock/imagen.
- Acordeones de envío y devoluciones (manejo de objeciones).
- Recomendaciones "También te puede gustar".

**Catálogo y home**
- Grid de productos con quick-add AJAX, segunda imagen al hover y badges de oferta.
- Filtros y ordenación nativos de Shopify en colecciones.
- Home completa: hero, badges, bestsellers, categorías, historia de marca, testimonios y FAQ.

**Rendimiento y SEO**
- CSS y JS propios, sin frameworks ni librerías externas (~30 KB en total).
- Imágenes responsive con `srcset` y lazy-loading.
- Metaetiquetas Open Graph / Twitter y HTML semántico accesible.
- Traducciones incluidas: inglés (por defecto) y español.

## Configuración recomendada tras instalar

1. **Ajustes del tema → Conversion boosters**: pon el umbral de envío gratis igual a tu tarifa real.
2. **Secciones de la home**: asigna la colección de bestsellers y las 4 categorías.
3. **Testimonios**: sustituye los textos de ejemplo por reseñas reales de clientes.
4. **Popup**: crea un código de descuento del 10% en Shopify y menciónalo en el texto.
5. Sube tu logo y favicon en **Ajustes del tema**.

## Estructura

```
theme/          Código fuente del tema (OS 2.0)
dist/           Zip importable a Shopify
```

Validado con `shopify theme check`: 0 errores.
