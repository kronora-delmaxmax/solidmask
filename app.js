/* SolidMask — truly irreversible screenshot redaction.
 * 100% client-side: images never leave your browser.
 * Free core (MIT): solid-block redaction, flatten export, local OCR safety check.
 * Pro (one-time license key): auto-mask sensitive text, audit report, custom colors.
 */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* i18n                                                                */
  /* ------------------------------------------------------------------ */
  const I18N = {
    en: {
      proBtn: 'Pro',
      heroTitle: 'Mosaic can be cracked by AI. <em>Solid blocks cannot.</em>',
      heroSub: 'Black out sensitive parts of screenshots, IDs, receipts and chat logs with truly opaque blocks — then run a local safety check and export a flattened image. Nothing is uploaded.',
      pillLocal: '🔒 100% local · no upload',
      pillSolid: '⛔ Solid fill — not mosaic, not blur',
      pillOcr: '🔍 Built-in OCR safety check',
      dropTitle: 'Drop an image here, paste (⌘/Ctrl+V), or click to browse',
      dropHint: 'PNG · JPG · WebP — processed entirely in your browser',
      pickBtn: 'Choose image',
      dropNote: 'No account. No server. No analytics. Works offline as an installed app.',
      undo: 'Undo', redo: 'Redo', clear: 'Clear blocks', newImage: 'New image',
      canvasHint: 'Drag on the image to draw a solid block. Click a block to select / delete it.',
      maskColor: 'Block color',
      boxesTitle: 'Blocks',
      noBoxes: 'No blocks yet. Drag a rectangle over anything sensitive.',
      autoTitle: 'Auto-mask sensitive text',
      autoBtn: 'Auto-mask (OCR)',
      autoHint: 'Finds emails, phone numbers, ID / bank-card numbers and keywords like 密码 / password / address, then covers those lines with solid blocks. Runs locally.',
      autoWorking: 'Scanning text…',
      autoProgress: 'Scanning text… {i}/{n}',
      hugeWarn: 'Large image ({mp} MP). Desktop Chrome handles it, but mobile browsers may fail or run out of memory on images over ~16 MP.',
      tooBig: 'This image is too large to redact safely in a browser ({mp} MP). Limit is 60 MP — please crop or split it first.',
      autoDone: 'Covered {n} sensitive line(s). Review the blocks before exporting.',
      autoNone: 'No obvious sensitive text found. You can still draw blocks manually.',
      autoProOnly: 'Auto-mask is a Pro feature.',
      checkTitle: 'Safety check',
      checkBtn: 'Run safety check',
      checkHint: 'Checks that masked pixels are 100% solid, and uses OCR to look for text still readable inside or across the edge of your blocks.',
      checking: 'Checking…',
      downloadReport: 'Download audit report',
      exportTitle: 'Export',
      exportPng: 'Download PNG',
      exportJpg: 'Download JPG',
      copyBtn: 'Copy to clipboard',
      exportNote: 'Exports are re-rasterized from scratch: original pixels under blocks are gone and EXIF / metadata are stripped.',
      copied: 'Copied to clipboard.',
      copyFail: 'Copy failed — use Download instead.',
      needImage: 'Please choose an image file.',
      loadError: 'Could not load that image.',
      footerNote: 'SolidMask · free core, open source (MIT) · Pro unlocks the convenience features.',
      proTitle: 'SolidMask Pro',
      proSub: 'One-time purchase. No subscription. Unlocks on this device offline.',
      proF1: 'Auto-mask sensitive text (emails, phones, IDs, cards, keywords)',
      proF2: 'Download a safety-check audit report with SHA-256 hash',
      proF3: 'Custom block colors',
      proF4: 'Support an independent open-source tool',
      proPrice: '$1.99',
      proPriceNote: 'one-time · lifetime license key',
      buyBtn: 'Get a license key',
      buyNote: 'After payment you receive a key like SMK-XXXXXXXX-XXXXXXXX. Paste it below to unlock — works offline, no account.',
      activateBtn: 'Activate',
      licensePlaceholder: 'SMK-XXXXXXXX-XXXXXXXX',
      licenseOk: 'Pro unlocked. Thank you!',
      licenseBad: 'That key is not valid. Check for typos.',
      licenseNoCrypto: 'License verification needs a secure (https) context.',
      proStatusOn: 'Pro active',
      // report
      repTitle: 'Safety check',
      scorePass: 'PASS', scoreWarn: 'REVIEW', scoreFail: 'FAIL',
      repScorePass: 'Looks safe to share',
      repScoreWarn: 'Needs your review',
      repScoreFail: 'Leak risk detected',
      repSolid: 'Masked pixels 100% solid',
      repSolidFail: 'Masked pixels not solid',
      repBoxes: 'Solid blocks',
      repLeaks: 'Text readable in/at mask edge',
      repSensitiveVisible: 'Sensitive text still visible outside masks',
      repSensitiveNote: 'OCR found something sensitive-looking outside your blocks (phone / email / ID / card / keyword). Cover it and re-run.',
      repVisible: 'Other readable text outside masks',
      repLowConf: 'Low-confidence OCR tokens (review)',
      repLowConfNote: 'OCR was unsure about {n} visible word(s) ({samples}). Zoom in and check those areas manually.',
      repOcrOff: 'OCR check unavailable',
      repOcrOffNote: 'Pixel-solidity verified; OCR scan could not run (offline or CDN blocked). Re-run when online for the full check.',
      repNoBoxes: 'Add at least one solid block first.',
      repNote: 'Heuristics + local OCR — not a guarantee. Always zoom in and review before sharing.',
      repVisibleNote: 'Words outside masks are visible as expected — double-check nothing sensitive is left uncovered.',
      repLeakNote: 'OCR could still read text inside or across the edge of a block. Enlarge the block(s) and re-run.',
      repHash: 'Export SHA-256',
      repTime: 'Checked at',
      repFile: 'File',
      repSize: 'Image size',
      reportHead: 'SolidMask audit report',
      autoReportLead: 'Redacted areas are filled with a single opaque color; the exported file is re-rasterized so original pixels under the blocks do not exist in the output.',
    },
    zh: {
      proBtn: 'Pro',
      heroTitle: '马赛克能被 AI 还原，<em>纯色块不能。</em>',
      heroSub: '用真正不透明的纯色块盖住聊天记录、证件、票据里的敏感信息，再跑一遍本地安全自检，导出重新压平的图片。全程不上传。',
      pillLocal: '🔒 100% 本地 · 不上传',
      pillSolid: '⛔ 纯色填充 — 不是马赛克、不是模糊',
      pillOcr: '🔍 内置 OCR 安全自检',
      dropTitle: '把图片拖到这里、粘贴（⌘/Ctrl+V），或点击选择',
      dropHint: 'PNG · JPG · WebP — 完全在你的浏览器里处理',
      pickBtn: '选择图片',
      dropNote: '不用账号、没有服务器、没有统计埋点；可安装为离线应用。',
      undo: '撤销', redo: '重做', clear: '清空遮挡', newImage: '换一张图',
      canvasHint: '在图片上拖出一个纯色块。点选色块可以选中/删除。',
      maskColor: '遮挡颜色',
      boxesTitle: '遮挡块',
      noBoxes: '还没有遮挡块。在敏感内容上拖一个矩形就行。',
      autoTitle: '自动识别敏感文字',
      autoBtn: '自动遮挡（OCR）',
      autoHint: '本地识别邮箱、手机号、身份证/银行卡号以及「密码 / password / 地址」等关键词，自动用纯色块盖住整行。',
      autoWorking: '正在识别文字…',
      autoProgress: '识别文字… {i}/{n}',
      hugeWarn: '图片较大（{mp} MP）：桌面 Chrome 可以处理，但手机浏览器超过约 16 MP 可能失败或内存不足。',
      tooBig: '图片太大了（{mp} MP），浏览器内安全处理上限为 60 MP——请先裁剪或分块。',
      autoDone: '已覆盖 {n} 行敏感内容，导出前请检查遮挡块。',
      autoNone: '没有发现明显的敏感文字，可以手动拖框。',
      autoProOnly: '自动遮挡是 Pro 功能。',
      checkTitle: '安全自检',
      checkBtn: '运行安全自检',
      checkHint: '检查遮挡区是否 100% 纯色，并用 OCR 反向扫描遮挡区内部及边缘是否还能读出文字。',
      checking: '检查中…',
      downloadReport: '下载审计报告',
      exportTitle: '导出',
      exportPng: '下载 PNG',
      exportJpg: '下载 JPG',
      copyBtn: '复制到剪贴板',
      exportNote: '导出会重新栅格化：遮挡下的原始像素已不存在，EXIF/元数据全部剥离。',
      copied: '已复制到剪贴板。',
      copyFail: '复制失败，请改用「下载」。',
      needImage: '请选择图片文件。',
      loadError: '这张图片加载失败。',
      footerNote: 'SolidMask · 免费核心开源（MIT）· Pro 解锁省事功能',
      proTitle: 'SolidMask Pro',
      proSub: '一次买断，不搞订阅。授权码离线校验，本设备可用。',
      proF1: '自动识别并遮挡敏感文字（邮箱/手机/证件/银行卡/关键词）',
      proF2: '导出带 SHA-256 校验值的自检审计报告',
      proF3: '自定义遮挡色',
      proF4: '支持一个独立开源工具',
      proPrice: '$1.99',
      proPriceNote: '一次买断 · 终身授权码',
      buyBtn: '获取授权码',
      buyNote: '付款后你会拿到形如 SMK-XXXXXXXX-XXXXXXXX 的授权码，填在下面即可离线解锁，不需要账号。',
      activateBtn: '激活',
      licensePlaceholder: 'SMK-XXXXXXXX-XXXXXXXX',
      licenseOk: 'Pro 已解锁，谢谢支持！',
      licenseBad: '授权码无效，请检查是否输错。',
      licenseNoCrypto: '授权校验需要在 https 页面下进行。',
      proStatusOn: 'Pro 已激活',
      repTitle: '安全自检',
      scorePass: '通过', scoreWarn: '需复核', scoreFail: '有风险',
      repScorePass: '看起来可以安全分享',
      repScoreWarn: '需要你再看一眼',
      repScoreFail: '检测到泄漏风险',
      repSolid: '遮挡像素 100% 纯色',
      repSolidFail: '遮挡像素不是纯色',
      repBoxes: '纯色遮挡块',
      repLeaks: '遮挡区/边缘仍能读出文字',
      repSensitiveVisible: '遮挡外仍可见敏感内容',
      repSensitiveNote: 'OCR 在遮挡块外面发现了像敏感信息的文字（手机号/邮箱/证件/银行卡/关键词），请盖住后重跑。',
      repVisible: '遮挡外其他可读文字',
      repLowConf: 'OCR 低置信度词（需复核）',
      repLowConfNote: 'OCR 对遮挡外 {n} 个词置信度较低（{samples}），请放大人工复核这些区域。',
      repOcrOff: 'OCR 检查不可用',
      repOcrOffNote: '已验证像素纯色，但 OCR 没跑起来（离线或 CDN 被拦）。联网后重跑可做完整检查。',
      repNoBoxes: '请先至少画一个纯色遮挡块。',
      repNote: '启发式 + 本地 OCR，不作绝对保证。分享前请放大自行检查一遍。',
      repVisibleNote: '遮挡外的文字本来就是可见的——请确认没有漏盖敏感内容。',
      repLeakNote: 'OCR 仍能从遮挡区内部或边缘读出文字，请扩大遮挡块后重跑。',
      repHash: '导出文件 SHA-256',
      repTime: '检查时间',
      repFile: '文件',
      repSize: '图片尺寸',
      reportHead: 'SolidMask 自检审计报告',
      autoReportLead: '遮挡区以单一不透明颜色覆盖；导出文件经重新栅格化，遮挡下的原始像素在成品中不存在。',
    },
    ja: {
      proBtn: 'Pro',
      heroTitle: 'モザイクはAIで復元できる。<em>純色ブロックは復元できない。</em>',
      heroSub: 'スクショ・身分証・レシート・チャットの機密部分を、完全不透明の純色ブロックで塗りつぶす。ローカルで安全チェックし、平坦化した画像として書き出す。アップロードは一切なし。',
      pillLocal: '🔒 100% ローカル · アップロードなし',
      pillSolid: '⛔ 純色塗り — モザイクでもぼかしでもない',
      pillOcr: '🔍 内蔵 OCR 安全チェック',
      dropTitle: '画像をドロップ、貼り付け（⌘/Ctrl+V）、またはクリックして選択',
      dropHint: 'PNG · JPG · WebP — すべてブラウザ内で処理',
      pickBtn: '画像を選択',
      dropNote: 'アカウント不要・サーバーなし・解析なし。オフラインアプリとしてインストール可能。',
      undo: '元に戻す', redo: 'やり直し', clear: 'ブロックを消す', newImage: '別の画像',
      canvasHint: '画像上をドラッグして純色ブロックを描く。ブロックをクリックで選択／削除。',
      maskColor: 'ブロックの色',
      boxesTitle: 'ブロック',
      noBoxes: 'まだブロックがありません。機密部分をドラッグで囲んでください。',
      autoTitle: '機密テキストを自動マスク',
      autoBtn: '自動マスク（OCR）',
      autoHint: 'メール・電話番号・ID／カード番号・「password / 住所 / 暗証番号」等のキーワードをローカル OCR で見つけ、行ごと純色ブロックで覆います。',
      autoWorking: 'テキストを解析中…',
      autoProgress: 'テキストを解析中… {i}/{n}',
      hugeWarn: '大きい画像（{mp} MP）。デスクトップ Chrome なら処理できますが、モバイルブラウザは約 16 MP を超えると失敗／メモリ不足の可能性があります。',
      tooBig: '画像が大きすぎます（{mp} MP）。ブラウザで安全に処理できる上限は 60 MP です。先に切り抜くか分割してください。',
      autoDone: '{n} 行の機密テキストを覆いました。書き出す前にブロックを確認してください。',
      autoNone: '明らかな機密テキストは見つかりませんでした。手動でブロックを描けます。',
      autoProOnly: '自動マスクは Pro 機能です。',
      checkTitle: '安全チェック',
      checkBtn: '安全チェックを実行',
      checkHint: 'マスク部分が 100% 純色かを検証し、OCR でブロック内部や端から文字が読めないか逆スキャンします。',
      checking: 'チェック中…',
      downloadReport: '監査レポートをダウンロード',
      exportTitle: '書き出し',
      exportPng: 'PNG をダウンロード',
      exportJpg: 'JPG をダウンロード',
      copyBtn: 'クリップボードにコピー',
      exportNote: '書き出しは最初から再ラスタライズ：ブロック下の元ピクセルは存在せず、EXIF／メタデータは除去されます。',
      copied: 'クリップボードにコピーしました。',
      copyFail: 'コピーに失敗しました。「ダウンロード」を使ってください。',
      needImage: '画像ファイルを選んでください。',
      loadError: '画像を読み込めませんでした。',
      footerNote: 'SolidMask · コア無料・オープンソース（MIT）· Pro は便利機能を解放',
      proTitle: 'SolidMask Pro',
      proSub: '買い切り。サブスクなし。ライセンスキーはオフラインで検証。',
      proF1: '機密テキストの自動マスク（メール・電話・ID・カード・キーワード）',
      proF2: 'SHA-256 ハッシュ付きの監査レポート出力',
      proF3: 'ブロック色のカスタマイズ',
      proF4: '個人オープンソース開発者を支援',
      proPrice: '$1.99',
      proPriceNote: '買い切り · 永久ライセンス',
      buyBtn: 'ライセンスキーを入手',
      buyNote: '支払い後に SMK-XXXXXXXX-XXXXXXXX 形式のキーを受け取り、下に貼り付けてオフライン解除。アカウント不要。',
      activateBtn: '有効化',
      licensePlaceholder: 'SMK-XXXXXXXX-XXXXXXXX',
      licenseOk: 'Pro が有効になりました。ありがとう！',
      licenseBad: 'キーが無効です。入力ミスを確認してください。',
      licenseNoCrypto: 'ライセンス検証には https ページが必要です。',
      proStatusOn: 'Pro 有効',
      repTitle: '安全チェック',
      scorePass: '合格', scoreWarn: '要確認', scoreFail: '危険',
      repScorePass: '安全に共有できそうです',
      repScoreWarn: 'もう一度確認してください',
      repScoreFail: '漏えいリスクを検出',
      repSolid: 'マスク画素は 100% 純色',
      repSolidFail: 'マスク画素が純色ではない',
      repBoxes: '純色ブロック',
      repLeaks: 'マスク内／端で読める文字',
      repSensitiveVisible: 'マスク外に機密テキストが残っています',
      repSensitiveNote: 'OCR がブロック外で機密らしいテキストを検出しました（電話・メール・ID・カード・キーワード）。覆ってから再実行してください。',
      repVisible: 'マスク外のその他の文字',
      repLowConf: 'OCR 低信頼度トークン（要確認）',
      repLowConfNote: 'OCR がマスク外の {n} 語に確信を持てませんでした（{samples}）。拡大して手動で確認してください。',
      repOcrOff: 'OCR チェック利用不可',
      repOcrOffNote: '画素の純色は検証済みですが OCR が実行できません（オフラインまたは CDN ブロック）。オンラインで再実行してください。',
      repNoBoxes: 'まず純色ブロックを1つ以上描いてください。',
      repNote: 'ヒューリスティック + ローカル OCR であり保証ではありません。共有前に必ず拡大して確認してください。',
      repVisibleNote: 'マスク外の文字は当然見えます。機密の塗り忘れがないか確認してください。',
      repLeakNote: 'OCR がマスク内または端の文字を読めました。ブロックを広げて再実行してください。',
      repHash: '書き出し SHA-256',
      repTime: 'チェック日時',
      repFile: 'ファイル',
      repSize: '画像サイズ',
      reportHead: 'SolidMask 監査レポート',
      autoReportLead: 'マスク領域は単一の不透明色で塗りつぶされ、書き出し時に再ラスタライズされるため、ブロック下の元ピクセルは出力に存在しません。',
    },
    es: {
      proBtn: 'Pro',
      heroTitle: 'La IA puede descifrar el mosaico. <em>Los bloques sólidos no.</em>',
      heroSub: 'Tapa con bloques realmente opacos las partes sensibles de capturas, DNI, recibos y chats; luego ejecuta una comprobación local y exporta una imagen aplanada. No se sube nada.',
      pillLocal: '🔒 100% local · sin subidas',
      pillSolid: '⛔ Relleno sólido — no mosaico ni desenfoque',
      pillOcr: '🔍 Comprobación OCR integrada',
      dropTitle: 'Arrastra una imagen aquí, pégala (⌘/Ctrl+V) o haz clic para elegir',
      dropHint: 'PNG · JPG · WebP — todo se procesa en tu navegador',
      pickBtn: 'Elegir imagen',
      dropNote: 'Sin cuenta. Sin servidor. Sin analítica. Funciona sin conexión como app instalada.',
      undo: 'Deshacer', redo: 'Rehacer', clear: 'Borrar bloques', newImage: 'Nueva imagen',
      canvasHint: 'Arrastra sobre la imagen para dibujar un bloque sólido. Haz clic en un bloque para seleccionarlo o borrarlo.',
      maskColor: 'Color del bloque',
      boxesTitle: 'Bloques',
      noBoxes: 'Aún no hay bloques. Arrastra un rectángulo sobre lo sensible.',
      autoTitle: 'Auto-tapar texto sensible',
      autoBtn: 'Auto-tapar (OCR)',
      autoHint: 'Detecta correos, teléfonos, DNI/números de tarjeta y palabras como contraseña/address en local y cubre esas líneas con bloques sólidos.',
      autoWorking: 'Analizando texto…',
      autoProgress: 'Analizando texto… {i}/{n}',
      hugeWarn: 'Imagen grande ({mp} MP). Chrome de escritorio la maneja, pero navegadores móviles pueden fallar sin memoria por encima de ~16 MP.',
      tooBig: 'Imagen demasiado grande para redactar con seguridad en el navegador ({mp} MP). El límite es 60 MP: recórtala o divídela primero.',
      autoDone: 'Se cubrieron {n} línea(s) sensible(s). Revisa los bloques antes de exportar.',
      autoNone: 'No se encontró texto sensible evidente. Puedes dibujar bloques a mano.',
      autoProOnly: 'Auto-tapar es una función Pro.',
      checkTitle: 'Comprobación de seguridad',
      checkBtn: 'Ejecutar comprobación',
      checkHint: 'Verifica que los píxeles tapados sean 100% sólidos y usa OCR para buscar texto legible dentro o en el borde de los bloques.',
      checking: 'Comprobando…',
      downloadReport: 'Descargar informe de auditoría',
      exportTitle: 'Exportar',
      exportPng: 'Descargar PNG',
      exportJpg: 'Descargar JPG',
      copyBtn: 'Copiar al portapapeles',
      exportNote: 'La exportación se vuelve a rasterizar: los píxeles originales bajo los bloques desaparecen y se eliminan EXIF/metadatos.',
      copied: 'Copiado al portapapeles.',
      copyFail: 'Error al copiar: usa Descargar.',
      needImage: 'Elige un archivo de imagen.',
      loadError: 'No se pudo cargar esa imagen.',
      footerNote: 'SolidMask · núcleo gratis y open source (MIT) · Pro desbloquea funciones de comodidad.',
      proTitle: 'SolidMask Pro',
      proSub: 'Pago único. Sin suscripción. Se desbloquea sin conexión en este dispositivo.',
      proF1: 'Auto-tapar texto sensible (correos, teléfonos, IDs, tarjetas, palabras clave)',
      proF2: 'Descargar informe de auditoría con hash SHA-256',
      proF3: 'Colores de bloque personalizados',
      proF4: 'Apoyar a un desarrollador open source independiente',
      proPrice: '$1.99',
      proPriceNote: 'pago único · licencia de por vida',
      buyBtn: 'Obtener clave de licencia',
      buyNote: 'Tras el pago recibirás una clave tipo SMK-XXXXXXXX-XXXXXXXX. Pégala abajo para desbloquear sin conexión, sin cuenta.',
      activateBtn: 'Activar',
      licensePlaceholder: 'SMK-XXXXXXXX-XXXXXXXX',
      licenseOk: 'Pro desbloqueado. ¡Gracias!',
      licenseBad: 'Esa clave no es válida. Revisa si hay erratas.',
      licenseNoCrypto: 'La verificación necesita un contexto seguro (https).',
      proStatusOn: 'Pro activo',
      repTitle: 'Comprobación de seguridad',
      scorePass: 'OK', scoreWarn: 'REVISAR', scoreFail: 'FALLO',
      repScorePass: 'Parece seguro para compartir',
      repScoreWarn: 'Necesita tu revisión',
      repScoreFail: 'Riesgo de fuga detectado',
      repSolid: 'Píxeles tapados 100% sólidos',
      repSolidFail: 'Los píxeles tapados no son sólidos',
      repBoxes: 'Bloques sólidos',
      repLeaks: 'Texto legible dentro/en el borde del bloque',
      repSensitiveVisible: 'Texto sensible aún visible fuera de los bloques',
      repSensitiveNote: 'El OCR encontró algo sensible fuera de tus bloques (teléfono / correo / ID / tarjeta / palabra clave). Tápalo y repite.',
      repVisible: 'Otro texto legible fuera de los bloques',
      repLowConf: 'Tokens OCR de baja confianza (revisar)',
      repLowConfNote: 'El OCR no estaba seguro de {n} palabra(s) visible(s) ({samples}). Amplía y revisa esas zonas a mano.',
      repOcrOff: 'Comprobación OCR no disponible',
      repOcrOffNote: 'Solidez de píxeles verificada; no se pudo ejecutar OCR (sin conexión o CDN bloqueado). Repite cuando tengas internet.',
      repNoBoxes: 'Añade primero al menos un bloque sólido.',
      repNote: 'Heurística + OCR local — no es una garantía. Amplía y revisa antes de compartir.',
      repVisibleNote: 'El texto fuera de los bloques es visible, como es normal: confirma que no queda nada sensible sin tapar.',
      repLeakNote: 'El OCR aún puede leer texto dentro o en el borde de un bloque. Amplía el bloque y repite.',
      repHash: 'SHA-256 de exportación',
      repTime: 'Comprobado',
      repFile: 'Archivo',
      repSize: 'Tamaño de imagen',
      reportHead: 'Informe de auditoría SolidMask',
      autoReportLead: 'Las zonas tapadas se rellenan con un único color opaco; el archivo exportado se vuelve a rasterizar, por lo que los píxeles originales bajo los bloques no existen en el resultado.',
    },
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const SUPPORTED = ['en', 'zh', 'ja', 'es'];
  let lang = (() => {
    try {
      const saved = localStorage.getItem('solidmask_lang');
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (e) {}
    const n = (navigator.language || 'en').toLowerCase();
    if (n.startsWith('zh')) return 'zh';
    if (n.startsWith('ja')) return 'ja';
    if (n.startsWith('es')) return 'es';
    return 'en';
  })();

  function t(key, vars) {
    let s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    if (vars) for (const k of Object.keys(vars)) s = s.replace('{' + k + '}', vars[k]);
    return s;
  }

  /* ------------------------------------------------------------------ */
  /* Config / state                                                      */
  /* ------------------------------------------------------------------ */
  // Set this to your checkout link (Gumroad / Lemon Squeezy / Polar / 爱发电 …).
  const BUY_URL = 'https://kronora.gumroad.com/l/solidmask-pro';
  // Keep in sync with the (private) keygen script. Honor-system offline license key.
  const LICENSE_SECRET = 'smk_v1_7c3f9a2e4b8d1065';
  const LICENSE_RE = /^SMK-([A-Z0-9]{8})-([A-Z0-9]{8})$/;
  const PRO_KEY = 'solidmask_license';
  const MAX_UNDO = 40;

  const state = {
    img: null,
    fileName: '',
    boxes: [],
    selected: -1,
    color: '#000000',
    undo: [],
    redo: [],
    isPro: false,
    license: '',
    ocrBusy: false,
    autoBusy: false,
    lastCheck: null,
    autoMsg: null,
  };

  let drag = null;

  /* ------------------------------------------------------------------ */
  /* Elements                                                            */
  /* ------------------------------------------------------------------ */
  const stage = $('#stage');
  const ctx = stage.getContext('2d');
  const dropzone = $('#dropzone');
  const editor = $('#editor');
  const fileInput = $('#fileInput');
  const boxList = $('#boxList');
  const noBoxes = $('#noBoxes');
  const reportEl = $('#report');
  const reportDl = $('#reportDl');
  const checkBtn = $('#checkBtn');
  const autoMaskBtn = $('#autoMaskBtn');
  const proBtn = $('#proBtn');
  const proModal = $('#proModal');
  const proMsg = $('#proMsg');
  const licenseInput = $('#licenseInput');
  const langSelect = $('#langSelect');

  /* ------------------------------------------------------------------ */
  /* i18n application                                                    */
  /* ------------------------------------------------------------------ */
  function applyI18n() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    langSelect.value = lang;
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key === 'heroTitle') el.innerHTML = t(key);
      else el.textContent = t(key);
    });
    licenseInput.placeholder = t('licensePlaceholder');
    renderBoxList();
    renderReport();
    updateProUI();
    updateButtons();
  }

  /* ------------------------------------------------------------------ */
  /* Image loading                                                       */
  /* ------------------------------------------------------------------ */
  function loadFile(file) {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      alert(t('needImage'));
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const pixels = img.naturalWidth * img.naturalHeight;
      if (pixels > 60e6 || Math.max(img.naturalWidth, img.naturalHeight) > 30000) {
        alert(t('tooBig', { mp: (pixels / 1e6).toFixed(1) }));
        return;
      }
      state.img = img;
      state.fileName = file.name || 'image';
      state.boxes = [];
      state.selected = -1;
      state.undo = [];
      state.redo = [];
      state.lastCheck = null;
      state.autoMsg = null;
      dropzone.classList.add('hidden');
      editor.classList.remove('hidden');
      const mp = (img.naturalWidth * img.naturalHeight) / 1e6;
      if (img.naturalWidth * img.naturalHeight > 16.7e6 || Math.max(img.naturalWidth, img.naturalHeight) > 16384) {
        setTimeout(() => alert(t('hugeWarn', { mp: mp.toFixed(1) })), 50);
      }
      stage.width = img.naturalWidth;
      stage.height = img.naturalHeight;
      render();
      renderBoxList();
      renderReport();
      updateButtons();
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      alert(t('loadError'));
    };
    img.src = url;
  }

  /* ------------------------------------------------------------------ */
  /* Rendering                                                           */
  /* ------------------------------------------------------------------ */
  function boxRect(b) {
    const W = state.img ? state.img.naturalWidth : 0;
    const H = state.img ? state.img.naturalHeight : 0;
    const x = Math.max(0, Math.floor(b.x));
    const y = Math.max(0, Math.floor(b.y));
    const x2 = Math.min(W, Math.ceil(b.x + b.w));
    const y2 = Math.min(H, Math.ceil(b.y + b.h));
    return { x, y, w: Math.max(0, x2 - x), h: Math.max(0, y2 - y) };
  }

  function render() {
    if (!state.img) return;
    ctx.clearRect(0, 0, stage.width, stage.height);
    ctx.drawImage(state.img, 0, 0);
    state.boxes.forEach((b, i) => {
      const r = boxRect(b);
      ctx.fillStyle = b.color;
      ctx.fillRect(r.x, r.y, r.w, r.h);
      if (i === state.selected) {
        ctx.save();
        ctx.strokeStyle = '#60a5fa';
        ctx.lineWidth = Math.max(2, stage.width / 500);
        ctx.setLineDash([8, 6]);
        ctx.strokeRect(r.x - 1, r.y - 1, r.w + 2, r.h + 2);
        ctx.restore();
      }
    });
    if (drag && drag.active) {
      const x = Math.min(drag.x0, drag.x1);
      const y = Math.min(drag.y0, drag.y1);
      const w = Math.abs(drag.x1 - drag.x0);
      const h = Math.abs(drag.y1 - drag.y0);
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = state.color;
      ctx.fillRect(x, y, w, h);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = Math.max(2, stage.width / 600);
      ctx.strokeRect(x, y, w, h);
      ctx.restore();
    }
  }

  function renderBoxList() {
    if (!boxList) return;
    boxList.innerHTML = '';
    state.boxes.forEach((b, i) => {
      const li = document.createElement('li');
      if (i === state.selected) li.classList.add('sel');
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.background = b.color;
      const coords = document.createElement('span');
      coords.className = 'coords';
      coords.textContent = `${Math.round(b.x)},${Math.round(b.y)} · ${Math.round(b.w)}×${Math.round(b.h)}`;
      const del = document.createElement('button');
      del.className = 'del';
      del.textContent = '✕';
      del.title = 'Delete';
      del.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteBox(i);
      });
      li.addEventListener('click', () => {
        state.selected = i;
        render();
        renderBoxList();
      });
      li.append(dot, coords, del);
      boxList.appendChild(li);
    });
    noBoxes.style.display = state.boxes.length ? 'none' : '';
  }

  /* ------------------------------------------------------------------ */
  /* Box editing                                                         */
  /* ------------------------------------------------------------------ */
  function pushUndo() {
    state.undo.push(JSON.stringify(state.boxes));
    if (state.undo.length > MAX_UNDO) state.undo.shift();
    state.redo = [];
    updateButtons();
  }

  function deleteBox(i) {
    pushUndo();
    state.boxes.splice(i, 1);
    state.selected = -1;
    invalidateCheck();
    render();
    renderBoxList();
  }

  function undo() {
    if (!state.undo.length) return;
    state.redo.push(JSON.stringify(state.boxes));
    state.boxes = JSON.parse(state.undo.pop());
    state.selected = -1;
    invalidateCheck();
    render();
    renderBoxList();
    updateButtons();
  }

  function redo() {
    if (!state.redo.length) return;
    state.undo.push(JSON.stringify(state.boxes));
    state.boxes = JSON.parse(state.redo.pop());
    state.selected = -1;
    invalidateCheck();
    render();
    renderBoxList();
    updateButtons();
  }

  function invalidateCheck() {
    if (state.lastCheck) {
      state.lastCheck = null;
      renderReport();
    }
  }

  function updateButtons() {
    const hasImg = !!state.img;
    $('#undoBtn').disabled = !state.undo.length;
    $('#redoBtn').disabled = !state.redo.length;
    $('#clearBtn').disabled = !hasImg || state.boxes.length === 0;
    checkBtn.disabled = !hasImg || state.ocrBusy;
    checkBtn.innerHTML = state.ocrBusy
      ? `<span class="spinner"></span> ${t('checking')}`
      : t('checkBtn');
    autoMaskBtn.disabled = !hasImg || state.autoBusy || state.ocrBusy;
    autoMaskBtn.textContent = state.autoBusy ? t('autoWorking') : t('autoBtn');
    reportDl.classList.toggle('hidden', !(state.lastCheck && state.isPro));
    updateProUI();
  }

  function updateProUI() {
    proBtn.textContent = state.isPro ? t('proStatusOn') : t('proBtn');
    proBtn.classList.toggle('active', state.isPro);
    proBtn.classList.add('pro');
  }

  /* ------------------------------------------------------------------ */
  /* Pointer events on canvas                                            */
  /* ------------------------------------------------------------------ */
  function pt(e) {
    const r = stage.getBoundingClientRect();
    const x = ((e.clientX - r.left) * stage.width) / r.width;
    const y = ((e.clientY - r.top) * stage.height) / r.height;
    return { x: Math.max(0, Math.min(stage.width, x)), y: Math.max(0, Math.min(stage.height, y)) };
  }

  function hitBox(p) {
    for (let i = state.boxes.length - 1; i >= 0; i--) {
      const b = state.boxes[i];
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) return i;
    }
    return -1;
  }

  stage.addEventListener('pointerdown', (e) => {
    if (!state.img) return;
    e.preventDefault();
    const p = pt(e);
    drag = { x0: p.x, y0: p.y, x1: p.x, y1: p.y, active: false, pointerId: e.pointerId };
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  });

  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const p = pt(e);
    drag.x1 = p.x;
    drag.y1 = p.y;
    if (!drag.active && (Math.abs(drag.x1 - drag.x0) > 4 || Math.abs(drag.y1 - drag.y0) > 4)) {
      drag.active = true;
    }
    if (drag.active) render();
  });

  function endDrag(e) {
    if (!drag) return;
    const d = drag;
    drag = null;
    try { stage.releasePointerCapture(d.pointerId); } catch (err) {}
    const p = e ? pt(e) : { x: d.x1, y: d.y1 };
    const w = Math.abs(p.x - d.x0);
    const h = Math.abs(p.y - d.y0);
    const minSize = Math.max(6, Math.min(stage.width, stage.height) * 0.008);
    if (w >= minSize && h >= minSize) {
      pushUndo();
      state.boxes.push({
        x: Math.min(p.x, d.x0),
        y: Math.min(p.y, d.y0),
        w,
        h,
        color: state.color,
      });
      state.selected = state.boxes.length - 1;
      invalidateCheck();
    } else {
      const hit = hitBox(p);
      state.selected = hit;
    }
    render();
    renderBoxList();
    updateButtons();
  }

  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', () => { drag = null; render(); });

  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) redo(); else undo();
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && state.selected >= 0) {
      e.preventDefault();
      deleteBox(state.selected);
    }
  });

  /* ------------------------------------------------------------------ */
  /* Colors                                                              */
  /* ------------------------------------------------------------------ */
  $$('.swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      state.color = sw.dataset.color;
      $$('.swatch').forEach((s) => s.classList.remove('sel'));
      sw.classList.add('sel');
    });
  });

  $('#customColor').addEventListener('input', (e) => {
    if (!state.isPro) {
      e.target.value = '#ef4444';
      openPro();
      return;
    }
    state.color = e.target.value;
    $$('.swatch').forEach((s) => s.classList.remove('sel'));
  });

  /* ------------------------------------------------------------------ */
  /* Export flattening                                                   */
  /* ------------------------------------------------------------------ */
  function makeExportCanvas() {
    const c = document.createElement('canvas');
    c.width = state.img.naturalWidth;
    c.height = state.img.naturalHeight;
    const x = c.getContext('2d');
    x.drawImage(state.img, 0, 0);
    for (const b of state.boxes) {
      const r = boxRect(b);
      x.fillStyle = b.color;
      x.fillRect(r.x, r.y, r.w, r.h);
    }
    return c;
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode failed'))), type, quality);
    });
  }

  function downloadBlob(blob, filename) {
    const a = document.createElement('a');
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function outputName(ext) {
    const base = (state.fileName || 'image').replace(/\.[^.]+$/, '').replace(/[^\w\-]+/g, '_').slice(0, 40) || 'image';
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `solidmask-${base}-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}.${ext}`;
  }

  async function exportImage(type) {
    if (!state.img) return;
    const c = makeExportCanvas();
    const isJpg = type === 'image/jpeg';
    const blob = await canvasToBlob(c, type, isJpg ? 0.93 : undefined);
    downloadBlob(blob, outputName(isJpg ? 'jpg' : 'png'));
  }

  async function copyImage() {
    if (!state.img) return;
    try {
      const c = makeExportCanvas();
      const blob = await canvasToBlob(c, 'image/png');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      alert(t('copied'));
    } catch (e) {
      alert(t('copyFail'));
    }
  }

  /* ------------------------------------------------------------------ */
  /* OCR (Tesseract.js, lazy loaded from CDN; image never uploaded)      */
  /* ------------------------------------------------------------------ */
  let tessPromise = null;
  const TESS_CDNS = [
    'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js',
    'https://unpkg.com/tesseract.js@5.1.1/dist/tesseract.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/5.1.1/tesseract.min.js',
  ];
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => { s.remove(); reject(new Error('script failed: ' + src)); };
      document.head.appendChild(s);
    });
  }
  function ensureTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (tessPromise) return tessPromise;
    tessPromise = (async () => {
      for (const src of TESS_CDNS) {
        try {
          await loadScript(src);
          if (window.Tesseract) return window.Tesseract;
        } catch (e) { /* try next CDN */ }
      }
      tessPromise = null;
      throw new Error('OCR script failed to load');
    })();
    return tessPromise;
  }

  function ocrLangs() {
    if (lang === 'zh' || lang === 'en') return 'eng+chi_sim';
    if (lang === 'ja') return 'jpn+eng';
    if (lang === 'es') return 'spa+eng';
    return 'eng';
  }

  // Tesseract gets slow and loses accuracy on huge images. For large inputs we OCR
  // overlapping tiles at (near) native resolution and merge boxes in original pixels.
  // Small images (<= 2400px on the long side) are recognized in a single pass.
  const OCR_TILE = 2000;
  const OCR_OVERLAP = 60;
  const OCR_MAX_SINGLE = 2400;
  // Words below this OCR confidence are surfaced as "needs manual review".
  const OCR_CONF_LOW = 65;

  function iouBox(a, b) {
    const x1 = Math.max(a.x0, b.x0), y1 = Math.max(a.y0, b.y0);
    const x2 = Math.min(a.x1, b.x1), y2 = Math.min(a.y1, b.y1);
    if (x2 <= x1 || y2 <= y1) return 0;
    const inter = (x2 - x1) * (y2 - y1);
    const ua = (a.x1 - a.x0) * (a.y1 - a.y0) + (b.x1 - b.x0) * (b.y1 - b.y0) - inter;
    return ua > 0 ? inter / ua : 0;
  }

  async function ocrTiled(T, source, W, H, onProgress) {
    const tiles = [];
    if (Math.max(W, H) <= OCR_MAX_SINGLE) {
      tiles.push({ sx: 0, sy: 0, w: W, h: H });
    } else {
      const cols = Math.ceil(W / OCR_TILE);
      const rows = Math.ceil(H / OCR_TILE);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const sx = Math.max(0, c * OCR_TILE - OCR_OVERLAP);
          const sy = Math.max(0, r * OCR_TILE - OCR_OVERLAP);
          const ex = Math.min(W, (c + 1) * OCR_TILE + OCR_OVERLAP);
          const ey = Math.min(H, (r + 1) * OCR_TILE + OCR_OVERLAP);
          tiles.push({ sx, sy, w: ex - sx, h: ey - sy });
        }
      }
    }
    const words = [];
    const lines = [];
    for (let i = 0; i < tiles.length; i++) {
      if (onProgress) onProgress(i + 1, tiles.length);
      const tile = tiles[i];
      const tc = document.createElement('canvas');
      tc.width = tile.w;
      tc.height = tile.h;
      tc.getContext('2d').drawImage(source, tile.sx, tile.sy, tile.w, tile.h, 0, 0, tile.w, tile.h);
      const { data } = await T.recognize(tc, ocrLangs(), {});
      for (const w of collectWords(data)) {
        const bb = { x0: w.bbox.x0 + tile.sx, y0: w.bbox.y0 + tile.sy, x1: w.bbox.x1 + tile.sx, y1: w.bbox.y1 + tile.sy };
        if (words.some((o) => o.text === w.text && iouBox(o.bbox, bb) > 0.4)) continue;
        words.push({ ...w, bbox: bb });
      }
      for (const l of collectLines(data)) {
        const bb = { x0: l.bbox.x0 + tile.sx, y0: l.bbox.y0 + tile.sy, x1: l.bbox.x1 + tile.sx, y1: l.bbox.y1 + tile.sy };
        if (lines.some((o) => o.text === l.text && iouBox(o.bbox, bb) > 0.4)) continue;
        lines.push({ ...l, bbox: bb });
      }
    }
    return { words, lines };
  }

  function collectWords(data) {
    const words = [];
    const seen = new Set();
    const push = (w) => {
      if (!w || !w.bbox || seen.has(w)) return;
      const text = (w.text || '').trim();
      if (!text) return;
      seen.add(w);
      words.push({ text, conf: typeof w.confidence === 'number' ? w.confidence : 0, bbox: w.bbox });
    };
    const visit = (n) => {
      if (!n || typeof n !== 'object') return;
      if (Array.isArray(n.words)) n.words.forEach(push);
      for (const k of ['blocks', 'paragraphs', 'lines']) {
        if (Array.isArray(n[k])) n[k].forEach(visit);
      }
    };
    visit(data);
    return words.filter((w) => w.conf >= 25);
  }

  function collectLines(data) {
    const lines = [];
    const seen = new Set();
    const push = (l) => {
      if (!l || !l.bbox || seen.has(l)) return;
      let text = (l.text || '').trim();
      if (!text && Array.isArray(l.words)) text = l.words.map((w) => (w.text || '').trim()).join(' ').trim();
      if (!text) return;
      seen.add(l);
      lines.push({ text, bbox: l.bbox });
    };
    const visit = (n) => {
      if (!n || typeof n !== 'object') return;
      if (Array.isArray(n.lines)) n.lines.forEach(push);
      for (const k of ['blocks', 'paragraphs']) {
        if (Array.isArray(n[k])) n[k].forEach(visit);
      }
    };
    visit(data);
    return lines;
  }

  function normText(s) {
    return (s || '').replace(/\s+/g, '');
  }

  const SENSITIVE_PATTERNS = [
    /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/,           // email
    /(?:\+?86)?1[3-9]\d{9}/,                                     // CN mobile
    /\d{17}[\dXx]/,                                              // CN ID
    /(?:\d[-\s]?){11,19}/,                                       // long digit runs: cards / phones
  ];
  const SENSITIVE_WORDS = /(密码|密碼|验证码|驗證碼|身份证|身份證|银行卡|銀行卡|卡号|卡號|手机号|手機號|电话|電話|地址|住址|收货地址|收貨地址|姓名|名字|学号|學號|工号|工號|订单号|訂單號|收件人|password|passwd|passcode|verificationcode|otp|socialsecurity|ssn|cardnumber|creditcard|securitycode|phone|mobile|address|email)/i;

  function isSensitive(text) {
    const n = normText(text);
    if (!n) return false;
    if (SENSITIVE_WORDS.test(n)) return true;
    return SENSITIVE_PATTERNS.some((re) => re.test(n));
  }

  function expandBox(bb, pad, W, H) {
    const x = Math.max(0, bb.x0 - pad);
    const y = Math.max(0, bb.y0 - pad);
    const x2 = Math.min(W, bb.x1 + pad);
    const y2 = Math.min(H, bb.y1 + pad);
    return { x, y, w: Math.max(1, x2 - x), h: Math.max(1, y2 - y), color: state.color === '#000000' ? '#000000' : state.color };
  }

  function iouLike(a, b) {
    const x1 = Math.max(a.x, b.x), y1 = Math.max(a.y, b.y);
    const x2 = Math.min(a.x + a.w, b.x + b.w), y2 = Math.min(a.y + a.h, b.y + b.h);
    if (x2 <= x1 || y2 <= y1) return 0;
    const inter = (x2 - x1) * (y2 - y1);
    return inter / Math.min(a.w * a.h, b.w * b.h);
  }

  async function autoMask() {
    if (!state.img) return;
    if (!state.isPro) { openPro(); return; }
    if (state.autoBusy || state.ocrBusy) return;
    state.autoBusy = true;
    state.autoMsg = { type: 'info', text: t('autoWorking') };
    renderReport();
    updateButtons();
    try {
      const T = await ensureTesseract();
      const W = state.img.naturalWidth, H = state.img.naturalHeight;
      const ocrRes = await ocrTiled(T, state.img, W, H, (i, n) => {
        state.autoMsg = { type: 'info', text: t('autoProgress', { i, n }) };
        renderReport();
      });
      const pad = Math.max(8, Math.round(Math.min(W, H) * 0.016));
      const lines = ocrRes.lines;
      const words = ocrRes.words;
      const found = [];
      if (lines.length) {
        for (const l of lines) if (isSensitive(l.text)) found.push(expandBox(l.bbox, pad, W, H));
      } else {
        for (const w of words) if (isSensitive(w.text)) found.push(expandBox(w.bbox, pad, W, H));
      }
      // dedupe similar boxes
      const unique = [];
      for (const b of found) if (!unique.some((u) => iouLike(u, b) > 0.5)) unique.push(b);
      if (unique.length) {
        pushUndo();
        for (const b of unique) state.boxes.push(b);
        state.selected = state.boxes.length - 1;
        invalidateCheck();
        render();
        renderBoxList();
        state.autoMsg = { type: 'ok', text: t('autoDone', { n: unique.length }) };
      } else {
        state.autoMsg = { type: 'muted', text: t('autoNone') };
      }
    } catch (e) {
      state.autoMsg = { type: 'bad', text: t('repOcrOff') + ' — ' + t('repOcrOffNote') };
    } finally {
      state.autoBusy = false;
      updateButtons();
      renderReport();
    }
  }

  /* ------------------------------------------------------------------ */
  /* Safety check                                                        */
  /* ------------------------------------------------------------------ */
  function solidCheck(canvas, boxes) {
    if (!boxes.length) return false;
    const c = canvas.getContext('2d', { willReadFrequently: true });
    for (const b of boxes) {
      const r = boxRect(b);
      if (r.w <= 0 || r.h <= 0) continue;
      let img;
      try {
        img = c.getImageData(r.x, r.y, r.w, r.h).data;
      } catch (e) {
        return false;
      }
      const r0 = img[0], g0 = img[1], b0 = img[2];
      for (let i = 0; i < img.length; i += 4) {
        if (img[i] !== r0 || img[i + 1] !== g0 || img[i + 2] !== b0) return false;
      }
    }
    return true;
  }

  function wordOverlap(bb, boxes) {
    const cx = (bb.x0 + bb.x1) / 2;
    const cy = (bb.y0 + bb.y1) / 2;
    const area = Math.max(1, (bb.x1 - bb.x0) * (bb.y1 - bb.y0));
    let maxRatio = 0;
    let centerIn = false;
    for (const b of boxes) {
      const r = boxRect(b);
      if (cx >= r.x && cx <= r.x + r.w && cy >= r.y && cy <= r.y + r.h) centerIn = true;
      const x1 = Math.max(bb.x0, r.x), y1 = Math.max(bb.y0, r.y);
      const x2 = Math.min(bb.x1, r.x + r.w), y2 = Math.min(bb.y1, r.y + r.h);
      if (x2 > x1 && y2 > y1) maxRatio = Math.max(maxRatio, ((x2 - x1) * (y2 - y1)) / area);
    }
    return { maxRatio, centerIn };
  }

  async function sha256Hex(buf) {
    if (!window.crypto || !window.crypto.subtle) return '';
    const d = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(d)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function runCheck() {
    if (!state.img || state.ocrBusy) return;
    if (!state.boxes.length) {
      state.lastCheck = { score: 'warn', noBoxes: true, boxes: 0, ts: Date.now() };
      renderReport();
      updateButtons();
      return;
    }
    state.ocrBusy = true;
    updateButtons();
    setReportLoading();
    const exportCanvas = makeExportCanvas();
    const solidOK = solidCheck(exportCanvas, state.boxes);
    let ocr = null;
    let ocrErr = null;
    let hash = '';
    try {
      const blob = await canvasToBlob(exportCanvas, 'image/png');
      hash = await sha256Hex(await blob.arrayBuffer());
    } catch (e) {}
    try {
      const T = await ensureTesseract();
      const ocrRes = await ocrTiled(T, exportCanvas, exportCanvas.width, exportCanvas.height, (i, n) => {
        reportEl.innerHTML = `<div class="rep-empty"><span class="spinner"></span> ${escapeHtml(t('checking'))} ${i}/${n}</div>`;
      });
      const words = ocrRes.words;
      let leaks = 0, visible = 0, artifacts = 0, lowConf = 0;
      const leakWords = [];
      const lowConfSamples = [];
      const seenKeys = new Set();
      for (const w of words) {
        const key = w.text + '@' + Math.round(w.bbox.x0) + ',' + Math.round(w.bbox.y0) + ',' + Math.round(w.bbox.x1) + ',' + Math.round(w.bbox.y1);
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);
        const ov = wordOverlap(w.bbox, state.boxes);
        // A word whose bbox sits almost entirely inside a verified solid block cannot be real text
        // (OCR often reads black bars as "|" / "[|"). Treat those as artifacts.
        if (solidOK && ov.maxRatio >= 0.9) { artifacts++; continue; }
        if (ov.maxRatio >= 0.15 || ov.centerIn) { leaks++; leakWords.push({ text: w.text, conf: w.conf, bbox: w.bbox }); }
        else {
          visible++;
          if (w.conf < OCR_CONF_LOW) {
            lowConf++;
            if (lowConfSamples.length < 3) lowConfSamples.push(w.text.slice(0, 24));
          }
        }
      }
      // Look for sensitive-looking text that is still visible OUTSIDE the blocks (e.g. half-masked phone number).
      const lines = ocrRes.lines;
      const sensitiveVisibleLines = [];
      for (const l of lines) {
        const ov = wordOverlap(l.bbox, state.boxes);
        if (solidOK && ov.maxRatio >= 0.9) continue;
        if (isSensitive(l.text)) sensitiveVisibleLines.push(l.text.slice(0, 80));
      }
      ocr = { words: words.length, leaks, visible, artifacts, lowConf, lowConfSamples, leakWords, sensitiveVisible: sensitiveVisibleLines.length, sensitiveSamples: sensitiveVisibleLines.slice(0, 5), lineTexts: lines.map((l) => l.text).slice(0, 40) };
    } catch (e) {
      ocrErr = e.message || 'OCR error';
    }
    let score = 'pass';
    if (!solidOK || (ocr && (ocr.leaks > 0 || ocr.sensitiveVisible > 0))) score = 'fail';
    else if (ocrErr || (ocr && ocr.lowConf > 0)) score = 'warn';
    state.lastCheck = {
      score,
      noBoxes: false,
      solidOK,
      boxes: state.boxes.length,
      ocr,
      ocrErr,
      hash,
      ts: Date.now(),
      fileName: state.fileName,
      width: state.img.naturalWidth,
      height: state.img.naturalHeight,
    };
    state.ocrBusy = false;
    updateButtons();
    renderReport();
  }

  function setReportLoading() {
    reportEl.innerHTML = `<div class="rep-empty"><span class="spinner"></span> ${t('checking')}</div>`;
  }

  function renderReport() {
    if (!reportEl) return;
    const rep = state.lastCheck;
    if (!rep) {
      let html = `<div class="rep-empty">${escapeHtml(t('checkHint'))}</div>`;
      if (state.autoMsg) {
        const cls = state.autoMsg.type === 'ok' ? 'ok' : state.autoMsg.type === 'bad' ? 'bad' : '';
        html += `<div class="msg ${cls}" style="min-height:0">${escapeHtml(state.autoMsg.text)}</div>`;
      }
      reportEl.innerHTML = html;
      reportDl.classList.add('hidden');
      return;
    }
    if (rep.noBoxes) {
      reportEl.innerHTML = `<div class="rep-empty">${escapeHtml(t('repNoBoxes'))}</div>`;
      reportDl.classList.add('hidden');
      return;
    }
    const scoreCls = rep.score === 'pass' ? 'pass' : rep.score === 'warn' ? 'warn' : 'fail';
    const scoreLabel = rep.score === 'pass' ? t('scorePass') : rep.score === 'warn' ? t('scoreWarn') : t('scoreFail');
    const scoreDesc = rep.score === 'pass' ? t('repScorePass') : rep.score === 'warn' ? t('repScoreWarn') : t('repScoreFail');
    const rows = [];
    rows.push([t('repSolid'), rep.solidOK ? t('scorePass') : t('repSolidFail')]);
    rows.push([t('repBoxes'), String(rep.boxes)]);
    if (rep.ocr) {
      rows.push([t('repLeaks'), String(rep.ocr.leaks)]);
      rows.push([t('repSensitiveVisible'), String(rep.ocr.sensitiveVisible || 0)]);
      rows.push([t('repVisible'), String(rep.ocr.visible)]);
      rows.push([t('repLowConf'), String(rep.ocr.lowConf || 0)]);
    } else {
      rows.push([t('repOcrOff'), '—']);
    }
    let note = '';
    if (rep.ocrErr) note = `<div class="rep-note">${escapeHtml(t('repOcrOffNote'))}</div>`;
    else if (rep.ocr && rep.ocr.leaks > 0) note = `<div class="rep-note">${escapeHtml(t('repLeakNote'))}</div>`;
    else if (rep.ocr && rep.ocr.sensitiveVisible > 0) note = `<div class="rep-note">${escapeHtml(t('repSensitiveNote'))}</div>`;
    else if (rep.score === 'fail') note = `<div class="rep-note">${escapeHtml(t('repLeakNote'))}</div>`;
    else if (rep.ocr && rep.ocr.lowConf > 0) note = `<div class="rep-note">${escapeHtml(t('repLowConfNote', { n: rep.ocr.lowConf, samples: (rep.ocr.lowConfSamples || []).join(', ') }))}</div>`;
    else if (rep.ocr && rep.ocr.visible > 0) note = `<div class="rep-note">${escapeHtml(t('repVisibleNote'))}</div>`;
    let html = `<div class="rep-score ${scoreCls}">${scoreLabel} · ${escapeHtml(scoreDesc)}</div>`;
    html += '<div class="rep-rows">';
    for (const [k, v] of rows) html += `<div class="rep-row"><span>${escapeHtml(k)}</span><b>${escapeHtml(v)}</b></div>`;
    html += '</div>';
    html += `<div class="rep-note">${escapeHtml(t('repNote'))}</div>` + note;
    if (rep.hash) html += `<div class="rep-note" style="word-break:break-all">${escapeHtml(t('repHash'))}: ${rep.hash.slice(0, 24)}…</div>`;
    reportEl.innerHTML = html;
    reportDl.classList.toggle('hidden', !state.isPro);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function downloadReport() {
    if (!state.isPro) { openPro(); return; }
    const rep = state.lastCheck;
    if (!rep || rep.noBoxes) return;
    const lines = [
      'SolidMask — ' + t('reportHead'),
      '==============================',
      t('repTime') + ': ' + new Date(rep.ts).toISOString(),
      t('repFile') + ': ' + (rep.fileName || ''),
      t('repSize') + ': ' + rep.width + ' x ' + rep.height,
      '',
      t('repTitle') + ': ' + (rep.score === 'pass' ? t('scorePass') : rep.score === 'warn' ? t('scoreWarn') : t('scoreFail')) + ' — ' + (rep.score === 'pass' ? t('repScorePass') : rep.score === 'warn' ? t('repScoreWarn') : t('repScoreFail')),
      t('repSolid') + ': ' + (rep.solidOK ? t('scorePass') : t('repSolidFail')),
      t('repBoxes') + ': ' + rep.boxes,
      t('repLeaks') + ': ' + (rep.ocr ? rep.ocr.leaks : 'n/a'),
      t('repSensitiveVisible') + ': ' + (rep.ocr ? (rep.ocr.sensitiveVisible || 0) : 'n/a'),
      t('repVisible') + ': ' + (rep.ocr ? rep.ocr.visible : 'n/a'),
      t('repLowConf') + ': ' + (rep.ocr ? (rep.ocr.lowConf || 0) : 'n/a'),
      rep.ocrErr ? t('repOcrOff') + ': ' + rep.ocrErr : '',
      t('repHash') + ': ' + (rep.hash || 'n/a'),
      '',
      t('autoReportLead'),
      t('repNote'),
    ].filter((x) => x !== '');
    const blob = new Blob([lines.join('\n') + '\n'], { type: 'text/plain;charset=utf-8' });
    downloadBlob(blob, outputName('report.txt').replace('solidmask-', 'solidmask-report-'));
  }

  /* ------------------------------------------------------------------ */
  /* License / Pro                                                       */
  /* ------------------------------------------------------------------ */
  async function hmac8(msg) {
    if (!window.crypto || !window.crypto.subtle) throw new Error('no-crypto');
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(LICENSE_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const sig = await crypto.subtle.sign('HMAC', key, enc.encode(msg));
    return Array.from(new Uint8Array(sig)).slice(0, 4).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  async function verifyKey(k) {
    const m = LICENSE_RE.exec((k || '').trim().toUpperCase());
    if (!m) return false;
    return (await hmac8(m[1])) === m[2];
  }

  function setProMsg(text, cls) {
    proMsg.textContent = text || '';
    proMsg.className = 'msg' + (cls ? ' ' + cls : '');
  }

  function openPro() {
    proModal.classList.remove('hidden');
    setProMsg(state.isPro ? t('licenseOk') : '', state.isPro ? 'ok' : '');
  }
  function closePro() { proModal.classList.add('hidden'); }

  async function activate() {
    const k = licenseInput.value.trim().toUpperCase();
    try {
      const ok = await verifyKey(k);
      if (ok) {
        state.isPro = true;
        state.license = k;
        try { localStorage.setItem(PRO_KEY, k); } catch (e) {}
        setProMsg(t('licenseOk'), 'ok');
        updateProUI();
        updateButtons();
        renderReport();
        setTimeout(closePro, 900);
      } else {
        setProMsg(t('licenseBad'), 'bad');
      }
    } catch (e) {
      setProMsg(t('licenseNoCrypto'), 'bad');
    }
  }

  async function restoreLicense() {
    let k = '';
    try { k = localStorage.getItem(PRO_KEY) || ''; } catch (e) {}
    if (!k) return;
    try {
      if (await verifyKey(k)) {
        state.isPro = true;
        state.license = k;
      }
    } catch (e) {}
    updateProUI();
    updateButtons();
  }

  /* ------------------------------------------------------------------ */
  /* Wire up                                                             */
  /* ------------------------------------------------------------------ */
  langSelect.addEventListener('change', () => {
    lang = SUPPORTED.includes(langSelect.value) ? langSelect.value : 'en';
    try { localStorage.setItem('solidmask_lang', lang); } catch (e) {}
    applyI18n();
  });

  $('#pickBtn').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) loadFile(f);
    e.target.value = '';
  });

  // drag & drop
  ['dragenter', 'dragover'].forEach((ev) => {
    document.addEventListener(ev, (e) => {
      if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
        e.preventDefault();
        dropzone.classList.add('drag');
      }
    });
  });
  ['dragleave', 'drop'].forEach((ev) => {
    document.addEventListener(ev, (e) => {
      if (ev === 'dragleave' && e.relatedTarget) return;
      dropzone.classList.remove('drag');
    });
  });
  document.addEventListener('drop', (e) => {
    if (!e.dataTransfer) return;
    const f = Array.from(e.dataTransfer.files || []).find((x) => x.type.startsWith('image/'));
    if (f) { e.preventDefault(); loadFile(f); }
  });

  // paste image
  window.addEventListener('paste', (e) => {
    const items = (e.clipboardData && e.clipboardData.items) || [];
    for (const it of items) {
      if (it.type && it.type.startsWith('image/')) {
        const f = it.getAsFile();
        if (f) { e.preventDefault(); loadFile(f); break; }
      }
    }
  });

  $('#undoBtn').addEventListener('click', undo);
  $('#redoBtn').addEventListener('click', redo);
  $('#clearBtn').addEventListener('click', () => {
    if (!state.boxes.length) return;
    pushUndo();
    state.boxes = [];
    state.selected = -1;
    invalidateCheck();
    render();
    renderBoxList();
    updateButtons();
  });
  $('#newBtn').addEventListener('click', () => fileInput.click());

  checkBtn.addEventListener('click', runCheck);
  autoMaskBtn.addEventListener('click', autoMask);
  reportDl.addEventListener('click', downloadReport);
  $('#exportPng').addEventListener('click', () => exportImage('image/png'));
  $('#exportJpg').addEventListener('click', () => exportImage('image/jpeg'));
  $('#copyBtn').addEventListener('click', copyImage);

  proBtn.addEventListener('click', openPro);
  $('#footerPro').addEventListener('click', (e) => { e.preventDefault(); openPro(); });
  $('#proClose').addEventListener('click', closePro);
  proModal.addEventListener('click', (e) => { if (e.target === proModal) closePro(); });
  $('#activateBtn').addEventListener('click', activate);
  licenseInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') activate(); });
  $('#buyBtn').addEventListener('click', () => {
    if (BUY_URL) window.open(BUY_URL, '_blank', 'noopener');
    else {
      setProMsg('Checkout link is not configured yet — open an issue on GitHub to get a license key.', 'bad');
    }
  });

  /* ------------------------------------------------------------------ */
  /* Init                                                                */
  /* ------------------------------------------------------------------ */
  applyI18n();
  restoreLicense();
  // expose state for debugging / e2e tests (not used by the UI)
  window.__solidmask = state;

  // PWA service worker (offline after first load)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
