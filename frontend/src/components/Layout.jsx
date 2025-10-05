import { Link, useLocation } from 'react-router-dom'

function Layout({ children }) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="border-b-2 border-neon-cyan bg-dark-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-center neon-text">
            ⚡ Binary Converter ⚡
          </h1>
          <p className="text-center text-gray-400 mt-2">All-in-One Number System Tools</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-dark-card border-b border-neon-cyan/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-8 py-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded transition-all ${
                location.pathname === '/'
                  ? 'bg-neon-cyan text-black font-bold shadow-neon'
                  : 'text-neon-cyan hover:bg-neon-cyan/10 hover:shadow-neon'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/convert"
              className={`px-4 py-2 rounded transition-all ${
                location.pathname === '/convert'
                  ? 'bg-neon-cyan text-black font-bold shadow-neon'
                  : 'text-neon-cyan hover:bg-neon-cyan/10 hover:shadow-neon'
              }`}
            >
              Convert
            </Link>
            <Link
              to="/calculate"
              className={`px-4 py-2 rounded transition-all ${
                location.pathname === '/calculate'
                  ? 'bg-neon-cyan text-black font-bold shadow-neon'
                  : 'text-neon-cyan hover:bg-neon-cyan/10 hover:shadow-neon'
              }`}
            >
              Calculate
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-neon-cyan/30 bg-dark-card mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-gray-500">
          <p>Binary Converter Web MVP • Built for Deployment Practice</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
