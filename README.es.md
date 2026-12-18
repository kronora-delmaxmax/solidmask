# SolidMask — redacción de capturas verdaderamente irreversible

**La IA puede descifrar el mosaico. Los bloques sólidos no.**

[English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · **Español**

➡️ **Pruébalo en línea:** https://kronora-delmaxmax.github.io/solidmask/

Herramienta web local y de código abierto (PWA): tapa con **bloques opacos de color sólido** las partes sensibles de chats, documentos de identidad y recibos; ejecuta una **comprobación de seguridad** (píxeles 100% sólidos + escaneo inverso con OCR local) y exporta una imagen **re-rasterizada** sin metadatos.

> 100% en tu navegador. Sin cuenta, sin servidor, sin analítica, tu imagen nunca se sube.

## Por qué
En diciembre de 2026, GPT-6.3 Astra demostró que podía reconstruir chats censurados con mosaico en ~10–30 minutos si había algo de contexto. **El mosaico es submuestreo, no borrado**: sobrevive el brillo medio de cada bloque y el texto es muy predecible (fuentes del sistema + contexto del lenguaje).
**Los bloques sólidos destruyen la información**: cada píxel bajo la máscara se sobrescribe con un solo color opaco y la exportación se vuelve a rasterizar desde cero (canvas → PNG/JPG): desaparecen los píxeles originales, capas, EXIF y metadatos.

## Funciones
### Gratis (código abierto, MIT)
- Arrastrar y soltar / pegar (⌘/Ctrl+V) / elegir imagen — PNG, JPG, WebP
- Dibujar bloques sólidos (negro/blanco), deshacer/rehacer, seleccionar, borrar
- **Comprobación de seguridad**: verifica que los píxeles tapados sean 100% sólidos; el OCR local (Tesseract.js) escanea la imagen exportada y marca texto legible dentro o en el borde de un bloque, además de texto sensible dejado visible fuera de los bloques (correos, teléfonos, IDs, tarjetas, palabras clave)
- Exportar PNG/JPG **re-rasterizado** o copiar al portapapeles
- PWA instalable sin conexión (el modelo OCR se descarga de un CDN la primera vez; la imagen no sale del dispositivo)
- Interfaz: English · 简体中文 · 日本語 · Español

### Pro — precio de lanzamiento $0.99 / ¥6.99, pago único (licencia de por vida, sin suscripción)

**Comprar una clave:** https://kronora.gumroad.com/l/solidmask-pro
- **Auto-tapar texto sensible** (OCR local detecta correos, teléfonos, DNI/números de tarjeta y palabras como contraseña/address/OTP y cubre esas líneas con bloques sólidos)
- **Descargar informe de auditoría** (resultado de la comprobación + SHA-256 de la exportación)
- **Colores de bloque personalizados**
- Apoyar a un desarrollador open source independiente

> El núcleo (tapado, comprobación, exportación) es **siempre gratis**. Pro solo desbloquea comodidades.

## Privacidad
- Tapado, re-rasterizado, verificación de píxeles e informe corren **en tu navegador**.
- El OCR usa Tesseract.js (se carga desde jsDelivr CDN la primera vez; alternativas unpkg / cdnjs). Se ejecuta en WebAssembly; **la imagen nunca sale de tu dispositivo**.
- El service worker cachea la app para uso sin conexión; no hay analítica.

## Límites y tamaños probados (Chrome de escritorio, Apple Silicon)
- 1170×2532 (3 MP) — auto-tapar ~2 s, comprobación ~3 s
- 3840×2160 (8.3 MP) — ~2 s cada una
- 1170×10000 (11.7 MP) — ~9 s cada una
- 1170×20000 (23.4 MP) — auto-tapar ~17 s, comprobación ~19 s
- Imágenes > 2400 px: OCR **por mosaico** (tiles de 2000 px con 60 px de solape).
- Límite: **60 MP** (lado ≤ 30000 px). Aviso por encima de ~16.7 MP: Chrome de escritorio lo maneja, pero navegadores móviles pueden fallar por encima de ~16 MP. Todo corre en RAM: cierra pestañas pesadas con imágenes enormes.
- El OCR necesita red la primera vez (la imagen nunca se sube).
- Es **heurística + OCR**, no una garantía. Amplía y revisa antes de compartir.
- También avisa de texto sensible visible fuera de los bloques, pero el OCR no es perfecto: revisa a mano.
- Un bloque sólido oculta el contenido, pero el diseño alrededor (p. ej. el ancho de la burbuja) puede revelar cuántos caracteres había. Tapa la burbuja entera o recorta si te importa.

## Ejecutar en local
Sin compilación:

```bash
python3 -m http.server 8080
# abre http://localhost:8080
```

## Licencia
MIT (ver [LICENSE](./LICENSE)).
