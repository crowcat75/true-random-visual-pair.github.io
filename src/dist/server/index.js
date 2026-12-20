const INDEX_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"color-scheme\" content=\"light\">\n  <meta name=\"description\" content=\"Two independent random images from Wikimedia Commons and Internet Archive.\">\n  <link rel=\"icon\" type=\"image/svg+xml\" href=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%224%22%20fill%3D%22%23171713%22%2F%3E%3Cpath%20fill%3D%22%23d9ff43%22%20d%3D%22M5%207h9v18H5zm13%200h9v18h-9z%22%2F%3E%3C%2Fsvg%3E\">\n  <title>True Random Visual Pair v0.5</title>\n\n  <style>\n    :root {\n      --paper: #f3f1eb;\n      --panel: #faf9f5;\n      --ink: #171713;\n      --muted: #68675f;\n      --line: #cbc8bd;\n      --frame: #11110f;\n      --accent: #d9ff43;\n      --lock: #ff6a00;\n      --danger: #a42b20;\n      --radius: 0.25rem;\n    }\n\n    * {\n      box-sizing: border-box;\n    }\n\n    html {\n      min-width: 18rem;\n      background: var(--paper);\n    }\n\n    body {\n      margin: 0;\n      color: var(--ink);\n      background:\n        linear-gradient(rgba(23, 23, 19, 0.035) 1px, transparent 1px),\n        var(--paper);\n      background-size: 100% 2rem;\n      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n      line-height: 1.5;\n    }\n\n    a {\n      color: inherit;\n      text-decoration-thickness: 0.08em;\n      text-underline-offset: 0.16em;\n    }\n\n    a:hover {\n      text-decoration-thickness: 0.14em;\n    }\n\n    button,\n    a {\n      -webkit-tap-highlight-color: transparent;\n    }\n\n    button:focus-visible,\n    a:focus-visible {\n      outline: 0.2rem solid var(--ink);\n      outline-offset: 0.2rem;\n    }\n\n    .app {\n      width: 100%;\n      min-height: 100vh;\n      padding: clamp(1rem, 2.5vw, 2.5rem);\n    }\n\n    .masthead {\n      width: min(100%, 2024px);\n      margin: 0 auto clamp(1.5rem, 3vw, 3rem);\n      padding-bottom: 1.25rem;\n      border-bottom: 1px solid var(--ink);\n      display: grid;\n      grid-template-columns: minmax(0, 1fr) minmax(16rem, 34rem);\n      align-items: end;\n      gap: 2rem;\n    }\n\n    .eyebrow,\n    .visual-index,\n    .status,\n    .metadata dt,\n    .version,\n    .footer-note {\n      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", monospace;\n      letter-spacing: 0.075em;\n      text-transform: uppercase;\n    }\n\n    .eyebrow {\n      margin: 0 0 0.55rem;\n      color: var(--muted);\n      font-size: 0.72rem;\n      font-weight: 700;\n    }\n\n    h1 {\n      max-width: 14ch;\n      margin: 0;\n      font-size: clamp(2.15rem, 5.5vw, 6.6rem);\n      font-weight: 850;\n      letter-spacing: -0.065em;\n      line-height: 0.86;\n      text-wrap: balance;\n    }\n\n    .intro {\n      margin: 0;\n      color: var(--muted);\n      font-size: clamp(0.9rem, 1.3vw, 1.05rem);\n    }\n\n    .intro strong {\n      color: var(--ink);\n      font-weight: 700;\n    }\n\n    .toolbar {\n      flex-wrap: wrap;\n      width: min(100%, 2024px);\n      margin: 0 auto 1rem;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 1rem;\n    }\n\n    .source-picker {\n      display: inline-flex;\n      align-items: center;\n      gap: 0.6rem;\n      margin-left: auto;\n      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n      font-size: 0.7rem;\n      font-weight: 700;\n      letter-spacing: 0.065em;\n      text-transform: uppercase;\n    }\n\n    .source-picker select {\n      background: var(--panel);\n      border: 1px solid var(--ink);\n      border-radius: 0.15rem;\n      padding: 0.5rem 0.65rem;\n      color: var(--ink);\n      font: inherit;\n      cursor: pointer;\n    }\n\n    .source-picker select:focus-visible {\n      outline: 0.15rem solid var(--ink);\n      outline-offset: 0.15rem;\n    }\n\n    .status {\n      min-height: 1.5rem;\n      display: inline-flex;\n      align-items: center;\n      gap: 0.65rem;\n      color: var(--muted);\n      font-size: 0.72rem;\n      font-weight: 700;\n    }\n\n    .status-dot {\n      width: 0.65rem;\n      height: 0.65rem;\n      flex: 0 0 auto;\n      border: 1px solid currentColor;\n      border-radius: 50%;\n      background: transparent;\n    }\n\n    .app[data-state=\"loading\"] .status-dot {\n      border-color: var(--ink);\n      border-right-color: transparent;\n      animation: spin 0.8s linear infinite;\n    }\n\n    .app[data-state=\"ready\"] .status-dot {\n      border-color: var(--ink);\n      background: var(--accent);\n    }\n\n    .app[data-state=\"error\"] .status,\n    .app[data-state=\"error\"] .status-dot {\n      color: var(--danger);\n    }\n\n    .version {\n      color: var(--muted);\n      font-size: 0.68rem;\n      font-weight: 700;\n    }\n\n    .error-panel {\n      width: min(100%, 2024px);\n      margin: 0 auto 1rem;\n      padding: 0.9rem 1rem;\n      border: 1px solid var(--danger);\n      background: #fff5f1;\n      color: var(--danger);\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 1rem;\n    }\n\n    .error-panel[hidden] {\n      display: none;\n    }\n\n    .error-panel p {\n      margin: 0;\n      font-size: 0.9rem;\n      font-weight: 650;\n    }\n\n    .text-button {\n      flex: 0 0 auto;\n      padding: 0.35rem 0;\n      border: 0;\n      border-bottom: 1px solid currentColor;\n      color: inherit;\n      background: transparent;\n      font: 750 0.75rem/1 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n      letter-spacing: 0.06em;\n      cursor: pointer;\n    }\n\n    .pair-grid {\n      width: min(100%, 2024px);\n      margin: 0 auto;\n      display: grid;\n      grid-template-columns: repeat(2, minmax(0, 1000px));\n      justify-content: center;\n      gap: clamp(1rem, 1.7vw, 1.5rem);\n    }\n\n    .visual-panel {\n      min-width: 0;\n    }\n\n    .visual-heading {\n      min-height: 2rem;\n      display: grid;\n      grid-template-columns: minmax(5rem, 1fr) auto minmax(5rem, 1fr);\n      align-items: center;\n      gap: 1rem;\n      border-top: 1px solid var(--ink);\n    }\n\n    .visual-index {\n      margin: 0;\n      font-size: 0.78rem;\n      font-weight: 800;\n    }\n\n    .page-id {\n      justify-self: end;\n      color: var(--muted);\n      font: 600 0.66rem/1 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n    }\n\n    .lock-button {\n      min-width: 5.6rem;\n      padding: 0.34rem 0.55rem;\n      border: 1px solid transparent;\n      border-radius: 0.15rem;\n      color: var(--muted);\n      background: transparent;\n      font: 800 0.66rem/1 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n      letter-spacing: 0.075em;\n      cursor: pointer;\n    }\n\n    .lock-button:hover {\n      border-color: var(--ink);\n      color: var(--ink);\n    }\n\n    .visual-panel[data-locked=\"true\"] .lock-button {\n      border-color: var(--lock);\n      color: #fff;\n      background: var(--lock);\n    }\n\n    .image-frame {\n      position: relative;\n      isolation: isolate;\n      width: 100%;\n      max-width: 1000px;\n      aspect-ratio: 1 / 1;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      border: 1px solid var(--ink);\n      background: var(--frame);\n    }\n\n    .visual-panel[data-locked=\"true\"] .image-frame {\n      border-color: var(--lock);\n      box-shadow: inset 0 0 0 0.3rem var(--lock);\n    }\n\n    .visual-panel[data-locked=\"true\"] .image-frame::before {\n      content: \"LOCKED\";\n      position: absolute;\n      z-index: 3;\n      top: 0.65rem;\n      left: 0.65rem;\n      padding: 0.38rem 0.52rem;\n      color: #fff;\n      background: var(--lock);\n      font: 850 0.66rem/1 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n      letter-spacing: 0.08em;\n    }\n\n    .image-frame::after {\n      content: \"\";\n      position: absolute;\n      z-index: 2;\n      inset: 0;\n      pointer-events: none;\n      background: rgba(243, 241, 235, 0.28);\n      opacity: 0;\n      transition: opacity 150ms ease;\n    }\n\n    .app[data-state=\"loading\"][data-has-pair=\"true\"] .visual-panel:not([data-locked=\"true\"]) .image-frame::after {\n      opacity: 1;\n    }\n\n    .image-frame img {\n      display: block;\n      max-width: 100%;\n      max-height: 100%;\n      width: auto;\n      height: auto;\n      object-fit: contain;\n    }\n\n    .placeholder {\n      position: absolute;\n      inset: 0;\n      display: grid;\n      place-items: center;\n      padding: 1rem;\n      color: #9a998f;\n      background:\n        linear-gradient(135deg, transparent 49.75%, #24241f 50%, transparent 50.25%),\n        linear-gradient(45deg, transparent 49.75%, #24241f 50%, transparent 50.25%),\n        var(--frame);\n      background-size: 2.5rem 2.5rem;\n      font: 700 0.7rem/1.4 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n      letter-spacing: 0.08em;\n      text-align: center;\n      text-transform: uppercase;\n    }\n\n    .metadata {\n      margin: 0;\n      border-bottom: 1px solid var(--ink);\n      background: rgba(250, 249, 245, 0.8);\n    }\n\n    .metadata-row {\n      display: grid;\n      grid-template-columns: 5.4rem minmax(0, 1fr);\n      gap: 0.75rem;\n      padding: 0.62rem 0;\n      border-top: 1px solid var(--line);\n    }\n\n    .metadata-row:first-child {\n      border-top-color: var(--ink);\n    }\n\n    .metadata dt {\n      color: var(--muted);\n      font-size: 0.64rem;\n      font-weight: 750;\n    }\n\n    .metadata dd {\n      min-width: 0;\n      margin: 0;\n      overflow-wrap: anywhere;\n      font-size: 0.78rem;\n    }\n\n    .metadata a[hidden] {\n      display: none;\n    }\n\n    .metadata-value[hidden] {\n      display: none;\n    }\n\n    .actions {\n      width: min(100%, 2024px);\n      margin: clamp(1.5rem, 3vw, 3rem) auto 0;\n      display: grid;\n      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n      align-items: center;\n      gap: 1rem;\n    }\n\n    .actions::before,\n    .actions::after {\n      content: \"\";\n      height: 1px;\n      background: var(--ink);\n    }\n\n    .reroll-button {\n      min-width: min(17rem, 80vw);\n      min-height: 3.3rem;\n      padding: 0.8rem 1.5rem;\n      border: 1px solid var(--ink);\n      border-radius: var(--radius);\n      color: var(--paper);\n      background: var(--ink);\n      box-shadow: 0.32rem 0.32rem 0 var(--accent);\n      font: 800 0.88rem/1 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n      letter-spacing: 0.075em;\n      cursor: pointer;\n      transition: transform 100ms ease, box-shadow 100ms ease, color 100ms ease, background 100ms ease;\n    }\n\n    .reroll-button:hover {\n      color: var(--ink);\n      background: var(--accent);\n    }\n\n    .reroll-button:active {\n      transform: translate(0.2rem, 0.2rem);\n      box-shadow: 0.12rem 0.12rem 0 var(--accent);\n    }\n\n    .app[data-state=\"loading\"] .reroll-button {\n      color: var(--ink);\n      background: var(--accent);\n    }\n\n    .footer-note {\n      width: min(100%, 2024px);\n      margin: 1.35rem auto 0;\n      color: var(--muted);\n      font-size: 0.62rem;\n      text-align: center;\n    }\n\n    @keyframes spin {\n      to { transform: rotate(1turn); }\n    }\n\n    @media (max-width: 820px) {\n      .masthead {\n        grid-template-columns: 1fr;\n        align-items: start;\n        gap: 1.2rem;\n      }\n\n      h1 {\n        max-width: 12ch;\n      }\n\n      .pair-grid {\n        grid-template-columns: minmax(0, 1fr);\n        gap: 2rem;\n      }\n\n      .toolbar {\n        align-items: flex-start;\n      }\n    }\n\n    @media (max-width: 480px) {\n      .visual-heading {\n        grid-template-columns: minmax(4.5rem, 1fr) auto minmax(4.5rem, 1fr);\n        gap: 0.45rem;\n      }\n\n      .lock-button {\n        min-width: 4.8rem;\n        padding-inline: 0.35rem;\n      }\n\n      .page-id {\n        font-size: 0.58rem;\n      }\n\n      .visual-index {\n        font-size: 0.7rem;\n      }\n\n      .source-picker {\n        width: 100%;\n        justify-content: space-between;\n      }\n\n      .source-picker select {\n        max-width: 76%;\n      }\n\n      .app {\n        padding: 0.85rem;\n      }\n\n      .toolbar,\n      .error-panel {\n        align-items: flex-start;\n        flex-direction: column;\n      }\n\n      .metadata-row {\n        grid-template-columns: 4.5rem minmax(0, 1fr);\n      }\n\n      .actions {\n        grid-template-columns: 1fr;\n      }\n\n      .actions::before,\n      .actions::after {\n        display: none;\n      }\n\n      .reroll-button {\n        width: 100%;\n        min-width: 0;\n      }\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n      *,\n      *::before,\n      *::after {\n        scroll-behavior: auto !important;\n        transition-duration: 0.01ms !important;\n        animation-duration: 0.01ms !important;\n        animation-iteration-count: 1 !important;\n      }\n    }\n  </style>\n</head>\n\n<body>\n  <main class=\"app\" id=\"app\" data-state=\"idle\" data-has-pair=\"false\" aria-busy=\"false\">\n    <header class=\"masthead\">\n      <div>\n        <p class=\"eyebrow\">Wikimedia Commons + Internet Archive / Unfiltered pair draw</p>\n        <h1>TRUE RANDOM VISUAL PAIR</h1>\n      </div>\n      <p class=\"intro\">\n        Two <strong>independent image draws</strong> from the selected source.\n        No semantic, aesthetic, keyword, or resolution filtering. Only file compatibility,\n        availability, and same-pair duplication are checked. Lock either side to preserve it while\n        rerolling the other. Internet Archive draws are distributed across search windows and collections.\n      </p>\n    </header>\n\n    <div class=\"toolbar\">\n      <div class=\"status\" id=\"status\" role=\"status\" aria-live=\"polite\" aria-atomic=\"true\">\n        <span class=\"status-dot\" aria-hidden=\"true\"></span>\n        <span id=\"status-text\">READY TO DRAW</span>\n      </div>\n      <label class=\"source-picker\" for=\"source-mode\">\n        SOURCE\n        <select id=\"source-mode\" aria-label=\"Random image source\">\n          <option value=\"commons\" selected>WIKIMEDIA COMMONS ONLY</option>\n          <option value=\"archive\">INTERNET ARCHIVE ONLY</option>\n        </select>\n      </label>\n      <span class=\"version\">v0.5</span>\n    </div>\n\n    <section class=\"error-panel\" id=\"error-panel\" role=\"alert\" hidden>\n      <p id=\"error-message\">Could not load random images.</p>\n      <button class=\"text-button\" id=\"try-again-button\" type=\"button\">TRY AGAIN</button>\n    </section>\n\n    <section class=\"pair-grid\" aria-label=\"Random image pair\">\n      <article class=\"visual-panel\" id=\"image-a-panel\" data-locked=\"false\" aria-labelledby=\"image-a-heading\">\n        <div class=\"visual-heading\">\n          <h2 class=\"visual-index\" id=\"image-a-heading\">IMAGE A</h2>\n          <button class=\"lock-button\" id=\"image-a-lock\" type=\"button\" aria-pressed=\"false\">LOCK</button>\n          <span class=\"page-id\" id=\"image-a-page-id\">IMAGE ID —</span>\n        </div>\n        <div class=\"image-frame\" id=\"image-a-frame\">\n          <span class=\"placeholder\">Awaiting random image A</span>\n        </div>\n        <dl class=\"metadata\">\n          <div class=\"metadata-row\">\n            <dt>File</dt>\n            <dd id=\"image-a-file\">—</dd>\n          </div>\n          <div class=\"metadata-row\">\n            <dt>Author</dt>\n            <dd id=\"image-a-author\">—</dd>\n          </div>\n          <div class=\"metadata-row\">\n            <dt>License</dt>\n            <dd>\n              <span class=\"metadata-value\" id=\"image-a-license\">—</span>\n              <a id=\"image-a-license-link\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\" hidden></a>\n            </dd>\n          </div>\n          <div class=\"metadata-row\">\n            <dt>Source</dt>\n            <dd><a id=\"image-a-source\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Wikimedia Commons</a></dd>\n          </div>\n        </dl>\n      </article>\n\n      <article class=\"visual-panel\" id=\"image-b-panel\" data-locked=\"false\" aria-labelledby=\"image-b-heading\">\n        <div class=\"visual-heading\">\n          <h2 class=\"visual-index\" id=\"image-b-heading\">IMAGE B</h2>\n          <button class=\"lock-button\" id=\"image-b-lock\" type=\"button\" aria-pressed=\"false\">LOCK</button>\n          <span class=\"page-id\" id=\"image-b-page-id\">IMAGE ID —</span>\n        </div>\n        <div class=\"image-frame\" id=\"image-b-frame\">\n          <span class=\"placeholder\">Awaiting random image B</span>\n        </div>\n        <dl class=\"metadata\">\n          <div class=\"metadata-row\">\n            <dt>File</dt>\n            <dd id=\"image-b-file\">—</dd>\n          </div>\n          <div class=\"metadata-row\">\n            <dt>Author</dt>\n            <dd id=\"image-b-author\">—</dd>\n          </div>\n          <div class=\"metadata-row\">\n            <dt>License</dt>\n            <dd>\n              <span class=\"metadata-value\" id=\"image-b-license\">—</span>\n              <a id=\"image-b-license-link\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\" hidden></a>\n            </dd>\n          </div>\n          <div class=\"metadata-row\">\n            <dt>Source</dt>\n            <dd><a id=\"image-b-source\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Wikimedia Commons</a></dd>\n          </div>\n        </dl>\n      </article>\n    </section>\n\n    <div class=\"actions\">\n      <button class=\"reroll-button\" id=\"reroll-button\" type=\"button\">REROLL BOTH</button>\n    </div>\n\n    <p class=\"footer-note\">Recent draws are avoided in this session · No accounts · No analytics</p>\n  </main>\n\n<script type=\"module\">\n    \"use strict\";\n\n    const $ = id => document.getElementById(id);\n    const ui = {\n      app: $(\"app\"), status: $(\"status-text\"), error: $(\"error-panel\"),\n      message: $(\"error-message\"), reroll: $(\"reroll-button\"),\n      source: $(\"source-mode\"), retry: $(\"try-again-button\"),\n    };\n    for (const side of [\"A\", \"B\"]) {\n      const prefix = `image-${side.toLowerCase()}`;\n      ui[side] = {\n        panel: $(`${prefix}-panel`), frame: $(`${prefix}-frame`),\n        lock: $(`${prefix}-lock`), id: $(`${prefix}-page-id`),\n        file: $(`${prefix}-file`), author: $(`${prefix}-author`),\n        license: $(`${prefix}-license`), licenseLink: $(`${prefix}-license-link`),\n        source: $(`${prefix}-source`),\n      };\n    }\n\n    let pair = null;\n    let controller = null;\n    let generation = 0;\n    const locked = { A: false, B: false };\n    const history = { items: [], collections: [], creators: [] };\n\n    function remember(image) {\n      if (image.sourceLabel !== \"Internet Archive\") return;\n      for (const [list, value, limit] of [\n        [history.items, image.itemId, 18],\n        [history.collections, image.collectionKey, 12],\n        [history.creators, image.creatorKey, 12],\n      ]) {\n        if (!value) continue;\n        const index = list.indexOf(value);\n        if (index >= 0) list.splice(index, 1);\n        list.unshift(value);\n        list.length = Math.min(list.length, limit);\n      }\n    }\n\n    function updateLocks() {\n      for (const side of [\"A\", \"B\"]) {\n        const target = ui[side], active = locked[side];\n        target.panel.dataset.locked = String(active);\n        target.lock.textContent = active ? \"LOCKED\" : \"LOCK\";\n        target.lock.setAttribute(\"aria-pressed\", String(active));\n        target.lock.setAttribute(\"aria-label\", `${active ? \"Unlock\" : \"Lock\"} image ${side}`);\n      }\n      const label = locked.A && locked.B ? \"UNLOCK ONE IMAGE TO REROLL\" :\n        locked.A ? \"REROLL IMAGE B\" : locked.B ? \"REROLL IMAGE A\" : \"REROLL BOTH\";\n      ui.reroll.textContent = label;\n      ui.reroll.setAttribute(\"aria-label\", label);\n      ui.reroll.disabled = locked.A && locked.B;\n    }\n\n    function setState(state, message) {\n      ui.app.dataset.state = state;\n      ui.app.dataset.hasPair = String(Boolean(pair));\n      ui.app.setAttribute(\"aria-busy\", String(state === \"loading\"));\n      ui.status.textContent = message;\n      ui.error.hidden = state !== \"error\";\n      for (const side of [\"A\", \"B\"]) ui[side].lock.disabled = state === \"loading\" || !pair;\n      if (state !== \"loading\") updateLocks();\n    }\n\n    function display(target, image, element) {\n      element.alt = `Random image: ${image.fileName}`;\n      element.draggable = false;\n      target.frame.replaceChildren(element);\n      target.id.textContent = image.idLabel;\n      target.file.textContent = image.fileName;\n      target.author.textContent = image.artist;\n      target.license.hidden = Boolean(image.licenseUrl);\n      target.licenseLink.hidden = !image.licenseUrl;\n      if (image.licenseUrl) {\n        target.licenseLink.href = image.licenseUrl;\n        target.licenseLink.textContent = image.licenseName;\n      } else {\n        target.licenseLink.removeAttribute(\"href\");\n        target.license.textContent = image.licenseName;\n      }\n      target.source.href = image.sourceUrl;\n      target.source.textContent = `${image.sourceLabel} ↗`;\n    }\n\n    function loadImage(url, signal) {\n      return new Promise((resolve, reject) => {\n        const image = new Image();\n        let done = false;\n        const finish = error => {\n          if (done) return;\n          done = true;\n          clearTimeout(timer);\n          signal.removeEventListener(\"abort\", abort);\n          image.onload = image.onerror = null;\n          if (error) {\n            image.removeAttribute(\"src\");\n            reject(error);\n          } else resolve(image);\n        };\n        const abort = () => finish(new DOMException(\"Aborted\", \"AbortError\"));\n        const timer = setTimeout(() => finish(new Error(\"Image timed out\")), 18000);\n        signal.addEventListener(\"abort\", abort, { once: true });\n        image.onload = () => finish(image.naturalWidth > 0 ? null : new Error(\"Empty image\"));\n        image.onerror = () => finish(new Error(\"Image failed to load\"));\n        image.decoding = \"async\";\n        image.referrerPolicy = \"no-referrer\";\n        image.src = url;\n        if (signal.aborted) abort();\n      });\n    }\n\n    async function draw(side, source, exclusion, signal) {\n      let lastError;\n      for (let attempt = 0; attempt < 3; attempt++) {\n        const url = new URL(\"/api/draw\", location.origin);\n        url.searchParams.set(\"source\", source);\n        url.searchParams.set(\"requestid\", crypto.randomUUID());\n        if (exclusion) url.searchParams.append(\"exclude\", exclusion);\n        if (pair?.[side]) url.searchParams.append(\"exclude\", pair[side].dedupeKey);\n        if (source === \"archive\") {\n          for (const [field, list] of [[\"avoidItem\", history.items],\n            [\"avoidCollection\", history.collections], [\"avoidCreator\", history.creators]]) {\n            for (const value of list) url.searchParams.append(field, value);\n          }\n        }\n        try {\n          const response = await fetch(url, { cache: \"no-store\", signal });\n          if (!response.ok) throw new Error(`Draw returned HTTP ${response.status}`);\n          const { image } = await response.json();\n          if (!image?.thumbnailUrl || image.dedupeKey === exclusion) throw new Error(\"Invalid draw\");\n          const element = await loadImage(image.thumbnailUrl, signal);\n          return { image, element };\n        } catch (error) {\n          if (signal.aborted) throw error;\n          lastError = error;\n        }\n      }\n      throw lastError || new Error(\"No image available\");\n    }\n\n    async function reroll() {\n      if (locked.A && locked.B) return;\n      controller?.abort();\n      controller = new AbortController();\n      const signal = controller.signal, current = ++generation;\n      const source = ui.source.value;\n      setState(\"loading\", pair ? \"REROLLING… CURRENT PAIR HELD UNTIL READY\" : \"DRAWING IMAGE A + IMAGE B…\");\n      ui.reroll.textContent = \"REROLLING…\";\n      try {\n        const nextA = locked.A ? null : await draw(\"A\", source, locked.B ? pair?.B.dedupeKey : null, signal);\n        const nextB = locked.B ? null : await draw(\"B\", source, nextA?.image.dedupeKey || pair?.A?.dedupeKey, signal);\n        if (current !== generation) return;\n        pair = { A: nextA?.image || pair?.A, B: nextB?.image || pair?.B };\n        if (nextA) display(ui.A, nextA.image, nextA.element);\n        if (nextB) display(ui.B, nextB.image, nextB.element);\n        if (nextA) remember(nextA.image);\n        if (nextB) remember(nextB.image);\n        setState(\"ready\", \"PAIR READY\");\n      } catch (error) {\n        if (signal.aborted || current !== generation) return;\n        console.error(\"Draw failed\", error);\n        ui.message.textContent = pair ?\n          \"Could not load random images. The previous pair is unchanged.\" :\n          \"Could not load random images.\";\n        setState(\"error\", \"DRAW FAILED\");\n      }\n    }\n\n    ui.source.value = new URL(location.href).searchParams.get(\"source\") === \"archive\" ? \"archive\" : \"commons\";\n    ui.reroll.addEventListener(\"click\", reroll);\n    ui.retry.addEventListener(\"click\", reroll);\n    for (const side of [\"A\", \"B\"]) {\n      ui[side].lock.addEventListener(\"click\", () => {\n        if (!pair) return;\n        locked[side] = !locked[side];\n        updateLocks();\n        ui.status.textContent = locked.A && locked.B ? \"BOTH IMAGES LOCKED\" : \"PAIR READY\";\n      });\n    }\n    ui.source.addEventListener(\"change\", () => {\n      locked.A = locked.B = false;\n      updateLocks();\n      reroll();\n    });\n    setState(\"idle\", \"READY TO DRAW\");\n    reroll();\n  </script>\n</body>\n</html>\n";
const ARCHIVE = "https://archive.org";
const COMMONS = "https://commons.wikimedia.org/w/api.php";
const AGENT = "True-Random-Visual-Pair/0.5 (+https://true-random-visual-pair.cr0wc4t.chatgpt.site)";
const TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const ORDERS = ["identifier asc", "identifier desc", "publicdate desc", "date asc", "downloads desc", "title asc"];
const MAX_BYTES = 8_000_000;

function response(body, status = 200, headers = {}) {
  return new Response(body, { status, headers: { "X-Content-Type-Options": "nosniff", ...headers } });
}
function json(data, status = 200) {
  return response(JSON.stringify(data), status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
}
function plain(value) {
  return (Array.isArray(value) ? value.join(", ") : String(value ?? ""))
    .replace(/<[^>]*>/g, " ").replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ").trim();
}
function safeUrl(value, host) {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" &&
      (!host || (Array.isArray(host) ? host.includes(url.hostname) : url.hostname === host)) ? url.href : "";
  } catch { return ""; }
}
function random(values) { return values[Math.floor(Math.random() * values.length)]; }
function shuffle(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
async function fetchJson(url) {
  const result = await fetch(url, { headers: { Accept: "application/json", "User-Agent": AGENT }, signal: AbortSignal.timeout(12000) });
  if (!result.ok) throw new Error(`Upstream HTTP ${result.status}`);
  return result.json();
}
async function commonsCandidate() {
  const url = new URL(COMMONS);
  url.search = new URLSearchParams({ action: "query", generator: "random", grnnamespace: "6", grnlimit: "1",
    prop: "imageinfo", iiprop: "url|mime|extmetadata", iiurlwidth: "1024",
    format: "json", formatversion: "2", requestid: crypto.randomUUID() }).toString();
  const page = (await fetchJson(url))?.query?.pages?.[0];
  const info = page?.imageinfo?.[0];
  const mimeType = String(info?.mime || "").toLowerCase();
  const thumbnailUrl = safeUrl(info?.thumburl, ["upload.wikimedia.org", "thumb.wikimedia.org"]);
  const originalUrl = safeUrl(info?.url, "upload.wikimedia.org");
  if (!page?.pageid || !TYPES.has(mimeType) || !thumbnailUrl || !originalUrl) return null;
  const id = String(page.pageid), ext = info.extmetadata || {};
  return { itemId: id, dedupeKey: `commons:${id}`, idLabel: `PAGE ID ${id}`,
    sourceLabel: "Wikimedia Commons", fileName: String(page.title || "Untitled").replace(/^File:/i, ""),
    mimeType, thumbnailUrl, originalUrl,
    sourceUrl: safeUrl(info.descriptionurl, "commons.wikimedia.org") ||
      `https://commons.wikimedia.org/wiki/${encodeURIComponent(String(page.title || ""))}`,
    artist: plain(ext.Artist?.value) || "Unknown",
    licenseName: plain(ext.LicenseShortName?.value) || "Not specified — check source",
    licenseUrl: safeUrl(ext.LicenseUrl?.value) };
}
function validItem(value) { return /^[A-Za-z0-9._-]{1,200}$/.test(value); }
function validName(value) {
  return typeof value === "string" && value.length > 0 && value.length <= 400 &&
    !value.includes("\\") && !value.split("/").some(part => !part || part === "." || part === "..") &&
    /\.(?:jpe?g|png|webp)$/i.test(value);
}
function fileUrl(item, name) {
  return `${ARCHIVE}/download/${encodeURIComponent(item)}/${name.split("/").map(encodeURIComponent).join("/")}`;
}
function imageUrl(item, name) { return `/api/archive/image?${new URLSearchParams({ item, name })}`; }
function key(value) { return plain(value).toLowerCase().slice(0, 180); }
function keys(value) { return (Array.isArray(value) ? value : value ? [value] : []).map(key).filter(Boolean); }

async function archiveItem(item, avoid) {
  const data = await fetchJson(`${ARCHIVE}/metadata/${encodeURIComponent(item)}`);
  if (!data?.metadata || !Array.isArray(data.files)) return null;
  const m = data.metadata, collectionKey = keys(m.collection)[0] || "", creatorKey = key(m.creator);
  if (avoid.avoidCollections.has(collectionKey) || avoid.avoidCreators.has(creatorKey)) return null;
  const files = data.files.filter(f => validName(f?.name) && f.private !== "true" &&
    Number(f.size) > 0 && Number(f.size) <= MAX_BYTES);
  const regular = files.filter(f => !/^__ia_thumb/i.test(f.name));
  const originals = regular.filter(f => f.source === "original");
  const pool = originals.length ? originals : regular.length ? regular : files;
  if (!pool.length) return null;
  const selected = random(pool);
  const original = selected.source === "original" ? selected :
    data.files.find(f => f.name === selected.original && validName(f.name)) || selected;
  const thumbnail = files.find(f => f.original === original.name && /thumb/i.test(f.name) &&
    Number(f.size) <= 3_000_000) || selected;
  const licenseUrl = safeUrl(m.licenseurl), rights = plain(m.license || m.rights);
  return { itemId: item, dedupeKey: `archive:${item}/${selected.name}`, idLabel: `ITEM ${item}`,
    sourceLabel: "Internet Archive", collectionKey, creatorKey,
    fileName: selected.name,
    mimeType: /\.png$/i.test(thumbnail.name) ? "image/png" : /\.webp$/i.test(thumbnail.name) ? "image/webp" : "image/jpeg",
    thumbnailUrl: imageUrl(item, thumbnail.name), originalUrl: fileUrl(item, original.name),
    sourceUrl: `${ARCHIVE}/details/${encodeURIComponent(item)}`,
    artist: plain(m.creator) || "Unknown",
    licenseName: rights ? rights.slice(0, 400) : licenseUrl ? "See license" : "Not specified — check item",
    licenseUrl };
}
async function archiveCandidate(avoid) {
  const url = new URL("/advancedsearch.php", ARCHIVE);
  url.searchParams.set("q", "mediatype:image");
  url.searchParams.set("rows", "50");
  url.searchParams.set("page", String(1 + Math.floor(Math.random() * 40)));
  url.searchParams.set("output", "json");
  for (const field of ["identifier", "collection", "creator"]) url.searchParams.append("fl[]", field);
  url.searchParams.append("sort[]", random(ORDERS));
  const groups = new Map();
  for (const doc of shuffle((await fetchJson(url))?.response?.docs || [])) {
    const item = String(doc?.identifier || "");
    if (!validItem(item) || avoid.excludeItems.has(item)) continue;
    const collection = keys(doc.collection)[0] || "", creator = key(doc.creator);
    if ((collection && avoid.avoidCollections.has(collection)) || (creator && avoid.avoidCreators.has(creator))) continue;
    const group = collection || `item:${item}`;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(item);
  }
  // Rotate collections before trying another image in the same collection.
  const batches = shuffle([...groups.values()]);
  for (let round = 0; round < 12; round++) {
    for (const batch of batches) {
      const item = batch.shift();
      if (!item) continue;
      try {
        const candidate = await archiveItem(item, avoid);
        if (candidate) return candidate;
      } catch { /* Try the next sampled item. */ }
    }
  }
  return null;
}
async function draw(source, avoid) {
  let lastError;
  for (let i = 0; i < 6; i++) {
    try {
      const candidate = source === "archive" ? await archiveCandidate(avoid) : await commonsCandidate();
      if (candidate && !avoid.excludeKeys.has(candidate.dedupeKey)) return candidate;
    } catch (error) { lastError = error; }
  }
  throw new Error(`Could not acquire ${source}: ${lastError?.message || "no candidate"}`);
}
function querySet(url, name) {
  return new Set(url.searchParams.getAll(name).map(v => v.slice(0, 240)).filter(Boolean).slice(0, 12));
}
async function archiveImage(url) {
  const item = url.searchParams.get("item") || "", name = url.searchParams.get("name") || "";
  if (!validItem(item) || !validName(name)) return response("Invalid image", 400);
  try {
    const upstream = await fetch(fileUrl(item, name), {
      headers: { Accept: "image/jpeg,image/png,image/webp", "User-Agent": AGENT },
      signal: AbortSignal.timeout(15000),
    });
    if (!upstream.ok) return response("Image unavailable", 502);
    const type = (upstream.headers.get("content-type") || "").split(";", 1)[0].toLowerCase();
    const size = Number(upstream.headers.get("content-length") || 0);
    if (!TYPES.has(type) || size > MAX_BYTES) {
      upstream.body?.cancel();
      return response("Unsupported image", 502);
    }
    return response(upstream.body, 200, { "Content-Type": type,
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" });
  } catch { return response("Image unavailable", 502); }
}
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "GET") return response("Method Not Allowed", 405, { Allow: "GET" });
    if (url.pathname === "/api/archive/image") return archiveImage(url);
    if (url.pathname === "/api/draw") {
      const source = url.searchParams.get("source") === "archive" ? "archive" : "commons";
      try {
        return json({ image: await draw(source, {
          excludeKeys: querySet(url, "exclude"), excludeItems: querySet(url, "avoidItem"),
          avoidCollections: querySet(url, "avoidCollection"), avoidCreators: querySet(url, "avoidCreator"),
        }) });
      } catch (error) {
        console.error(`Draw ${source} failed: ${error?.message || error}`);
        return json({ error: "Could not load a random image." }, 502);
      }
    }
    if (url.pathname !== "/" && url.pathname !== "/index.html") return response("Not Found", 404);
    return response(INDEX_HTML, 200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store",
      "Content-Security-Policy": "default-src 'self'; img-src 'self' data: https://upload.wikimedia.org https://thumb.wikimedia.org; connect-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://chatgpt.com https://*.chatgpt.com",
      "Referrer-Policy": "no-referrer" });
  },
};
