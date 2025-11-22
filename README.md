# 个人知识库管理系统

一个基于 React + Supabase + Netlify 的现代化笔记管理应用。

## 功能特性

- 📝 笔记的创建、编辑、删除和查看
- 🏷️ 分类和标签管理
- 🔍 笔记搜索和筛选
- 💾 使用 Supabase 作为后端数据库
- 🚀 部署在 Netlify

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **样式**: Tailwind CSS
- **路由**: React Router
- **后端/数据库**: Supabase
- **部署**: Netlify

## 数据库设计

### 1. notes（笔记表）
- `id` (uuid, primary key)
- `title` (text, not null)
- `content` (text)
- `category_id` (uuid, foreign key -> categories.id)
- `created_at` (timestamp)
- `updated_at` (timestamp)

### 2. categories（分类表）
- `id` (uuid, primary key)
- `name` (text, not null, unique)
- `created_at` (timestamp)

### 3. tags（标签表）
- `id` (uuid, primary key)
- `name` (text, not null, unique)
- `created_at` (timestamp)

### 4. note_tags（笔记标签关联表）
- `id` (uuid, primary key)
- `note_id` (uuid, foreign key -> notes.id)
- `tag_id` (uuid, foreign key -> tags.id)
- `created_at` (timestamp)

## 项目结构

```
src/
├── components/      # 可复用组件
│   └── Navbar.jsx   # 导航栏组件
├── pages/           # 页面组件
│   ├── Home.jsx     # 首页（笔记列表）
│   ├── NoteDetail.jsx # 笔记详情/编辑页
│   └── Categories.jsx # 分类管理页
├── lib/             # 工具库
│   └── supabase.js  # Supabase 客户端配置
├── App.jsx          # 主应用组件
├── main.jsx         # 应用入口
└── index.css        # 全局样式
```

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 Supabase

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 在项目设置中获取 URL 和 anon key
3. 创建 `.env` 文件：

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. 设置数据库

在 Supabase SQL Editor 中执行以下 SQL：

```sql
-- 创建分类表
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建标签表
CREATE TABLE tags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建笔记表
CREATE TABLE notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建笔记标签关联表
CREATE TABLE note_tags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  note_id UUID NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(note_id, tag_id)
);

-- 启用 Row Level Security (RLS)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE note_tags ENABLE ROW LEVEL SECURITY;

-- 创建策略（允许所有人读写，生产环境应设置更严格的策略）
CREATE POLICY "Allow all operations on categories" ON categories
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on tags" ON tags
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on notes" ON notes
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on note_tags" ON note_tags
  FOR ALL USING (true) WITH CHECK (true);
```

### 4. 运行开发服务器

```bash
npm run dev
```

### 5. 构建生产版本

```bash
npm run build
```

## 部署到 Netlify

### 方法 1: 通过 Netlify Dashboard

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 在 [Netlify](https://netlify.com) 创建新站点
3. 连接你的 Git 仓库
4. 设置构建命令：`npm run build`
5. 设置发布目录：`dist`
6. 添加环境变量：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. 部署

### 方法 2: 使用 Netlify CLI

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 初始化项目
netlify init

# 部署
netlify deploy --prod
```

## 页面说明

### 1. 首页（笔记列表）
- 显示所有笔记的卡片视图
- 支持按分类筛选
- 支持搜索笔记标题和内容
- 可以快速删除笔记

### 2. 笔记详情/编辑页
- 创建新笔记或编辑现有笔记
- 设置标题、内容、分类和标签
- 自动保存关联关系

### 3. 分类管理页
- 管理分类和标签
- 添加、删除分类和标签
- 实时更新

## 注意事项

- 生产环境建议配置更严格的 Supabase RLS 策略
- 建议添加用户认证功能
- 可以添加更多功能如笔记导出、Markdown 支持等

## 许可证

MIT

