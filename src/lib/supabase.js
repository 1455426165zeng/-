import { createClient } from '@supabase/supabase-js'

// 从环境变量读取 Supabase 配置
// 这些值需要在 .env 文件中配置
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 检查环境变量是否配置
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Supabase 环境变量未配置！')
  console.error('请在项目根目录创建 .env 文件，并添加以下内容：')
  console.error('  VITE_SUPABASE_URL=你的项目URL')
  console.error('  VITE_SUPABASE_ANON_KEY=你的anon key')
  console.error('')
  console.error('或者在 Netlify 后台配置环境变量：')
  console.error('  - VITE_SUPABASE_URL')
  console.error('  - VITE_SUPABASE_ANON_KEY')
}

// 创建 Supabase 客户端
// 即使环境变量未配置，也创建一个客户端以避免应用崩溃
// 但会在控制台显示错误信息
const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)

// 如果环境变量未配置，尝试在页面上显示提示
if (typeof window !== 'undefined' && (!supabaseUrl || !supabaseAnonKey)) {
  // 延迟显示，确保 DOM 已加载
  setTimeout(() => {
    const existingError = document.getElementById('supabase-config-error')
    if (!existingError) {
      const errorDiv = document.createElement('div')
      errorDiv.id = 'supabase-config-error'
      errorDiv.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: #ef4444;
        color: white;
        padding: 1rem;
        text-align: center;
        z-index: 9999;
        font-family: system-ui, -apple-system, sans-serif;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      `
      errorDiv.innerHTML = `
        <strong>⚠️ 配置错误：</strong> Supabase 环境变量未配置。
        请在项目根目录创建 .env 文件或在 Netlify 后台设置 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY
        <button onclick="this.parentElement.remove()" style="margin-left: 1rem; background: rgba(255,255,255,0.2); border: none; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; cursor: pointer;">×</button>
      `
      document.body.appendChild(errorDiv)
    }
  }, 100)
}

export { supabase }

