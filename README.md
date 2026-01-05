# 命理与占星分析机器人

一个中西合璧的命理分析Web应用，结合中国传统周易命理与西方现代占星学，为用户提供多维度的性格与运势分析。

## 功能特性

- **东方命理分析**：生肖五行、性格特质、流年运势
- **西方星座解析**：太阳星座、元素特质、近期运势
- **中西合璧总结**：性格共性分析、行动建议
- **交互式Web界面**：简洁美观，易于使用
- **RESTful API**：支持外部调用

## 本地运行

### 环境要求

- Node.js 14+ 

### 安装依赖

```bash
npm install
```

### 启动应用

```bash
node index.js
```

应用将在 http://localhost:3000 运行

## 部署方案

### 方案一：本地运行 + ngrok（临时访问）

1. 安装ngrok
   ```bash
   npm install -g ngrok
   ```

2. 启动本地服务器
   ```bash
   node index.js
   ```

3. 运行ngrok获取公开URL
   ```bash
   ngrok http 3000
   ```

4. 在输出中找到Forwarding URL，如：https://xxxx-xx-xx-xx-xx.ngrok-free.app

### 方案二：Vercel部署（推荐）

1. 安装Vercel CLI
   ```bash
   npm install -g vercel
   ```

2. 登录Vercel
   ```bash
   vercel login
   ```

3. 部署应用
   ```bash
   vercel --prod
   ```

### 方案三：Docker部署

1. 构建Docker镜像
   ```bash
   docker build -t destiny-robot .
   ```

2. 运行Docker容器
   ```bash
   docker run -p 3000:3000 destiny-robot
   ```

## API使用

### 请求

- URL: `/api/analyze`
- Method: POST
- Content-Type: application/json
- Body:
  ```json
  {
    "year": 1995,
    "month": 5,
    "day": 20
  }
  ```

### 响应

```json
{
  "analysis": "# 命理与占星分析报告\n\n## 1. 东方视角：传统命理分析\n- **生肖与五行**：..."
}
```

## 项目结构

```
├── index.js           # 主应用程序
├── public/           # 静态文件目录
│   └── index.html    # 前端页面
├── vercel.json       # Vercel配置文件
├── Dockerfile        # Docker配置文件
├── package.json      # 项目依赖
└── README.md         # 项目说明
```

## 技术栈

- **后端**：Node.js + Express
- **前端**：HTML + CSS + JavaScript
- **部署**：Vercel / Docker

## 许可证

MIT License
