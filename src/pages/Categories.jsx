import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [newCategoryName, setNewCategoryName] = useState('')
  const [newTagName, setNewTagName] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
    fetchTags()
  }, [])

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

      if (error) throw error
      setCategories(data || [])
      setLoading(false)
    } catch (error) {
      console.error('Error fetching categories:', error)
      alert('加载分类失败: ' + error.message)
      setLoading(false)
    }
  }

  const fetchTags = async () => {
    try {
      const { data, error } = await supabase
        .from('tags')
        .select('*')
        .order('name')

      if (error) throw error
      setTags(data || [])
    } catch (error) {
      console.error('Error fetching tags:', error)
    }
  }

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) {
      alert('请输入分类名称')
      return
    }

    try {
      const { error } = await supabase
        .from('categories')
        .insert({ name: newCategoryName.trim() })

      if (error) throw error
      setNewCategoryName('')
      fetchCategories()
    } catch (error) {
      console.error('Error adding category:', error)
      alert('添加分类失败: ' + error.message)
    }
  }

  const handleDeleteCategory = async (id) => {
    if (!confirm('确定要删除这个分类吗？')) return

    try {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)

      if (error) throw error
      fetchCategories()
    } catch (error) {
      console.error('Error deleting category:', error)
      alert('删除分类失败: ' + error.message)
    }
  }

  const handleAddTag = async () => {
    if (!newTagName.trim()) {
      alert('请输入标签名称')
      return
    }

    try {
      const { error } = await supabase
        .from('tags')
        .insert({ name: newTagName.trim() })

      if (error) throw error
      setNewTagName('')
      fetchTags()
    } catch (error) {
      console.error('Error adding tag:', error)
      alert('添加标签失败: ' + error.message)
    }
  }

  const handleDeleteTag = async (id) => {
    if (!confirm('确定要删除这个标签吗？')) return

    try {
      // 先删除关联
      await supabase.from('note_tags').delete().eq('tag_id', id)
      
      // 再删除标签
      const { error } = await supabase
        .from('tags')
        .delete()
        .eq('id', id)

      if (error) throw error
      fetchTags()
    } catch (error) {
      console.error('Error deleting tag:', error)
      alert('删除标签失败: ' + error.message)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">加载中...</div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">分类与标签管理</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* 分类管理 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">分类管理</h2>
          
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddCategory()}
              placeholder="输入分类名称"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAddCategory}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              添加
            </button>
          </div>

          <div className="space-y-2">
            {categories.length === 0 ? (
              <p className="text-gray-500 text-sm">暂无分类</p>
            ) : (
              categories.map((category) => (
                <div
                  key={category.id}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <span className="text-gray-800">{category.name}</span>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    删除
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 标签管理 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">标签管理</h2>
          
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
              placeholder="输入标签名称"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAddTag}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              添加
            </button>
          </div>

          <div className="space-y-2">
            {tags.length === 0 ? (
              <p className="text-gray-500 text-sm">暂无标签</p>
            ) : (
              tags.map((tag) => (
                <div
                  key={tag.id}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-sm">
                    {tag.name}
                  </span>
                  <button
                    onClick={() => handleDeleteTag(tag.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    删除
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

