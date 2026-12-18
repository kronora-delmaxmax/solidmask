# SolidMask — truly irreversible screenshot redaction

**Mosaic can be cracked by AI. Solid blocks cannot.**

**English** · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Español](./README.es.md)

A local-only, open-source web tool (PWA) to black out sensitive parts of screenshots, IDs, receipts and chat logs with **solid opaque blocks** — then run a built-in **safety check** (pixel-solidity + OCR reverse scan) and export a **re-flattened** image with metadata stripped.

➡️ **Try it online:** https://kronora-delmaxmax.github.io/solidmask/

> 100% in your browser. No account, no server, no analytics, your image is never uploaded.

---

## Why

In December 2026, GPT-6.3 Astra demos showed mosaic-censored chat logs being reconstructed in ~10–30 minutes with partial context. A mosaic is **downsampling, not deletion**: average luminance of each block survives, and text is highly predictable (system fonts + language context), so an LLM can solve it like a noisy puzzle.

**Solid blocks destroy the information instead.** Every pixel under a mask is overwritten with one opaque color, and the export is re-rasterized from scratch (canvas → PNG/JPG), so original pixels, layers, EXIF and metadata are gone.

## Features

### Free (open source, MIT)
- Drag & drop / paste (⌘/Ctrl+V) / pick an image — PNG, JPG, WebP
- Draw solid redaction blocks (black / white), resize-free, undo/redo, click to select, delete
- **Run safety check**:
  - verifies every masked pixel is 100% uniform solid color
  - runs local OCR (Tesseract.js) on the **exported** image and flags any text still readable **inside** or **across the edge** of a block
- Export **re-flattened PNG / JPG**, or copy to clipboard
- Works offline as an installable PWA (app shell cached; OCR model is downloaded from jsDelivr on first use)
- UI: English · 简体中文 · 日本語 · Español

### Pro — $1.99, one-time (lifetime key, no subscription)

**Get a key:** https://kronora.gumroad.com/l/solidmask-pro
- **Auto-mask sensitive text** — local OCR finds emails, phone numbers, CN ID / bank-card numbers and keywords (password, OTP, address, 密码, 验证码, 银行卡 …) and covers those lines with solid blocks
- **Download audit report** — text report with check results + SHA-256 of the export
- **Custom block colors**
- Supports an independent open-source developer

> The core redaction, safety check and export are **never** paywalled. Pro only locks convenience features.

## Privacy
- Redaction, flattening, pixel checks and the audit report run **entirely in your browser**.
- OCR uses [Tesseract.js](https://github.com/naptha/tesseract.js) (loaded from jsDelivr CDN on first use). OCR runs in your browser via WebAssembly; **the image never leaves your device**. OCR language model files are downloaded from the CDN.
- Service worker caches the app shell for offline use; nothing is sent to any analytics endpoint.

## Limits & tested sizes (desktop Chrome, Apple Silicon)
- Tested end-to-end (auto-mask + safety check + export):
  - 1170×2532 (3 MP, iPhone screenshot) — load 0.3 s, auto-mask ~2 s, check ~3 s
  - 3840×2160 (8.3 MP, 4K) — auto-mask ~2 s, check ~2 s
  - 1170×10000 (11.7 MP, long chat screenshot) — auto-mask ~9 s, check ~9 s
  - 1170×20000 (23.4 MP, very long screenshot) — auto-mask ~17 s, check ~19 s
- OCR is **tiled** (2000 px tiles with 60 px overlap) for images larger than 2400 px, so text stays readable instead of being crushed by a global downscale.
- Image pixel limit: **60 MP** (and max side 30,000 px). Above ~16.7 MP the app warns you: desktop Chrome handles it, but **mobile Safari/Chrome can fail above ~16 MP** (browser canvas limits). Everything runs in RAM — close other heavy tabs for huge images.
- OCR needs network access to fetch Tesseract.js + language data from a CDN the first time (the *image* never leaves your device, and the app shell is cached offline).
- This is a **heuristic + OCR** check, not a formal guarantee. Always zoom in and review before posting.
- The safety check does not attempt generative reconstruction; it verifies that masked pixels are solid, that metadata was stripped by re-rasterization, and that OCR cannot read text inside/across masks.
- It also flags **sensitive-looking text left visible outside your blocks** (emails, phone numbers, ID/card numbers, keywords) — but OCR is imperfect, so double-check manually.
- **Small or low-contrast text right at a block edge can be missed by Tesseract** even if a human can still read it. Auto-mask pads every block (≈1.6% of the short side, min 8 px), and the safety check now lists **low-confidence OCR tokens (confidence < 65)** as “needs manual review” (score becomes REVIEW) so uncertain words are surfaced instead of silently passing.
- A solid block hides content, but the **surrounding layout** (e.g. bubble width) may still reveal how many characters were there. Crop or mask the whole bubble if that matters to you.

## Run locally
No build step:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## License
MIT (see [LICENSE](./LICENSE)).
