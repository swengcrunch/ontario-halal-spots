import { MapPin, Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <MapPin className="h-8 w-8 text-teal-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">Ontario Halal Spots</h1>
              <p className="text-xs text-gray-500">Discover authentic halal cuisine</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#restaurants" className="text-gray-700 hover:text-teal-600 transition-colors font-medium">
              Restaurants
            </a>
            <a href="#about" className="text-gray-700 hover:text-teal-600 transition-colors font-medium">
              About
            </a>
            <a href="#contact" className="text-gray-700 hover:text-teal-600 transition-colors font-medium">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
