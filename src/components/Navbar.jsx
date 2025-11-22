import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            个人知识库
          </Link>
          <div className="flex space-x-4">
            <Link
              to="/"
              className="px-4 py-2 text-gray-700 hover:text-blue-600 transition"
            >
              笔记列表
            </Link>
            <Link
              to="/note/new"
              className="px-4 py-2 text-gray-700 hover:text-blue-600 transition"
            >
              新建笔记
            </Link>
            <Link
              to="/categories"
              className="px-4 py-2 text-gray-700 hover:text-blue-600 transition"
            >
              分类管理
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

