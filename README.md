# 小橘的異想世界

本資料夾為可直接上傳至 GitHub 並部署上線的完整靜態網站專案，已整合目前所有畫面樣式（含全卡片白底）、最新三款貼圖（兩行標題）、母親節卡片、社群連結、聯絡按鈕與 OK 喵小工具區塊。

## 檔案結構

- `index.html`：網站入口頁（含 SEO、Open Graph、JSON-LD、Google Analytics）
- `assets/index-aQCovWyj.js`、`assets/index-QfglYgSE.css`：網站核心程式與樣式
- `assets/custom-overrides.css`：RWD、手機選單、全卡片白底與客製樣式
- `assets/custom-content.js`：最新貼圖、母親節卡片、社群與小工具區塊資料（日後新增貼圖可直接改這支檔案）
- `assets/banner_orig-CsJFN8n2.png`、`assets/hero_orange_orig-DGm_Jx2_.png`：網站主視覺圖檔
- `favicon.svg`、`opengraph.jpg`、`robots.txt`、`sitemap.xml`：網站圖示、分享預覽圖與搜尋引擎設定
- `.nojekyll`：確保 GitHub Pages 直接提供靜態檔案

## 上傳 GitHub 與上線步驟

不需安裝套件、不需建置（Build）、不需後端 API 或資料庫。

1. 在 GitHub 建立新的 Repository。
2. 將本壓縮檔解壓後的**所有檔案**上傳到 Repository 根目錄（確保 `index.html` 在最外層）。
3. 任選一種免費靜態託管服務上線：
   - **GitHub Pages**：進入 Repo 的 Settings → Pages → Source 選 `Deploy from a branch`，Branch 選 `main` / `/ (root)` 儲存即可。
   - **Netlify / Vercel / Cloudflare Pages**：匯入該 GitHub Repo，Build command 留空、Publish/Output directory 填 `.` 即可上線。

## 上線後建議更新的網址

目前 `index.html`（canonical、og:url、og:image、JSON-LD）、`robots.txt`、`sitemap.xml` 內仍保留舊網址 `orangecat-ok.replit.app`。新網站上線取得正式網址後，將這三個檔案中的舊網址替換成新網址即可。

> 注意：請勿整包全域取代 `.replit.app`，因為 `assets/custom-content.js` 裡的小工具卡片連結是指向其他獨立網站。
