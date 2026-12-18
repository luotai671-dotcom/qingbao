# SEO、搜索引擎验证与服务端 302 部署说明

> 对应《机场情报观察站》（`https://jichangqingbao.click`）的搜索引擎收录配置、GSC / Bing 验证接口及线上服务端 302 跳转部署指南。

---

## 一、Google Search Console 与 Bing Webmaster Tools 验证接口

站点已预留双渠道验证支持：

### 方式 1：Meta 标签验证（推荐）
编辑 `src/data/site.json` 中的 `verification` 字段：
```json
"verification": {
  "googleSiteVerification": "填入Google提供的content值",
  "bingMsValidate": "填入Bing提供的msvalidate.01值"
}
```
重新执行 `npm run build` 后，全部静态页面 `<head>` 将自动输出：
- `<meta name="google-site-verification" content="..." />`
- `<meta name="msvalidate.01" content="..." />`

### 方式 2：HTML / XML 验证文件直传
将 Google（如 `googleXXXXXXXXXXXX.html`）或 Bing（如 `BingSiteAuth.xml`）提供的验证文件放入：
`src/static/verification/`
重新执行 `npm run build`，构建脚本会自动将其原样复制到 `dist/` 根目录，可通过 `https://jichangqingbao.click/<文件名>` 返回 HTTP 200 访问。

---

## 二、Sitemap 与 Robots 规范

- `dist/sitemap.xml` 自动收录全站 **134 个核心规范 URL**（首页 1 个 + 10 个核心栏目与规范页 + 12 个核心大词专题页 + 23 个品牌档案页 + 20 篇核心研究文章 + 8 篇低价专题 + 11 篇技术专题 + 11 篇网络工具指南 + 8 个 AI 分类专页 + 12 篇 AI 工具指南 + 6 篇全平台客户端手册 + 12 个其它既有专题及枢纽页），**已严格排除 `/go/*` 跳转入口与 `404.html`**。
- 前台页脚及全站 HTML 中不放置任何指向 `sitemap.xml` 的可点击超链接，仅通过 `robots.txt` 与 Search Console 提交。
- `dist/robots.txt` 内容：
  - `Allow: /`
  - `Disallow: /go/`
  - `Sitemap: https://jichangqingbao.click/sitemap.xml`

---

## 三、Google Search Console 与 Bing Webmaster Tools 提交规范

1. **验证所有权**：通过上方「方式 1（`src/data/site.json` 写入验证码）」或「方式 2（放入 `src/static/verification/` 如 `BingSiteAuth.xml` / `google*.html`）」重新执行 `node scripts/build.mjs`，部署上线后在站长平台完成所有权验证（构建脚本会自动忽略 `.gitkeep` 与 `.md` 说明文件）。
2. **提交网站地图**：在 Google Search Console（GSC）与 Bing Webmaster Tools（含可从 GSC 一键导入或单独添加属性）的站点地图后台提交 `https://jichangqingbao.click/sitemap.xml`。
3. **重点页网址检查与索引请求**：对首页 `/`、`/airport-recommendation/`、`/2027-airport-recommendation/`、`/airport-ranking/`、`/clients/` 与 `/lab/ai-tools/` 使用 GSC「网址检查（URL Inspection）」测试实时抓取状态。
4. **合规声明**：以上配置仅确保技术层面对 Googlebot 与 Bingbot 完全可发现、可抓取与规范化展示，**不承诺也不保证上线后必然立刻获得收录或特定搜索排名**。

---

## 四、服务端 HTTP 302 无感直达部署说明

所有品牌购买入口统一指向站内 `/go/<id>`，目标地址仅在服务端受控映射中读取，构建产物 `dist/` 内零泄露。

1. **本地 HTTP 预览（含完整 302 中间件）**：
   - 运行 `npm run build` 后执行 `npm start`（默认监听 `http://127.0.0.1:4321`）。
   - 不得仅通过浏览器直接双击 `file://` 打开 HTML 测试 302 跳转。
2. **Cloudflare Workers 部署（`wrangler.jsonc` + `worker.js`，当前默认支持 `npx wrangler deploy`）**：
   - 构建命令：`npm run build`，部署命令：`npx wrangler deploy`。
   - 根目录已配置 `wrangler.jsonc`（`assets.directory: "./dist"`、`assets.run_worker_first: ["/go/*"]`）与 `worker.js`，优先拦截 `/go/<id>` 并读取 `functions/_go-targets.js` 返回 HTTP 302，其余页面自动交给静态资产托管并支持 `404.html`。
   - 注意：`wrangler.jsonc` 中的 `"name"` 默认为 `"qingbao"`，如您在 Cloudflare Dashboard 中创建的 Worker 名称不同，请同步改为一致。
3. **Cloudflare Pages 部署**：
   - 构建命令：`npm run build`，输出目录：`dist`。
   - `functions/go/[id].js` 自动接管 `/go/<id>` 请求，读取构建同步生成的 `functions/_go-targets.js`，返回 HTTP 302 与 `no-store` / `no-referrer` / `noindex, nofollow` 响应头。
4. **Vercel 部署**：
   - 已在根目录配置 `vercel.json` 与 `api/go/[id].js`，同步读取 `api/_go-targets.mjs` 返回 HTTP 302。
5. **独立 Node.js / Nginx 反代部署**：
   - 直接运行 `node server/server.mjs`（可通过 `PORT` 与 `HOST` 环境变量指定监听地址）。
