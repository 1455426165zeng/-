# Supabase 配置完整指南

## 📋 配置清单

在 Supabase 网站上需要完成以下配置：

### ✅ 1. 创建项目并获取 API 凭证
### ✅ 2. 执行数据库初始化 SQL
### ✅ 3. 验证表结构
### ✅ 4. 配置环境变量（本地和 Netlify）

---

## 步骤 1: 创建项目并获取 API 凭证

### 1.1 创建 Supabase 项目

1. 访问 [https://supabase.com](https://supabase.com)
2. 点击 **"Start your project"** 或 **"New Project"**
3. 如果未登录，先注册/登录账号
4. 填写项目信息：
   - **Name**: 项目名称（例如：notes-kb-app）
   - **Database Password**: 设置数据库密码（**请务必记住！**）
   - **Region**: 选择离你最近的区域（例如：Southeast Asia (Singapore)）
5. 点击 **"Create new project"**
6. 等待 1-2 分钟，项目创建完成

### 1.2 获取 API 凭证

1. 在项目 Dashboard 中，点击左侧菜单的 **"Settings"** (⚙️ 设置图标)
2. 选择 **"API"** 子菜单
3. 在页面中找到以下信息：

   **📌 Project URL**
   ```
   例如：https://xxxxxxxxxxxxx.supabase.co
   ```
   复制这个 URL

   **📌 anon public key**
   ```
   例如：eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
   复制这个 key（这是公开的，可以安全地在前端使用）

4. **⚠️ 重要提示**：
   - 不要复制 **service_role key**（这是私密密钥，只能在服务器端使用）
   - 只使用 **anon public key** 在前端代码中

---

## 步骤 2: 执行数据库初始化 SQL

### 2.1 打开 SQL Editor

1. 在 Supabase Dashboard 左侧菜单，点击 **"SQL Editor"** (📝 图标)
2. 点击 **"New query"** 按钮

### 2.2 执行初始化脚本

1. 复制项目根目录中的 `supabase-init.sql` 文件的全部内容
2. 粘贴到 SQL Editor 中
3. 点击右下角的 **"Run"** 按钮（或按 `Ctrl+Enter` / `Cmd+Enter`）
4. 等待执行完成，应该看到 **"Success. No rows returned"** 或类似的成功消息

### 2.3 验证表是否创建成功

1. 在左侧菜单点击 **"Table Editor"** (📊 图标)
2. 你应该能看到以下 4 个表：
   - ✅ `categories` (分类表)
   - ✅ `tags` (标签表)
   - ✅ `notes` (笔记表)
   - ✅ `note_tags` (笔记标签关联表)

---

## 步骤 3: 验证 RLS 策略

### 3.1 检查 Row Level Security

1. 在 **"Table Editor"** 中，点击任意一个表（例如 `notes`）
2. 查看页面顶部，应该显示 **"RLS Enabled"** 或 **"Row Level Security: Enabled"**
3. 如果显示未启用，说明 SQL 脚本执行有问题，需要重新执行

### 3.2 检查策略

1. 在左侧菜单点击 **"Authentication"** → **"Policies"**
2. 或者直接在表编辑器中，点击表名旁边的 **"..."** 菜单 → **"View Policies"**
3. 应该能看到每个表都有策略：
   - `Allow all operations on categories`
   - `Allow all operations on tags`
   - `Allow all operations on notes`
   - `Allow all operations on note_tags`

---

## 步骤 4: 配置环境变量

### 4.1 本地开发环境

1. 在项目根目录创建 `.env` 文件（如果还没有）
2. 添加以下内容：

```env
VITE_SUPABASE_URL=https://你的项目ID.supabase.co
VITE_SUPABASE_ANON_KEY=你的anon_public_key
```

**示例：**
```env
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYzODk2NzI4MCwiZXhwIjoxOTU0NTQzMjgwfQ.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

3. 保存文件
4. **重要**：重启开发服务器（如果正在运行）
   ```bash
   # 停止当前服务器 (Ctrl+C)
   # 然后重新启动
   npm run dev
   ```

### 4.2 Netlify 部署环境

如果你要部署到 Netlify，需要在 Netlify 后台配置环境变量：

1. 登录 [Netlify](https://app.netlify.com)
2. 选择你的项目
3. 点击 **"Site configuration"** → **"Environment variables"**
4. 点击 **"Add variable"**，添加以下两个变量：

   **变量 1:**
   - Key: `VITE_SUPABASE_URL`
   - Value: `https://你的项目ID.supabase.co`

   **变量 2:**
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: `你的anon_public_key`

5. 点击 **"Save"**
6. **重要**：重新部署网站，环境变量才会生效
   - 可以触发一次新的部署（例如推送代码到 Git）
   - 或者在 **"Deploys"** 标签页点击 **"Trigger deploy"** → **"Deploy site"**

---

## 步骤 5: 测试配置

### 5.1 本地测试

1. 确保开发服务器正在运行：
   ```bash
   npm run dev
   ```

2. 打开浏览器访问 `http://localhost:5174`（或显示的端口）

3. 尝试以下操作：
   - ✅ 创建一条新笔记
   - ✅ 添加分类
   - ✅ 添加标签
   - ✅ 保存笔记

4. 在 Supabase Dashboard 的 **"Table Editor"** 中检查：
   - 数据是否正确保存到 `notes` 表
   - 分类是否保存到 `categories` 表
   - 标签是否保存到 `tags` 表

### 5.2 使用调试工具

1. 在浏览器中打开应用
2. 点击右下角的 **"🐛 调试信息"** 按钮
3. 检查显示的信息：
   - ✅ 环境变量状态应该显示 "✅ 已配置"
   - ✅ 连接状态应该显示 "✅ 连接成功"

---

## 🔍 常见问题排查

### 问题 1: 页面显示 "Supabase 环境变量未配置"

**原因**：`.env` 文件未创建或环境变量值不正确

**解决方案**：
1. 检查项目根目录是否有 `.env` 文件
2. 确认 `.env` 文件中的值是否正确（没有多余的空格或引号）
3. 重启开发服务器

### 问题 2: 连接失败或 401 错误

**原因**：API key 错误或 RLS 策略未正确配置

**解决方案**：
1. 检查 Supabase Dashboard → Settings → API 中的 anon key 是否正确
2. 确认 SQL 脚本已完整执行
3. 检查 RLS 策略是否存在

### 问题 3: 表不存在错误

**原因**：SQL 初始化脚本未执行

**解决方案**：
1. 在 Supabase SQL Editor 中重新执行 `supabase-init.sql`
2. 检查 Table Editor 中是否能看到 4 个表

### 问题 4: 无法插入数据

**原因**：RLS 策略未创建或表结构不正确

**解决方案**：
1. 检查表的 RLS 是否启用
2. 检查策略是否存在（Authentication → Policies）
3. 如果策略不存在，重新执行 SQL 脚本中的策略创建部分

---

## 📝 配置检查清单

完成配置后，请确认以下所有项：

- [ ] ✅ Supabase 项目已创建
- [ ] ✅ 已获取 Project URL 和 anon public key
- [ ] ✅ SQL 初始化脚本已执行（4 个表都已创建）
- [ ] ✅ RLS 已启用（所有表都显示 "RLS Enabled"）
- [ ] ✅ RLS 策略已创建（4 个策略都存在）
- [ ] ✅ 本地 `.env` 文件已创建并配置
- [ ] ✅ 开发服务器已重启
- [ ] ✅ 应用可以正常创建和保存笔记
- [ ] ✅ 调试信息显示连接成功
- [ ] ✅ （如果部署）Netlify 环境变量已配置

---

## 🎉 完成！

如果所有检查项都已完成，你的 Supabase 配置就完成了！

现在你可以：
- ✅ 在应用中创建和管理笔记
- ✅ 使用分类和标签功能
- ✅ 在 Supabase Dashboard 中查看和管理数据

---

## 📚 额外资源

- [Supabase 官方文档](https://supabase.com/docs)
- [Supabase JavaScript 客户端文档](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security 指南](https://supabase.com/docs/guides/auth/row-level-security)

