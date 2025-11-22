# 快速开始指南

## 5 分钟快速部署

### 步骤 1: 安装依赖

```bash
npm install
```

### 步骤 2: 设置 Supabase

1. 访问 [https://supabase.com](https://supabase.com) 并创建账号
2. 创建新项目
3. 在项目设置 > API 中获取：
   - Project URL
   - anon public key
4. 在 SQL Editor 中执行 `supabase-init.sql` 文件中的 SQL 脚本

### 步骤 3: 配置环境变量

创建 `.env` 文件：

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 步骤 4: 运行开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用

### 步骤 5: 部署到 Netlify

#### 选项 A: 通过 Git 仓库

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 在 [Netlify](https://app.netlify.com) 登录
3. 点击 "Add new site" > "Import an existing project"
4. 连接你的 Git 仓库
5. 设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
6. 在 "Environment variables" 中添加：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. 点击 "Deploy site"

#### 选项 B: 使用 Netlify CLI

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 初始化（选择现有站点或创建新站点）
netlify init

# 部署
netlify deploy --prod
```

## 功能测试

部署完成后，测试以下功能：

1. ✅ 创建新笔记
2. ✅ 编辑笔记
3. ✅ 删除笔记
4. ✅ 创建分类和标签
5. ✅ 搜索笔记
6. ✅ 按分类筛选

## 常见问题

### Q: 无法连接到 Supabase？
A: 检查 `.env` 文件中的 URL 和 key 是否正确，确保没有多余的空格。

### Q: 数据库操作失败？
A: 确保已执行 `supabase-init.sql` 脚本，并且 RLS 策略已正确设置。

### Q: Netlify 部署失败？
A: 检查构建命令和发布目录是否正确，确保环境变量已设置。

### Q: 页面显示空白？
A: 检查浏览器控制台错误，确保 Supabase 配置正确。

## 下一步

- 添加用户认证功能
- 实现 Markdown 支持
- 添加笔记导出功能
- 优化移动端体验

