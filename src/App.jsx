import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import DebugInfo from './components/DebugInfo'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import NoteDetail from './pages/NoteDetail'
import Categories from './pages/Categories'

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/note/:id" element={<NoteDetail />} />
              <Route path="/note/new" element={<NoteDetail />} />
              <Route path="/categories" element={<Categories />} />
            </Routes>
          </main>
          <DebugInfo />
        </div>
      </Router>
    </ErrorBoundary>
  )
}

export default App

