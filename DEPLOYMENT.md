# 太行山文化旅游网站 - Vercel 部署指南

## ✅ 代码问题已修复

已修复以下问题：
1. ✅ User模型添加了JWT token生成方法
2. ✅ App.js导入路径修正
3. ✅ 添加了缺失的环境变量
4. ✅ 添加了错误处理中间件
5. ✅ 创建了public/index.html
6. ✅ 添加了Vercel配置文件

## 📋 部署前准备

### 1. 准备 MongoDB Atlas 数据库

1. 访问 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. 注册/登录账号
3. 创建免费集群（Free Tier - M0）
4. 配置数据库访问：
   - Database Access: 创建数据库用户和密码
   - Network Access: 添加 `0.0.0.0/0` 允许所有IP访问（或添加Vercel的IP）
5. 获取连接字符串：
   - 点击 "Connect" → "Connect your application"
   - 复制连接字符串，格式如：
     ```
     mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/taihang_tourism?retryWrites=true&w=majority
     ```

### 2. 准备 Vercel 账号

1. 访问 [Vercel](https://vercel.com)
2. 使用 GitHub/GitLab/Bitbucket 账号登录
3. 安装 Vercel CLI（可选）：
   ```bash
   npm i -g vercel
   ```

## 🚀 部署步骤

### 方式一：使用 Vercel 网站部署（推荐）

1. **推送代码到 Git 仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-git-repo-url>
   git push -u origin main
   ```

2. **在 Vercel 导入项目**
   - 登录 Vercel Dashboard
   - 点击 "New Project"
   - 选择你的 Git 仓库
   - Framework Preset: 选择 "Other"
   - Root Directory: 保持默认

3. **配置环境变量**
   
   在 Vercel 项目设置中添加以下环境变量：
   
   | 变量名 | 值 | 说明 |
   |--------|-----|------|
   | `NODE_ENV` | `production` | 运行环境 |
   | `MONGO_URI` | `mongodb+srv://...` | MongoDB Atlas连接字符串 |
   | `JWT_SECRET` | `your_secure_random_string` | JWT密钥（建议使用随机字符串）|
   | `JWT_EXPIRE` | `30d` | Token过期时间 |
   | `JWT_COOKIE_EXPIRE` | `30` | Cookie过期天数 |

4. **点击 Deploy**
   
   Vercel 会自动：
   - 安装依赖
   - 构建前端
   - 部署后端API和前端

### 方式二：使用 Vercel CLI 部署

1. **登录 Vercel**
   ```bash
   vercel login
   ```

2. **部署到 Vercel**
   ```bash
   vercel
   ```
   
   首次部署会询问：
   - Set up and deploy? → Yes
   - Which scope? → 选择你的账户
   - Link to existing project? → No
   - Project name? → 回车使用默认
   - In which directory is your code? → 回车使用当前目录

3. **添加环境变量**
   ```bash
   vercel env add MONGO_URI
   vercel env add JWT_SECRET
   vercel env add JWT_EXPIRE
   vercel env add JWT_COOKIE_EXPIRE
   ```

4. **重新部署**
   ```bash
   vercel --prod
   ```

## 🔧 部署后配置

1. **更新前端API地址**（如果需要）
   
   如果前端需要直接调用API，在 `client/src` 创建配置文件：
   ```javascript
   // client/src/config.js
   export const API_URL = process.env.REACT_APP_API_URL || '/api';
   ```
   
   然后在Vercel添加环境变量：
   - `REACT_APP_API_URL`: `https://your-vercel-domain.vercel.app/api`

2. **验证部署**
   - 访问 Vercel 提供的域名
   - 测试API端点：`https://your-domain.vercel.app/api`
   - 测试前端页面

## 📝 重要注意事项

1. **MongoDB连接字符串安全**
   - ⚠️ 永远不要将真实的 MongoDB URI 提交到 Git
   - 使用 `.env.example` 作为模板
   - 在 Vercel 中配置环境变量

2. **JWT密钥安全**
   - 使用强随机字符串
   - 可以使用以下命令生成：
     ```bash
     node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
     ```

3. **CORS配置**
   - 如果前端部署在不同域名，需要更新CORS配置
   - 在 `server.js` 中配置允许的源

4. **Vercel免费限制**
   - 每月100GB带宽
   - 无服务器函数执行时间限制
   - 适合中小型项目

## 🐛 常见问题

### 部署失败
- 检查 `package.json` 中的依赖是否正确
- 查看 Vercel 部署日志

### API无法访问
- 确认环境变量已正确配置
- 检查 MongoDB Atlas 网络访问设置

### 前端空白页面
- 检查浏览器控制台错误
- 确认 `public/index.html` 存在

## 📞 获取帮助

- [Vercel 文档](https://vercel.com/docs)
- [MongoDB Atlas 文档](https://docs.atlas.mongodb.com/)
- [项目 GitHub Issues](你的仓库地址)

---

部署成功后，你将获得：
- 🌐 一个 `.vercel.app` 域名
- 🔄 自动CI/CD（Git push自动部署）
- 📊 部署和访问分析
- 🎯 全球CDN加速
