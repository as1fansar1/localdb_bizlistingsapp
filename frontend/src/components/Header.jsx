import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-airbnb-red">BizList</span>
          </Link>
          <nav className="flex items-center space-x-6">
            <Link 
              to="/" 
              className="text-airbnb-dark hover:text-airbnb-red transition-colors font-medium"
            >
              Browse
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header

