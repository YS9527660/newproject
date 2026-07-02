# 轻装上阵：校园智能行李管家

面向大学生的移动端 H5 页面，支持短期寄存、拼单代寄、回收变现、订单查看和本地持久化。

## 本地运行

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## GitHub Pages 部署

1. 将项目推送到 GitHub 仓库的 `main` 分支。
2. 进入仓库 `Settings` -> `Pages`。
3. `Build and deployment` 的 `Source` 选择 `GitHub Actions`。
4. 等待 `Deploy to GitHub Pages` workflow 完成。
5. 页面地址通常是 `https://你的用户名.github.io/仓库名/`。

项目已使用 Hash 路由和相对资源路径，适合部署到 GitHub Pages 的项目子路径。
