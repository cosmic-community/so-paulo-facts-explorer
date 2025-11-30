import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="text-3xl">🇧🇷</div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">São Paulo Facts</h1>
              <p className="text-sm text-gray-500">Discover the Megacity</p>
            </div>
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link 
              href="/" 
              className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
            >
              All Facts
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}