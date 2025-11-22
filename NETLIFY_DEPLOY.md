# Netlify 部署指南

## 📦 需要上传到 Netlify 的文件

### ✅ 必须上传的文件和文件夹

```
项目根目录/
├── index.html                    # 入口 HTML 文件
├── package.json                  # 项目依赖配置
├── package-lock.json            # 锁定依赖版本
├── vite.config.js               # Vite 配置
├── tailwind.config.js           # Tailwind CSS 配置
├── postcss.config.js            # PostCSS 配置
├── netlify.toml                 # Netlify 部署配置
├── .gitignore                   # Git 忽略文件（可选）
│
└── src/                         # 源代码目录（整个文件夹）
    ├── main.jsx                 # 应用入口
    ├── App.jsx                  # 主应用组件
    ├── index.css                # 全局样式
    │
    ├── components/              # 组件目录
    │   ├── DebugInfo.jsx
    │   ├── ErrorBoundary.jsx
    │   └── Navbar.jsx
    │
    ├── pages/                   # 页面目录
    │   ├── Home.jsx
    │   ├── Categories.jsx
    │   └── NoteDetail.jsx
    │
    └── lib/                     # 工具库
        └── supabase.js
```

### ❌ 不需要上传的文件和文件夹

- `node_modules/` - 依赖包（Netlify 会自动安装）
- `dist/` - 构建输出（Netlify 会自动构建）
- `.env` - 环境变量文件（敏感信息，不要上传）
- `.env.local` - 本地环境变量
- `*.log` - 日志文件
- `.vscode/` - VS Code 配置
- `.idea/` - IDE 配置
- `*.md` - 文档文件（可选，不影响部署）

---

## 🚀 部署方式

### 方式一：通过 Git 连接（推荐）⭐

这是最简单和推荐的方式，Netlify 会自动检测更改并重新部署。

#### 步骤：

1. **将项目推送到 Git 仓库**
   - GitHub
   - GitLab
   - Bitbucket

2. **在 Netlify 中连接仓库**
   - 登录 [Netlify](https://app.netlify.com)
   - 点击 "Add new site" → "Import an existing project"
   - 选择你的 Git 提供商并授权
   - 选择你的仓库

3. **配置构建设置**（通常会自动检测）
   - Build command: `npm run build`
   - Publish directory: `dist`

4. **配置环境变量**
   - 在 Netlify 后台 → Site settings → Environment variables
   - 添加以下变量：
     ```
     VITE_SUPABASE_URL=https://yueujmlblbyxxuhsqsbo.supabase.co
     VITE_SUPABASE_ANON_KEY=sb_publishable_C8ixVNorv3EnULttE0CqyA_KQz9jtWH
     ```

5. **部署**
   - 点击 "Deploy site"
   - Netlify 会自动构建和部署

---

### 方式二：手动拖拽上传

如果不想使用 Git，可以手动上传文件。

#### 步骤：

1. **准备上传文件**
   - 确保 `.env` 文件**不在**上传列表中
   - 确保 `node_modules/` 文件夹**不在**上传列表中

2. **构建项目**（可选，Netlify 也可以自动构建）
   ```bash
   npm run build
   ```
   这会生成 `dist/` 文件夹

3. **上传到 Netlify**
   - 登录 [Netlify](https://app.netlify.com)
   - 点击 "Add new site" → "Deploy manually"
   - 如果已经构建，拖拽 `dist/` 文件夹
   - 如果未构建，拖拽整个项目文件夹（除了 `node_modules/` 和 `.env`）

4. **配置环境变量**
   - 在 Netlify 后台 → Site settings → Environment variables
   - 添加以下变量：
     ```
     VITE_SUPABASE_URL=https://yueujmlblbyxxuhsqsbo.supabase.co
     VITE_SUPABASE_ANON_KEY=sb_publishable_C8ixVNorv3EnULttE0CqyA_KQz9jtWH
     ```

5. **如果上传的是源代码（未构建）**
   - 在 Site settings → Build & deploy → Build settings
   - Build command: `npm run build`
   - Publish directory: `dist`

---

## 🔐 环境变量配置（重要！）

**必须在 Netlify 后台配置环境变量，否则应用无法连接 Supabase！**

### 📍 设置位置导航路径：

```
Netlify 后台首页
  ↓
点击你的站点名称（进入站点概览页）
  ↓
点击顶部导航栏的 "Site settings"（站点设置）
  ↓
在左侧菜单中找到 "Environment variables"（环境变量）
  ↓
点击 "Add variable"（添加变量）按钮
```

### 🖼️ 界面说明：

**环境变量设置页面通常显示：**
- 左侧是站点设置的菜单栏
- 右侧是环境变量列表区域
- 有一个 **"Add variable"** 或 **"Add a variable"** 按钮
- 可能显示已有的环境变量列表（如果有的话）

### ✅ 配置步骤：

1. **进入 Netlify 后台**
   - 访问 https://app.netlify.com
   - 登录你的账号

2. **选择你的站点**
   - 在站点列表中点击你的站点名称

3. **进入站点设置**
   - 点击顶部导航栏的 **"Site settings"**（站点设置）
   - 或者点击站点卡片上的 **"Site configuration"** → **"Environment variables"**

4. **打开环境变量页面**
   - 在左侧菜单中找到并点击 **"Environment variables"**（环境变量）
   - 页面会显示环境变量列表（可能为空）

5. **添加环境变量**
   - 点击 **"Add variable"**（添加变量）按钮
   - 会弹出添加变量的表单

6. **填写第一个变量**
   - **Key（键）**: `VITE_SUPABASE_URL`
   - **Value（值）**: `https://yueujmlblbyxxuhsqsbo.supabase.co`
   - 点击 **"Save"** 或 **"Add variable"**

7. **添加第二个变量**
   - 再次点击 **"Add variable"**
   - **Key（键）**: `VITE_SUPABASE_ANON_KEY`
   - **Value（值）**: `sb_publishable_C8ixVNorv3EnULttE0CqyA_KQz9jtWH`
   - 点击 **"Save"** 或 **"Add variable"**

8. **确认变量已添加**
   - 你应该能看到两个变量在列表中：
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`

9. **重新部署站点**（重要！）
   - 环境变量更改后，必须重新部署才能生效
   - 返回站点概览页
   - 点击 **"Trigger deploy"** → **"Deploy site"**
   - 或者等待下一次自动部署（如果使用 Git 连接）

### 📋 需要添加的变量：

| 变量名（Key） | 变量值（Value） |
|--------------|----------------|
| `VITE_SUPABASE_URL` | `https://yueujmlblbyxxuhsqsbo.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `sb_publishable_C8ixVNorv3EnULttE0CqyA_KQz9jtWH` |

### ⚠️ 注意事项：

- **变量名必须以 `VITE_` 开头**，否则 Vite 不会将其暴露给前端代码
- **不要包含引号**：值直接填写，不需要加引号
- **区分大小写**：变量名必须完全匹配
- **修改后必须重新部署**：环境变量更改后不会自动生效，需要重新部署

---

## 📋 快速检查清单

部署前确认：

- [ ] 已上传所有源代码文件（`src/` 文件夹）
- [ ] 已上传配置文件（`package.json`, `vite.config.js`, `tailwind.config.js` 等）
- [ ] 已上传 `netlify.toml`
- [ ] **未上传** `.env` 文件
- [ ] **未上传** `node_modules/` 文件夹
- [ ] 已在 Netlify 后台配置环境变量
- [ ] 已设置正确的构建命令和发布目录

---

## 🐛 常见问题

### 问题 1：部署后显示空白页面
- **原因**：可能是路由配置问题
- **解决**：确保 `netlify.toml` 中的重定向规则已正确配置

### 问题 2：无法连接 Supabase
- **原因**：环境变量未配置或配置错误
- **解决**：
  1. 检查 Netlify 后台的环境变量是否正确
  2. 确保变量名以 `VITE_` 开头
  3. 重新部署站点

### 问题 3：样式丢失
- **原因**：Tailwind CSS 未正确构建
- **解决**：确保 `tailwind.config.js` 和 `postcss.config.js` 已上传

### 问题 4：构建失败
- **原因**：依赖未安装或配置错误
- **解决**：
  1. 检查 `package.json` 是否正确
  2. 查看 Netlify 构建日志
  3. 确保所有依赖都在 `package.json` 中

---

## 📝 注意事项

1. **不要上传 `.env` 文件**：包含敏感信息，应在 Netlify 后台配置
2. **不要上传 `node_modules/`**：Netlify 会自动安装依赖
3. **环境变量更改后需要重新部署**：修改环境变量后，点击 "Trigger deploy" → "Deploy site"
4. **使用 Git 部署更安全**：可以版本控制，自动部署，更易管理

---

## 🎉 部署成功后

部署成功后，你会获得一个 Netlify 提供的 URL，例如：
- `https://your-site-name.netlify.app`

你可以：
- 在 Netlify 后台自定义域名
- 查看部署日志
- 回滚到之前的版本
- 设置自动部署（Git 方式）

