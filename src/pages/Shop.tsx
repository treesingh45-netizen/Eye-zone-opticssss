import { useState } from 'react';
import { Filter, ChevronDown, Star, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

const PRODUCTS = [
  { id: 1, name: 'Aura Classic', price: '$45.00', image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=600', rating: 5, shape: 'Round', color: 'Black' },
  { id: 2, name: 'Nova Round', price: '$55.00', image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=600', rating: 4.8, shape: 'Round', color: 'Tortoise' },
  { id: 3, name: 'Zephyr Cat Eye', price: '$60.00', image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=600', rating: 4.9, shape: 'Cat Eye', color: 'Red' },
  { id: 4, name: 'Titan Aviator', price: '$75.00', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600', rating: 5, shape: 'Aviator', color: 'Gold' },
  { id: 5, name: 'Lumina Square', price: '$50.00', image: 'https://images.unsplash.com/photo-1582142407894-ec85a1260a46?auto=format&fit=crop&q=80&w=600', rating: 4.7, shape: 'Square', color: 'Clear' },
  { id: 6, name: 'Vanguard Rectangle', price: '$65.00', image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=600', rating: 4.6, shape: 'Rectangle', color: 'Blue' },
  { id: 7, name: 'Apex Geometric', price: '$80.00', image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=600', rating: 4.9, shape: 'Geometric', color: 'Silver' },
  { id: 8, name: 'Horizon Classic', price: '$40.00', image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=600', rating: 4.5, shape: 'Rectangle', color: 'Black' },
];

const SHAPES = ['Round', 'Square', 'Cat Eye', 'Rectangle', 'Aviator', 'Geometric'];
const COLORS = ['Black', 'Tortoise', 'Clear', 'Gold', 'Silver', 'Blue', 'Red'];
const GENDERS = ['Men', 'Women', 'Unisex'];

export default function Shop() {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="font-heading text-3xl font-bold text-gray-900">Shop Glasses</h1>
            <p className="text-gray-500 mt-1">Showing {PRODUCTS.length} products</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
              <span className="text-sm text-gray-500">Sort by:</span>
              <select className="border-none bg-transparent text-sm font-medium focus:ring-0 cursor-pointer">
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest Arrivals</option>
              </select>
            </div>
            <button 
              className="md:hidden flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm"
              onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
            >
              <Filter className="w-4 h-4" /> Filters
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={`w-full md:w-64 flex-shrink-0 ${isMobileFiltersOpen ? 'block' : 'hidden md:block'}`}>
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <div className="mb-6">
                <h3 className="font-heading font-semibold text-lg mb-4 flex justify-between items-center">
                  Frame Shape <ChevronDown className="w-4 h-4 text-gray-400" />
                </h3>
                <div className="space-y-2">
                  {SHAPES.map(shape => (
                    <label key={shape} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                      <span className="text-gray-600 group-hover:text-primary transition-colors">{shape}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-heading font-semibold text-lg mb-4 flex justify-between items-center">
                  Color <ChevronDown className="w-4 h-4 text-gray-400" />
                </h3>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map(color => (
                    <button key={color} className="px-3 py-1.5 border border-gray-200 rounded-full text-sm text-gray-600 hover:border-primary hover:text-primary transition-colors">
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-heading font-semibold text-lg mb-4 flex justify-between items-center">
                  Gender <ChevronDown className="w-4 h-4 text-gray-400" />
                </h3>
                <div className="space-y-2">
                  {GENDERS.map(gender => (
                    <label key={gender} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                      <span className="text-gray-600 group-hover:text-primary transition-colors">{gender}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-lg mb-4 flex justify-between items-center">
                  Price Range <ChevronDown className="w-4 h-4 text-gray-400" />
                </h3>
                <input type="range" className="w-full accent-primary" min="0" max="200" />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>$0</span>
                  <span>$200+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCTS.map((product) => (
                <motion.div 
                  key={product.id} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all group"
                >
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-gray-100 flex items-center justify-center">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-gray-600">
                      {product.shape}
                    </div>
                  </div>
                  <div className="mb-2 flex justify-between items-start">
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-gray-900">{product.name}</h3>
                      <p className="text-xs text-gray-500">{product.color}</p>
                    </div>
                    <span className="font-bold text-primary">{product.price}</span>
                  </div>
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 ml-1.5">({product.rating})</span>
                  </div>
                  <button className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-2.5 rounded-xl font-medium hover:bg-primary transition-colors">
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </button>
                </motion.div>
              ))}
            </div>
            
            {/* Pagination */}
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center gap-2">
                <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-50" disabled>
                  &lt;
                </button>
                <button className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-medium">
                  1
                </button>
                <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 font-medium">
                  2
                </button>
                <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 font-medium">
                  3
                </button>
                <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50">
                  &gt;
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
