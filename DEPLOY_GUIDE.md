# 部署指南：使用 GitHub + Render 平台

由于 Vercel CLI 在当前环境下需要交互式登录，我们将使用 **GitHub + Render** 方案进行部署，这是一个简单、免费且可靠的替代方案。

## 步骤 1：创建 GitHub 仓库

1. 访问 [GitHub](https://github.com/) 并登录
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - Repository name: 任意名称，如 `destiny-robot`
   - Description: 可选择填写
   - Choose "Public" （必须选择公开，才能使用免费部署）
   - 不需要勾选 "Initialize this repository with a README"
4. 点击 "Create repository"

## 步骤 2：上传项目文件到 GitHub

### 方法 A：使用 GitHub Desktop（推荐）

1. 下载并安装 [GitHub Desktop](https://desktop.github.com/)
2. 打开 GitHub Desktop，点击 "File" → "Add Local Repository"
3. 选择项目目录 `c:\Users\JIANGUO\Desktop\算命机器人\robot-destiny`
4. 点击 "Add repository"
5. 在 "Summary" 中填写 "Initial commit"
6. 点击 "Commit to main"
7. 点击 "Push origin" 将代码推送到 GitHub

### 方法 B：使用 Git 命令行

```bash
# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交代码
git commit -m "Initial commit"

# 添加远程仓库（替换 YOUR_USERNAME 和 YOUR_REPO_NAME）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 推送代码
git push -u origin main
```

## 步骤 3：部署到 Render 平台

1. 访问 [Render](https://render.com/) 并登录（可使用 GitHub 账号登录）
2. 点击 "New" → "Web Service"
3. 在 "Connect a Repository" 部分，找到你刚创建的 GitHub 仓库，点击 "Connect"
4. 填写部署配置：
   - Name: 任意名称
   - Region: 选择离你最近的区域（如 Singapore）
   - Branch: main
   - Runtime: Node.js
   - Build Command: 留空
   - Start Command: `npm start`
   - Plan: 选择 "Free"
5. 点击 "Create Web Service"

## 步骤 4：获取公开访问地址

部署完成后，你将在 Render 控制台看到：
- 应用状态变为 "Live"
- 在页面顶部显示 "Service URL"，如 `https://destiny-robot.onrender.com`

这个 URL 就是你的公开访问地址，任何人都可以通过这个地址访问你的命理分析机器人。

## 步骤 5：测试部署结果

在浏览器中访问你的 Service URL，如 `https://destiny-robot.onrender.com`，你应该能看到：
1. 命理分析机器人的主页
2. 输入出生年月日，点击 "获取分析报告" 按钮
3. 看到生成的命理分析报告

## 后续维护

- 当你更新 GitHub 仓库代码时，Render 会自动重新部署应用
- 免费计划有一些限制（如每月 750 小时运行时间），但对于个人使用完全足够
- 你可以在 Render 控制台查看应用日志和状态

## 其他免费部署选项

如果你想尝试其他平台，以下是一些支持 Node.js 的免费托管服务：

1. **Railway** - https://railway.app/
2. **Fly.io** - https://fly.io/
3. **Glitch** - https://glitch.com/
4. **Netlify** - https://www.netlify.com/ （支持函数部署）

所有这些平台都提供友好的 Web 界面和免费计划，你可以根据自己的喜好选择使用。

## 紧急访问方案

如果以上方案都无法立即部署，你可以：
1. 在本地运行 `node index.js` 启动应用
2. 安装 ngrok：`npm install -g ngrok`
3. 运行 `ngrok http 3000`
4. 在输出中找到 Forwarding URL，如 `https://xxxx-xx-xx-xx-xx.ngrok-free.app`
5. 通过这个临时 URL 访问应用（有效期约 8 小时）

祝你部署顺利！
