# GEO-Ready 官网（静态版）

主题色：就绪青 `#0F766E`。

## 文件结构

```
website/
├── index.html          单页站点（全部内容）
├── assets/
│   ├── style.css       设计系统 + 全部样式
│   ├── app.js          导航、滚动进场、表单校验
│   └── logo.svg        品牌标志
├── robots.txt          允许 AI 检索类爬虫抓取
├── sitemap.xml
└── 预览-*.png          整页 / 首屏预览图
```

## 本地预览

```bash
cd website
python3 -m http.server 8000
# 打开 http://localhost:8000
```

直接双击 `index.html` 也能看，但用本地服务器更接近线上效果。

## 部署

纯静态，任意静态托管都可以：Vercel / Netlify / 腾讯云 COS / 阿里云 OSS / Nginx。

- 入口文件：`index.html`
- 无构建步骤、无外部依赖、无第三方字体请求

## 上线前需要替换

| 位置 | 当前占位 | 换成 |
|---|---|---|
| 微信二维码 | `assets/wechat-qr.png` | 换新版时替换此文件即可 |
| `robots.txt` / `sitemap.xml` | `https://oneboy232.github.io/geo-ready-site/` | 换自定义域名时改这两处 |
| `index.html` 中 JSON-LD 的 `url` | 同上 | 同上 |
| 表单 `app.js` | 仅前端提示 | 接真实接口（见下） |

## 接表单

`assets/app.js` 里有一处 `TODO`：

```js
// TODO: 接入真实接口
fetch('/api/lead', { method: 'POST', body: new FormData(form) })
```

也可以用腾讯问卷、金数据、飞书表单等，把 `form` 的提交改成对应接口即可。

## 设计说明

- 字体：system-ui 中文栈（PingFang SC / Noto Sans SC / 微软雅黑），不请求外部字体
- 响应式断点：1024px / 768px
- 无障碍：语义标签、`aria-expanded`、`prefers-reduced-motion`、焦点样式
- 无 JS 时内容正常显示（进场动画只在 `.js` 下启用）
