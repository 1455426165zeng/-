# Supabase 数据库设置指南

## 步骤 1: 创建 Supabase 项目

1. 访问 [https://supabase.com](https://supabase.com)
2. 注册/登录账号
3. 点击 "New Project" 创建新项目
4. 填写项目信息（名称、数据库密码等）
5. 等待项目创建完成

## 步骤 2: 获取 API 凭证

1. 在项目 Dashboard 中，点击左侧菜单的 "Settings" (设置)
2. 选择 "API"
3. 复制以下信息：
   - **Project URL** (项目 URL)
   - **anon public** key (匿名公钥)

## 步骤 3: 创建数据库表

1. 在 Supabase Dashboard 中，点击左侧菜单的 "SQL Editor"
2. 点击 "New query"
3. 复制并执行以下 SQL 脚本：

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
```

## 步骤 4: 配置 Row Level Security (RLS)

执行以下 SQL 来设置安全策略：

```sql
-- 启用 Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE note_tags ENABLE ROW LEVEL SECURITY;

-- 创建策略（允许所有人读写 - 仅用于开发/演示）
-- 生产环境应设置更严格的策略，例如基于用户身份的策略

CREATE POLICY "Allow all operations on categories" ON categories
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on tags" ON tags
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on notes" ON notes
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on note_tags" ON note_tags
  FOR ALL USING (true) WITH CHECK (true);
```

## 步骤 5: 配置本地环境变量

1. 在项目根目录创建 `.env` 文件
2. 添加以下内容：

```env
VITE_SUPABASE_URL=你的项目URL
VITE_SUPABASE_ANON_KEY=你的anon key
```

## 步骤 6: 验证设置

1. 运行 `npm install` 安装依赖
2. 运行 `npm run dev` 启动开发服务器
3. 访问应用，尝试创建笔记、分类和标签
4. 在 Supabase Dashboard 的 "Table Editor" 中查看数据是否正确保存

## 生产环境安全建议

在生产环境中，建议：

1. **启用用户认证**：使用 Supabase Auth
2. **设置基于用户的 RLS 策略**：只允许用户访问自己的数据
3. **使用服务角色密钥**：在服务器端使用，不要暴露给客户端
4. **限制 API 访问**：配置 API 网关或使用 Supabase Edge Functions

示例生产环境 RLS 策略：

```sql
-- 假设使用 Supabase Auth
CREATE POLICY "Users can view own notes" ON notes
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own notes" ON notes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own notes" ON notes
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own notes" ON notes
  FOR DELETE USING (auth.uid() = user_id);
```

