# braintrust.chat

极简官网：`Braintrust｜智囊`、12 字简介、macOS/Windows 两个直接下载链接、GitHub 仓库。

```text
website/
  index.html     首页（直接链接到各平台官方安装包）
  styles.css     样式（无卡片、无 logo，直接铺在背景上）
  updates/       应用更新索引（可选）
  _headers       Cloudflare/GitHub Pages 响应头
  _redirects     短链
  CNAME          GitHub Pages 自定义域
```

## 下载文件

Windows 使用 [GitHub Releases 上的 v0.6.2 EXE](https://github.com/porcelaintech/parallel-workshop/releases/download/v0.6.2/Braintrust-Setup-0.6.2.exe)。更新下载按钮时，核对正式附件及 SHA-256，并同步 `updates/windows.json` 与共享索引的 Windows 记录。macOS 仍沿用 v0.6.1 两个架构的原有安装包。

## 部署

- 当前：GitHub Pages workflow，自定义域 `braintrust.chat`（HTTP 可访问；HTTPS 证书由 GitHub Pages 签发中）。
- 备选：Cloudflare Pages，构建输出目录 `website`；需要 Pages API token。

## 本地预览

```sh
cd website
python3 -m http.server 48080
```
