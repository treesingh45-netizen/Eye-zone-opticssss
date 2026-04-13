import { Outlet, Link } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, Phone, MapPin, Clock, Star, Facebook, Instagram } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-body">
      {/* Top Bar */}
      <div className="bg-primary text-white text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center"><Phone className="w-3 h-3 mr-1" /> 03112466606</span>
            <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> Bahria Town Karachi</span>
          </div>
          <div>
            <span className="flex items-center gap-1">5.0 <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> Customer Rating</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center">
                <span className="font-heading font-bold text-2xl text-primary tracking-tight">EYE ZONE</span>
                <span className="font-heading font-light text-2xl text-secondary ml-1">OPTICS</span>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              <Link to="/" className="text-gray-700 hover:text-primary font-medium transition-colors">Home</Link>
              <Link to="/shop" className="text-gray-700 hover:text-primary font-medium transition-colors">Shop Glasses</Link>
              <Link to="/prescription" className="text-gray-700 hover:text-primary font-medium transition-colors">Prescription</Link>
              <Link to="/sunglasses" className="text-gray-700 hover:text-primary font-medium transition-colors">Sunglasses</Link>
              <Link to="/about" className="text-gray-700 hover:text-primary font-medium transition-colors">About</Link>
              <Link to="/contact" className="text-gray-700 hover:text-primary font-medium transition-colors">Contact</Link>
            </div>

            <div className="flex items-center space-x-4">
              <button className="text-gray-500 hover:text-primary transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <Link to="/order" className="text-gray-500 hover:text-primary transition-colors relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-secondary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">0</span>
              </Link>
              <div className="md:hidden flex items-center">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-500 hover:text-primary">
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/shop" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Shop Glasses</Link>
              <Link to="/prescription" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Prescription</Link>
              <Link to="/sunglasses" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Sunglasses</Link>
              <Link to="/about" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/contact" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-1">
              <Link to="/" className="flex items-center mb-6">
                <span className="font-heading font-bold text-2xl text-white tracking-tight">EYE ZONE</span>
                <span className="font-heading font-light text-2xl text-secondary ml-1">OPTICS</span>
              </Link>
              <p className="text-gray-400 text-sm mb-6">
                Premium Eyeglasses, Sunglasses, and Prescription Lenses. See Better. Look Better.
              </p>
              <a 
                href="https://wa.me/923112466606" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center bg-[#25D366] text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-[#128C7E] transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                WhatsApp Us
              </a>
              <div className="flex space-x-4 mt-6">
                <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link to="/" className="hover:text-secondary transition-colors">Home</Link></li>
                <li><Link to="/shop" className="hover:text-secondary transition-colors">Shop Glasses</Link></li>
                <li><Link to="/prescription" className="hover:text-secondary transition-colors">Prescription Glasses</Link></li>
                <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-lg mb-6">Contact Info</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 text-secondary flex-shrink-0 mt-0.5" />
                  <span>Precinct, AQ Super Market<br/>Shop Number G60, 19<br/>Bahria Town Karachi<br/>Karachi, 75340, Pakistan</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-secondary flex-shrink-0" />
                  <span>03112466606</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-lg mb-6">Opening Hours</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex justify-between"><span>Mon, Tue, Thu:</span> <span>1:00 PM - 10:00 PM</span></li>
                <li className="flex justify-between"><span>Wednesday:</span> <span>1:00 PM - 10:30 PM</span></li>
                <li className="flex justify-between"><span>Friday:</span> <span>3:00 PM - 10:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday:</span> <span>1:00 PM - 11:00 PM</span></li>
                <li className="flex justify-between"><span>Sunday:</span> <span>3:00 PM - 8:30 PM</span></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Eye Zone Optics. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
