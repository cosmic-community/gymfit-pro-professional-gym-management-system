import Link from 'next/link'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-800 border-b border-gray-700 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className="text-xl font-bold">GymFit Pro</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <Link 
              href="/members" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Members
            </Link>
            <Link 
              href="/equipment" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Equipment
            </Link>
            <Link 
              href="/plans" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Plans
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
          </div>
        </div>
      </div>
    </header>
  )
}