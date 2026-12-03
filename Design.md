# Design System — TasaCuba

> Documento de referencia visual del proyecto. Derivado de la captura
> `fotosApk/Interfaz promocional de TasaCuba con widgets cubanos.png`.
>
> **Plataforma:** app móvil (Android/iOS) con Expo.
> **Idioma de la interfaz:** español.
> **Tema:** claro (el mockup no define tema oscuro).

---

## 1. Identidad y principios

TasaCuba muestra las tasas de cambio del dólar en Cuba de forma clara, rápida y
confiable. La identidad toma los colores de la bandera cubana: azul profundo,
rojo y blanco, con una onda de bandera como firma visual.

Principios de diseño:

1. **Claridad primero.** La cifra de la tasa es el elemento dominante de cada tarjeta.
2. **Confianza.** Colores sobrios, jerarquía tipográfica fuerte y datos secundarios en gris.
3. **Cubanía sin ruido.** Bandera, estrella y onda se usan como acentos, no como fondo.
4. **Consistencia.** Un mismo componente de tarjeta se reutiliza en Inicio, Calculadora y Widgets.
5. **Toque generoso.** Objetivos táctiles mínimos de 44×44 pt y separación clara entre acciones.

---

## 2. Paleta de color

### 2.1 Marca

| Token | Hex | Uso |
|---|---|---|
| `brand.blue` | `#002C92` | AppBar, botones, texto de marca sobre fondo claro |
| `brand.blueDeep` | `#001E75` | Borde del logo, extremo oscuro de degradados |
| `brand.blueMid` | `#0B3FA8` | Punto medio de degradados de AppBar/botón |
| `brand.red` | `#C6021D` | "Cuba" del wordmark, tab activo, acentos |
| `brand.white` | `#FFFFFF` | Texto e iconos sobre azul |

### 2.2 Superficies

| Token | Hex | Uso |
|---|---|---|
| `surface.background` | `#F7F8FE` | Fondo base de pantalla |
| `surface.card` | `#FFFFFF` | Tarjetas y filas de ajustes |
| `surface.cardAlt` | `#F8F9FE` | Tarjetas sobre fondo blanco |
| `surface.tint` | `#EEF2FE` | Panel de última actualización, tiles de icono |
| `surface.info` | `#C8DCFE` | Banner informativo |
| `surface.overlay` | `#D6E5FE` | Zonas de gráfico / degradado inferior |

### 2.3 Texto

| Token | Hex | Uso |
|---|---|---|
| `text.primary` | `#0A1A4A` | Títulos, cifras, nombres de proveedor |
| `text.secondary` | `#64748B` | Subtítulos, pares de moneda, ayudas |
| `text.muted` | `#94A3B8` | Texto deshabilitado o muy secundario |
| `text.onBrand` | `#FFFFFF` | Texto sobre azul |

### 2.4 Estado y datos

| Token | Hex | Uso |
|---|---|---|
| `status.success` | `#02982F` | Delta positivo (▲), icono de Banco Central |
| `status.danger` | `#D92D20` | Delta negativo (▼), errores |
| `status.neutral` | `#64748B` | Delta sin cambio (—) |

### 2.5 Proveedores

Cada proveedor tiene color propio para franja lateral, tile de icono y marca.

| Proveedor | Token | Hex |
|---|---|---|
| El Toque | `provider.elToque` | `#1E63D6` |
| QvaPay | `provider.qvapay` | `#6A16D1` |
| Banco Central de Cuba | `provider.bcentral` | `#02982F` |

### 2.6 Controles

| Token | Hex | Uso |
|---|---|---|
| `control.switchOn` | `#1E4FA3` | Interruptor activo |
| `control.tabActive` | `#C6021D` | Tab activo |
| `control.tabInactive` | `#0A1A4A` (60 %) | Tab inactivo |
| `control.divider` | `#E2E8F0` | Separadores y bordes |

---

## 3. Tipografía

**Familia recomendada:** una sans geométrica redondeada tipo **Poppins**
(alternativa: Montserrat). El mockup usa títulos y cifras en bold con formas
redondeadas.

> Si se usa Poppins, cargar con `@expo-google-fonts/poppins` y `expo-font`.
> Mientras no se instale, usar la fuente del sistema con los mismos pesos.

| Estilo | Tamaño | Peso | Interlineado | Uso |
|---|---|---|---|---|
| `display` | 38 | 700 | 44 | Marca / cifras hero |
| `h1` | 28 | 700 | 34 | Título de pantalla |
| `h2` | 20 | 700 | 26 | Título de sección |
| `title` | 18 | 700 | 24 | Título de AppBar, nombre de proveedor destacado |
| `rate` | 26 | 700 | 30 | Cifra de tasa en tarjeta |
| `body` | 16 | 500 | 22 | Texto general, botones |
| `bodyStrong` | 16 | 700 | 22 | Texto enfatizado |
| `caption` | 13 | 500 | 18 | Pares de moneda, subtítulos |
| `micro` | 11 | 500 | 14 | Etiquetas de tab, notas |

Reglas:

- Cifras siempre en `700` y con separador de miles (`395.00`).
- Nunca dos tamaños distintos en la misma línea de una tarjeta.
- El wordmark "TasaCuba" va en `title` bold: "Tasa" blanco + "Cuba" rojo.

---

## 4. Espaciado y layout

Base de 4 pt. Escala:

| Token | Valor |
|---|---|
| `space.xs` | 4 |
| `space.sm` | 8 |
| `space.md` | 16 |
| `space.lg` | 24 |
| `space.xl` | 32 |
| `space.2xl` | 40 |

- Margen lateral de pantalla: **16 pt**.
- Separación entre tarjetas: **12 pt**.
- Padding interno de tarjeta: **16 pt** vertical / **14–16 pt** horizontal.
- Ancho máximo de contenido en tablets: **560 pt** centrado.
- Contenido bajo la AppBar: sin padding superior extra (la onda ya separa).

---

## 5. Radios, sombras y degradados

### 5.1 Radios

| Token | Valor | Uso |
|---|---|---|
| `radius.xs` | 8 | Tiles pequeños |
| `radius.sm` | 12 | Iconos de proveedor |
| `radius.md` | 16 | Inputs, banners, filas de ajustes |
| `radius.lg` | 20 | Tarjetas de tasa |
| `radius.xl` | 24 | Tarjetas grandes / modales |
| `radius.pill` | 999 | Botones, dropdowns, chips |

### 5.2 Sombras

Sombra azulada suave, nunca negra dura.

| Token | Color | Offset | Blur | Elevación |
|---|---|---|---|---|
| `shadow.card` | `rgba(11, 42, 107, 0.08)` | `0 8` | `24` | 4 |
| `shadow.appbar` | `rgba(0, 44, 146, 0.20)` | `0 4` | `12` | 6 |
| `shadow.button` | `rgba(1, 52, 164, 0.28)` | `0 6` | `16` | 8 |

### 5.3 Degradados

| Token | Dirección | Paradas | Uso |
|---|---|---|---|
| `gradient.appBar` | vertical | `#002C92 → #0B3FA8` | AppBar |
| `gradient.button` | horizontal | `#002B91 → #0B47C4` | Botón primario |
| `gradient.screen` | vertical | `#002C92 0% → #2A5BC7 15% → #C7DBFD 45% → #F7F8FE 70%` | Fondo de Inicio |
| `gradient.cardWave` | vertical | `#C7DBFD → #BCD4FE → transparente` | Onda al pie de tarjetas/widgets |

---

## 6. Iconografía e ilustración

- **Set:** `@expo/vector-icons` (Ionicons y MaterialCommunityIcons).
- **Trazo:** iconos rellenos para acciones principales y de tab; lineales para chevrons.
- **Tamaño:** 22–24 pt en AppBar y acciones; 18 pt en chevrons; 28–32 pt en tiles.
- **Color:** blanco sobre azul; `text.primary` sobre claro; `text.secondary` para ayudas.
- **Logo:** cuadrado redondeado con la bandera cubana, estrella blanca y símbolo `$`
  blanco con borde azul. Se usa a 32×32 en AppBar y 24×24 en widgets.
- **Onda de bandera:** curva suave de 10–14 pt de alto, con franjas azul/blanco/rojo
  muy sutiles, en el borde inferior de la AppBar y al pie de tarjetas destacadas.

---

## 7. Componentes

### 7.1 AppBar

Dos variantes.

**Variante `brand` (Inicio)**

| Propiedad | Valor |
|---|---|
| Fondo | `gradient.appBar` |
| Alto | 56 pt + safe area superior |
| Padding horizontal | 16 pt |
| Logo | 32×32, radio 10 |
| Wordmark | "Tasa" blanco + "Cuba" rojo, `title` 700 |
| Acción derecha | Campana (notificaciones), 24 pt, área táctil 44×44 |
| Borde inferior | `WaveDivider` de 12 pt |

**Variante `detail` (Calculadora, Ajustes)**

| Propiedad | Valor |
|---|---|
| Fondo | `brand.blue` |
| Izquierda | Flecha atrás, 24 pt, `router.back()` |
| Centro | Título en blanco, `title` 700 |
| Derecha | Acción contextual (calculadora / engranaje) |
| Borde inferior | `WaveDivider` de 12 pt |

Reglas:

- El título de `detail` va centrado; el de `brand` va a la izquierda junto al logo.
- Todos los iconos llevan `accessibilityLabel` y `hitSlop` de 8 pt.
- La AppBar no hace scroll con el contenido (fija).

### 7.2 WaveDivider

- SVG o `react-native-svg` con una curva suave.
- Alto 10–14 pt; color de relleno = color del contenido inferior.
- Opcional: franjas sutiles azul/blanco/rojo a baja opacidad.

### 7.3 RateCard

| Propiedad | Valor |
|---|---|
| Fondo | `surface.card` |
| Radio | `radius.lg` (20) |
| Sombra | `shadow.card` |
| Padding | 14–16 pt |
| Franja izquierda | 4 pt de ancho, color del proveedor, radio a la izquierda |
| Icono | 40×40, radio 12, fondo tintado del proveedor, icono blanco 22 pt |
| Nombre | 15 pt / 700, `text.primary` |
| Par | `USD / CUP`, `caption` `text.secondary` |
| Cifra | `rate` 26 / 700, alineada a la derecha |
| Delta | 13 / 700, ▲ verde / ▼ rojo / — gris |

Estado:

- Normal, cargando (skeleton) y error (borde `danger` + mensaje corto).

### 7.4 UpdatePanel + Sparkline

**UpdatePanel**

| Propiedad | Valor |
|---|---|
| Fondo | `surface.tint` |
| Radio | `radius.md` (16) |
| Padding | 12–16 pt |
| Izquierda | Icono reloj 20 pt + "Última actualización" `caption` + "Hoy, 9:41 AM" `bodyStrong` |
| Derecha | Icono refrescar 22 pt, gira mientras actualiza |

**Sparkline**

- Línea de 2.5 pt `action.blue` con puntos de 4 pt.
- Área inferior con degradado azul a transparente.
- Rejilla vertical muy tenue (`#E2E8F0`, 1 pt) y eje sin etiquetas.
- Alto 96–120 pt, ancho completo.

### 7.5 BottomTabBar

| Propiedad | Valor |
|---|---|
| Fondo | `surface.card` |
| Alto | 64 pt + safe area inferior |
| Tabs | Inicio (home), Calculadora (calculator), Ajustes (settings) |
| Icono activo | 22 pt `brand.red` relleno |
| Icono inactivo | 22 pt `text.primary` 60 % |
| Etiqueta | `micro` 11 / 600; activa roja, inactiva `text.secondary` |
| Indicador | Sin subrayado; solo color del icono y texto |

Nota: la AppBar y la tab bar son fijas; el contenido hace scroll entre ambas.

### 7.6 PrimaryButton

| Propiedad | Valor |
|---|---|
| Fondo | `gradient.button` |
| Alto | 52 pt |
| Radio | `radius.pill` |
| Texto | 16 / 700 blanco |
| Icono | 20 pt blanco a la izquierda del texto, separado 8 pt |
| Sombra | `shadow.button` |
| Estado pressed | opacidad 0.9 / escala 0.98 |

Ejemplo: "Calcular de nuevo" con icono de calculadora.

### 7.7 InputRow (Calculadora)

| Propiedad | Valor |
|---|---|
| Fondo | `surface.card` |
| Radio | `radius.md` |
| Alto | 56 pt |
| Valor | `h2` 20 / 700 |
| Placeholder | `text.muted` |
| Dropdown divisa | Pill azul `brand.blue`, texto blanco, 12 / 700, chevron blanco |

### 7.8 InfoBanner

| Propiedad | Valor |
|---|---|
| Fondo | `surface.info` |
| Radio | `radius.md` |
| Padding | 14 pt |
| Icono | Círculo navy con "i" blanca, 22 pt |
| Texto | `caption` / 600, `text.primary`, 2 líneas máx. |

### 7.9 SectionHeader (Ajustes)

- `h2` 20 / 700 en `brand.blue`.
- Margen superior 20 pt, inferior 8 pt.
- Sin fondo ni borde.

### 7.10 SettingsRow

| Propiedad | Valor |
|---|---|
| Fondo | `surface.card` |
| Radio | `radius.md` |
| Alto | 64 pt |
| Padding | 12–16 pt |
| Icono | 36×36 círculo `surface.tint`, icono navy 20 pt |
| Título | 15 / 700, `text.primary` |
| Subtítulo | `caption`, `text.secondary` |
| Derecha | Chevron 18 pt / Switch / Icono de tema |

Variantes: navegación (chevron), interruptor (switch), valor (texto + icono).

### 7.11 Widgets

| Tamaño | Contenido |
|---|---|
| 1×1 | Logo + "TasaCuba", nombre del proveedor, cifra, delta, mini sparkline |
| 2×1 | Logo + "TasaCuba" + hora, 3 proveedores en columnas, onda de bandera |
| 4×1 | Igual que 2×1 + sparkline grande + tagline "El dólar en Cuba, siempre contigo" |

- Fondo blanco translúcido con onda de bandera al pie.
- Cifras 700; deltas con color de estado.
- El widget se adapta al tema del sistema (pendiente de definir tema oscuro).

---

## 8. Pantallas

### 8.1 Inicio

1. AppBar `brand`: logo + wordmark + campana.
2. Fondo `gradient.screen` (azul → celeste → blanco).
3. Lista de `RateCard`: El Toque, QvaPay, Banco Central.
4. `UpdatePanel` con hora + refrescar.
5. `Sparkline` de evolución.
6. `BottomTabBar` con Inicio activo.

### 8.2 Calculadora

1. AppBar `detail`: atrás + "Calculadora" + icono calculadora.
2. Etiqueta "Cantidad en USD" (`bodyStrong` navy).
3. `InputRow` + dropdown de divisa.
4. Resultados en `RateCard` compactas (cifra + "CUP").
5. `InfoBanner`: "Resultados según las tasas actuales".
6. `PrimaryButton`: "Calcular de nuevo".
7. `BottomTabBar` con Calculadora activo.

### 8.3 Ajustes

1. AppBar `detail`: atrás + "Ajustes" + engranaje.
2. Secciones: **General**, **Notificaciones**, **Widgets**, **Información**.
3. Filas:
   - Tema de la aplicación / Modo claro (icono sol)
   - Frecuencia de actualización / Cada 5 minutos
   - Recibir alertas de cambios (switch activo)
   - Gestionar widgets / Personaliza tu widget
   - Acerca de TasaCuba / Versión 1.0.0
   - TasaCuba / Siempre contigo (corazón rojo)
4. Onda de bandera decorativa al pie del contenido.
5. `BottomTabBar` con Ajustes activo.

---

## 9. Movimiento

| Interacción | Especificación |
|---|---|
| Cambio de pantalla | Slide horizontal 250 ms, ease-out |
| Pull to refresh | Spinner azul; icono del panel gira 360° |
| Entrada de tarjetas | Fade + translateY 8 → 0, 200 ms, escalonado 40 ms |
| Press en botón/tarjeta | Escala 0.98 + opacidad 0.9, 100 ms |
| Switch | Animación nativa (150 ms) |

Respetar `prefers-reduced-motion`: desactivar desplazamientos y dejar solo fades.

---

## 10. Accesibilidad

- Área táctil mínima **44×44 pt** aunque el icono sea de 22 pt.
- Contraste mínimo AA: blanco sobre `#002C92` cumple; `text.secondary` solo para texto ≥ 13 pt.
- No comunicar estado solo con color: los deltas llevan ▲/▼/— además del color.
- `accessibilityLabel` en iconos sin texto ("Actualizar tasas", "Notificaciones", "Atrás").
- Soporte de tamaño de fuente del sistema: evitar alturas fijas en textos largos.
- Orden de foco lógico: AppBar → contenido → tab bar.

---

## 11. Implementación

### 11.1 Tokens → `src/theme/`

| Archivo | Contenido |
|---|---|
| `colors.ts` | paleta de la sección 2 |
| `spacing.ts` | escala de la sección 4 |
| `radius.ts` | radios de la sección 5.1 |
| `typography.ts` | estilos de la sección 3 |
| `shadows.ts` | sombras de la sección 5.2 |
| `gradients.ts` | degradados de la sección 5.3 |
| `index.ts` | re-export de todo |

### 11.2 Componentes → `src/components/`

```
AppBar.tsx          WaveDivider.tsx     RateCard.tsx
UpdatePanel.tsx     Sparkline.tsx       BottomTabBar.tsx
PrimaryButton.tsx   InputRow.tsx        InfoBanner.tsx
SectionHeader.tsx   SettingsRow.tsx     Toggle.tsx
ProviderIcon.tsx    WidgetCard.tsx
```

### 11.3 Rutas → `src/app/`

```
src/app/_layout.tsx    # Stack + tab bar + SafeAreaProvider
src/app/index.tsx      # Inicio
src/app/calculadora.tsx
src/app/ajustes.tsx
```

### 11.4 Assets

- `assets/logo.png` (1024×1024) y variantes de icono/splash.
- `assets/wave.svg` o componente `WaveDivider` con `react-native-svg`.
- Iconos de proveedor: El Toque, QvaPay, Banco Central (SVG preferible).

### 11.5 Dependencias visuales

- `@expo/vector-icons` (incluido en el ecosistema Expo).
- `react-native-svg` para la onda y el sparkline.
- `expo-linear-gradient` para degradados.
- `expo-font` + `@expo-google-fonts/poppins` si se adopta Poppins.

Instalar siempre con `npx expo install` (o la versión exacta del SDK si el proxy falla).

---

## 12. Do / Don't

**Do**

- Usar la cifra de tasa como elemento más grande de la tarjeta.
- Mantener 16 pt de margen lateral y 12 pt entre tarjetas.
- Reutilizar `RateCard` en Inicio, Calculadora y Widgets.
- Usar la onda de bandera como acento, una sola vez por pantalla.
- Mantener el azul `#002C92` para superficies de marca y el rojo solo como acento.

**Don't**

- No usar rojo para fondos grandes ni para texto de cuerpo.
- No mezclar más de un degradado por tarjeta.
- No añadir sombras negras ni bordes duros.
- No mostrar deltas solo con color sin flecha/símbolo.
- No cambiar el orden de las tabs (Inicio, Calculadora, Ajustes).

---

## 13. Checklist de revisión visual

- [ ] La AppBar respeta el safe area superior y tiene onda inferior.
- [ ] Las tarjetas usan radio 20 y sombra azulada suave.
- [ ] Cada proveedor conserva su color en franja e icono.
- [ ] Las cifras usan separador de miles y peso 700.
- [ ] Los deltas incluyen flecha/símbolo además del color.
- [ ] La tab bar indica el estado activo en rojo.
- [ ] Los objetivos táctiles son de al menos 44×44 pt.
- [ ] El fondo mantiene el degradado azul → celeste → blanco.
