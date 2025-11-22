import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

// 仅在开发环境显示调试信息
export default function DebugInfo() {
  const [showDebug, setShowDebug] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState('检查中...')
  const [envStatus, setEnvStatus] = useState({})

  useEffect(() => {
    // 检查环境变量
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

    setEnvStatus({
      url: supabaseUrl ? '✅ 已配置' : '❌ 未配置',
      key: supabaseAnonKey ? '✅ 已配置' : '❌ 未配置',
      urlValue: supabaseUrl ? `${supabaseUrl.substring(0, 30)}...` : '未设置',
      keyValue: supabaseAnonKey ? `${supabaseAnonKey.substring(0, 20)}...` : '未设置',
    })

    // 测试 Supabase 连接
    const testConnection = async () => {
      try {
        const { error } = await supabase.from('notes').select('count').limit(1)
        if (error) {
          setConnectionStatus(`❌ 连接失败: ${error.message}`)
        } else {
          setConnectionStatus('✅ 连接成功')
        }
      } catch (err) {
        setConnectionStatus(`❌ 连接错误: ${err.message}`)
      }
    }

    testConnection()
  }, [])

  // 只在开发环境显示，或通过 URL 参数 ?debug=true 显示
  const isDev = import.meta.env.DEV
  const urlParams = new URLSearchParams(window.location.search)
  const shouldShow = isDev || urlParams.get('debug') === 'true'

  if (!shouldShow) return null

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!showDebug ? (
        <button
          onClick={() => setShowDebug(true)}
          className="bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg text-sm hover:bg-gray-700"
        >
          🐛 调试信息
        </button>
      ) : (
        <div className="bg-white border border-gray-300 rounded-lg shadow-xl p-4 max-w-md text-sm">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-gray-800">调试信息</h3>
            <button
              onClick={() => setShowDebug(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ×
            </button>
          </div>
          <div className="space-y-2 text-xs">
            <div>
              <strong>环境变量：</strong>
              <div className="ml-2 mt-1">
                <div>VITE_SUPABASE_URL: {envStatus.url}</div>
                <div className="text-gray-600 text-xs">{envStatus.urlValue}</div>
                <div className="mt-1">VITE_SUPABASE_ANON_KEY: {envStatus.key}</div>
                <div className="text-gray-600 text-xs">{envStatus.keyValue}</div>
              </div>
            </div>
            <div>
              <strong>连接状态：</strong>
              <div className="ml-2">{connectionStatus}</div>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <strong>提示：</strong>
              <div className="ml-2 text-gray-600">
                如果环境变量未配置，请在项目根目录创建 .env 文件
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

