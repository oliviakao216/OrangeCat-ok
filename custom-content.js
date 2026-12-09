const LINE_UTM     = "https://lin.ee/Q7aV9By?utm_source=orangecat_website&utm_medium=social&utm_campaign=footer&utm_content=line";
const LINE_BTN_UTM = "https://lin.ee/Q7aV9By?utm_source=orangecat_website&utm_medium=contact_button&utm_campaign=contact&utm_content=line_friend";
const IG_UTM       = "https://www.instagram.com/littleorangecat216/?utm_source=orangecat_website&utm_medium=social&utm_campaign=footer&utm_content=instagram";
const THREADS_UTM  = "https://www.threads.com/@littleorangecat216?utm_source=orangecat_website&utm_medium=social&utm_campaign=footer&utm_content=threads";
const FB_UTM       = "https://www.facebook.com/people/%E5%B0%8F%E6%A9%98%E7%9A%84%E7%95%B0%E6%83%B3%E4%B8%96%E7%95%8C/61587019663025/?utm_source=orangecat_website&utm_medium=social&utm_campaign=footer&utm_content=facebook";

const TOOLS = [
  {
    name: "StickerFlow 貼圖創作者工具",
    desc: "簡化貼圖創作流程，快速發表你自己的可愛角色",
    url: "https://sticker-flow-ok.replit.app?utm_source=orangecat_website&utm_medium=tool_card&utm_campaign=tool_showcase&utm_content=stickerflow",
    iconBg: "#A855F7",
    iconChar: "貼",
  },
  {
    name: "生活事件簿",
    desc: "無壓力生活紀錄，把日常大小事溫柔留存",
    url: "https://workshield-ok.replit.app?utm_source=orangecat_website&utm_medium=tool_card&utm_campaign=tool_showcase&utm_content=workshield",
    iconBg: "#EF4444",
    iconChar: "生",
  },
  {
    name: "管灌洗腎營養協助系統",
    desc: "專為管灌與洗腎病患設計的照護、採購與評估工具",
    url: "https://dialysis-ok.replit.app?utm_source=orangecat_website&utm_medium=tool_card&utm_campaign=tool_showcase&utm_content=dialysis",
    iconBg: "#22C55E",
    iconChar: "營",
  },
  {
    name: "卡智慧 CardWise",
    desc: "全台信用卡資訊智慧彙整（AI 體驗版測試中！）",
    url: "https://cardwise-ok.replit.app?utm_source=orangecat_website&utm_medium=tool_card&utm_campaign=tool_showcase&utm_content=cardwise",
    iconBg: "#3B82F6",
    iconChar: "卡",
  },
  {
    name: "健康指數紀錄 ✨",
    desc: "生命指數與檢查數據彙整（內部測試中，敬請期待）",
    url: "https://healthtracker-ok.replit.app?utm_source=orangecat_website&utm_medium=tool_card&utm_campaign=tool_showcase&utm_content=healthtracker",
    iconBg: "#F59E0B",
    iconChar: "健",
    comingSoon: true,
  },
];

/* ─── SVG 品牌 icon（白色） ─── */
const ICON_LINE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="22" height="22"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>`;

const ICON_IG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="20" height="20"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`;

const ICON_THREADS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="20" height="20"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10h5v-2h-5c-4.34 0-8-3.66-8-8s3.66-8 8-8 8 3.66 8 8v1.43c0 .79-.71 1.57-1.5 1.57s-1.5-.78-1.5-1.57V12c0-2.76-2.24-5-5-5s-5 2.24-5 5 2.24 5 5 5c1.38 0 2.64-.56 3.54-1.47.65.89 1.77 1.47 2.96 1.47 1.97 0 3.5-1.6 3.5-3.57V12c0-5.52-4.48-10-10-10zm0 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/></svg>`;

const ICON_FB = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="20" height="20"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`;

const ICON_LINE_BTN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="20" height="20"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>`;

function injectContent() {
  const footer = document.querySelector("footer");
  if (!footer || document.getElementById("ok-injected-marker")) return false;

  const marker = document.createElement("div");
  marker.id = "ok-injected-marker";
  marker.style.display = "none";
  document.body.appendChild(marker);

  /* 0. Remove 最新上架 badge */
  document.querySelectorAll("span, div, p").forEach((el) => {
    if (el.children.length <= 1 && el.textContent?.trim().includes("最新上架")) {
      el.remove();
    }
  });

  /* 1. Update copyright */
  document.querySelectorAll("p, span, div").forEach((el) => {
    if (el.children.length === 0 && el.textContent?.includes("© 2026 小橘的異想世界")) {
      el.textContent = "© 2026 OK喵智匯實驗室 (OK Logic Lab) All Rights Reserved.";
    }
  });

  /* 2. Update social links href + replace icon with brand SVG */
  const socialMap = {
    "link-line":    { href: LINE_UTM,    icon: ICON_LINE },
    "link-instagram": { href: IG_UTM,   icon: ICON_IG },
    "link-threads": { href: THREADS_UTM, icon: ICON_THREADS },
  };
  Object.entries(socialMap).forEach(([testId, { href, icon }]) => {
    const el = document.querySelector(`[data-testid="${testId}"]`);
    if (el) {
      el.setAttribute("href", href);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      const inner = el.querySelector("span");
      if (inner) inner.innerHTML = icon;
    }
  });

  /* 3. Add Facebook button after Threads */
  const threadsEl = document.querySelector('[data-testid="link-threads"]');
  if (threadsEl && !document.querySelector(".ok-fb-social")) {
    const fbA = document.createElement("a");
    fbA.className = "ok-fb-social";
    fbA.href = FB_UTM;
    fbA.target = "_blank";
    fbA.rel = "noopener noreferrer";
    fbA.title = "Facebook";
    fbA.innerHTML = ICON_FB;
    threadsEl.parentNode?.insertBefore(fbA, threadsEl.nextSibling);
  }

  /* 4. Add LINE 聯絡我們 button + email near the 聯絡資訊 heading */
  let contactSection = null;
  document.querySelectorAll("h2, h3, h4, p, div, span").forEach((el) => {
    if (el.children.length === 0 && el.textContent?.trim() === "聯絡資訊" && !contactSection) {
      contactSection = el.closest("section") || el.parentElement;
    }
  });
  if (contactSection && !document.querySelector(".ok-line-contact-wrap")) {
    const lineWrap = document.createElement("div");
    lineWrap.className = "ok-line-contact-wrap";
    lineWrap.innerHTML = `
      <a class="ok-line-btn" href="${LINE_BTN_UTM}" target="_blank" rel="noopener noreferrer">
        ${ICON_LINE_BTN}
        聯絡我們
      </a>
      <a class="ok-email-btn" href="mailto:okmiao216@gmail.com?subject=小橘的異想世界｜客服詢問" target="_top">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
        客服信箱
      </a>
    `;
    contactSection.appendChild(lineWrap);
  }

  /* 5. Insert tools section before footer */
  if (!document.querySelector(".ok-lab-section")) {
    const toolCards = TOOLS.map(
      (t) => t.comingSoon
        ? `
      <div class="ok-tool-card ok-tool-card--coming-soon">
        <div class="ok-tool-icon" style="background:${t.iconBg};color:white;font-size:1.6rem;font-weight:900;font-family:'Noto Sans TC','Microsoft JhengHei',sans-serif;border-radius:14px;width:56px;height:56px;display:flex;align-items:center;justify-content:center;flex-shrink:0;opacity:0.75;">
          ${t.iconChar}
        </div>
        <div class="ok-tool-name">${t.name}</div>
        <div class="ok-tool-desc">${t.desc}</div>
        <div class="ok-tool-cta ok-tool-cta--soon">即將推出</div>
      </div>`
        : `
      <a class="ok-tool-card" href="${t.url}" target="_blank" rel="noopener noreferrer">
        <div class="ok-tool-icon" style="background:${t.iconBg};color:white;font-size:1.6rem;font-weight:900;font-family:'Noto Sans TC','Microsoft JhengHei',sans-serif;border-radius:14px;width:56px;height:56px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          ${t.iconChar}
        </div>
        <div class="ok-tool-name">${t.name}</div>
        <div class="ok-tool-desc">${t.desc}</div>
        <div class="ok-tool-cta">免費使用 →</div>
      </a>`
    ).join("");

    const section = document.createElement("section");
    section.className = "ok-lab-section";
    section.id = "tools";
    section.innerHTML = `
      <div class="ok-lab-inner">
        <div class="ok-lab-badge">OK 喵智匯實驗室</div>
        <h2 class="ok-lab-title">更多實用小工具</h2>
        <p class="ok-lab-subtitle">由 OK 喵智匯實驗室打造，讓生活更便利、更聰明</p>
        <div class="ok-lab-grid">${toolCards}</div>
      </div>
    `;
    footer.parentNode?.insertBefore(section, footer);
  }

  /* 6. Inject new sticker cards into #new section */
  const newSection = document.getElementById("new");
  if (newSection && !document.querySelector(".ok-new-sticker-injected")) {
    const grid = newSection.querySelector(".grid");
    if (grid) {
      const NEW_STICKERS = [
        { id: "33890857", title: "OK喵小橘我的臉最大！", display: "ok喵小橘<br>我的臉最大" },
        { id: "33804129", title: "OK喵小橘的業績派對",   display: "ok喵小橘<br>業績派對" },
        { id: "33731631", title: "OK喵的悲傷怎麼這麼可愛", display: "ok喵小橘<br>怎麼這麼可愛" },
      ];
      const marker = document.createElement("div");
      marker.className = "ok-new-sticker-injected";
      marker.style.display = "none";
      grid.appendChild(marker);
      const NEW_STICKER_DATA = {
        "33890857": { subtitle: "超誇張表情貼", desc: "一張臉搞定所有對話！把你的情緒用最誇張、最可愛的方式傳遞出去，讓每次聊天都更有趣。" },
        "33804129": { subtitle: "職場慶功系列", desc: "業績爆衝！達成目標就是要大聲慶祝，讓小橘陪你在職場每一天都活力滿滿、歡呼派對。" },
        "33731631": { subtitle: "療癒情緒系列", desc: "連悲傷都能這麼可愛！陪你走過每個低落時刻，用最溫柔的方式說一句：沒關係，我懂你。" },
      };
      NEW_STICKERS.slice().reverse().forEach((s) => {
        const imgUrl = `https://stickershop.line-scdn.net/stickershop/v1/product/${s.id}/LINEStorePC/main.png?v=1`;
        const storeUrl = `https://store.line.me/stickershop/product/${s.id}/zh-Hant`;
        const info = NEW_STICKER_DATA[s.id] ?? { subtitle: "", desc: "" };
        const card = document.createElement("a");
        card.href = storeUrl;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        card.className = "ok-sticker-card group rounded-2xl overflow-hidden border border-orange-100 shadow-[0_4px_6px_rgba(0,0,0,0.05)]";
        card.innerHTML = `
          <div class="ok-sticker-img w-full relative flex items-center justify-center p-6 pt-8 bg-orange-50 border-b border-orange-100">
            <img src="${imgUrl}" alt="${s.title}" loading="lazy"
              class="w-36 h-36 object-contain transition-transform duration-500 drop-shadow-md" />
            <div class="absolute top-3 left-3">
              <span class="inline-block bg-orange-50 text-[#EE5A24] font-bold border border-orange-200 shadow-sm text-xs px-2 py-0.5 rounded-full">✨ 最新</span>
            </div>
            <div class="absolute top-3 right-3">
              <span class="inline-block bg-orange-50 text-[#EE5A24] font-bold border border-orange-200 shadow-sm text-xs px-2 py-0.5 rounded-full">NT$60</span>
            </div>
          </div>
          <div class="p-5 flex flex-col flex-grow">
            <div class="mb-4 flex-grow">
              <h3 class="ok-sticker-card-title text-base font-bold text-[#2F3542] mb-1 leading-snug">${s.display}</h3>
              <p class="text-xs font-semibold text-[#FF9F43] mb-2">${info.subtitle}</p>
              <p class="text-xs text-gray-500 leading-relaxed">${info.desc}</p>
            </div>
            <span class="ok-buy-btn">立即購買</span>
          </div>
        `;
        grid.prepend(card);
      });
    }
  }

  /* 7. Inject 母親節愛心 into #seasonal section */
  const seasonalSection = document.getElementById("seasonal");
  if (seasonalSection && !document.querySelector(".ok-seasonal-sticker-injected")) {
    const grid = seasonalSection.querySelector(".grid");
    if (grid) {
      const marker = document.createElement("div");
      marker.className = "ok-seasonal-sticker-injected";
      marker.style.display = "none";
      grid.appendChild(marker);
      const card = document.createElement("a");
      card.href = "https://store.line.me/stickershop/product/33917715/zh-Hant";
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.className = "ok-sticker-card group rounded-2xl overflow-hidden border border-orange-100 shadow-[0_4px_6px_rgba(0,0,0,0.05)]";
      card.innerHTML = `
        <div class="ok-sticker-img w-full relative flex items-center justify-center p-6 pt-8 bg-orange-50/40">
          <img src="https://stickershop.line-scdn.net/stickershop/v1/product/33917715/LINEStorePC/main.png?v=1"
            alt="OK喵小橘的母親節愛心" loading="lazy"
            class="w-36 h-36 object-contain transition-transform duration-500 drop-shadow-md" />
          <div class="absolute top-3 left-3">
            <span class="inline-block bg-white/90 text-[#EE5A24] font-bold border border-orange-200 shadow-sm text-xs px-2 py-0.5 rounded-full">✨ 最新</span>
          </div>
          <div class="absolute top-3 right-3">
            <span class="inline-block bg-white/90 text-[#EE5A24] font-bold border border-orange-200 shadow-sm text-xs px-2 py-0.5 rounded-full">NT$60</span>
          </div>
        </div>
        <div class="p-5 flex flex-col flex-grow">
          <div class="mb-4 flex-grow">
            <h3 class="ok-sticker-card-title text-base font-bold text-[#2F3542] mb-1 leading-snug">給媽媽的愛</h3>
            <p class="text-xs font-semibold text-[#FF9F43] mb-2">節慶限定系列</p>
            <p class="text-xs text-gray-500 leading-relaxed">用心記錄每一刻，傳遞對媽媽的滿滿愛！適合每位感恩的孩子，來表達心中那份無可替代的情感。</p>
          </div>
          <span class="ok-buy-btn">立即購買</span>
        </div>
      `;
      grid.prepend(card);
    }
  }

  return true;
}

let attempts = 0;
const timer = setInterval(() => {
  attempts++;
  if (injectContent() || attempts > 100) clearInterval(timer);
}, 200);
