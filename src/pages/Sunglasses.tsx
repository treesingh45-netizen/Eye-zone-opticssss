import { ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

const SUNGLASSES = [
  { id: 1, name: 'Maverick Aviator', price: '$85.00', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600', category: 'Men Sunglasses' },
  { id: 2, name: 'Bella Oversized', price: '$95.00', image: 'https://images.unsplash.com/photo-1582142407894-ec85a1260a46?auto=format&fit=crop&q=80&w=600', category: 'Women Sunglasses' },
  { id: 3, name: 'Stealth Polarized', price: '$110.00', image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=600', category: 'Polarized Sunglasses' },
  { id: 4, name: 'Retro Square', price: '$75.00', image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=600', category: 'Fashion Sunglasses' },
  { id: 5, name: 'Luna Cat Eye', price: '$80.00', image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=600', category: 'Women Sunglasses' },
  { id: 6, name: 'Cruiser Wayfarer', price: '$90.00', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600', category: 'Men Sunglasses' },
];

const CATEGORIES = ['All', 'Men Sunglasses', 'Women Sunglasses', 'Polarized Sunglasses', 'Fashion Sunglasses'];

export default function Sunglasses() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Banner */}
      <div className="relative h-[40vh] bg-gray-900 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=2000" 
          alt="Sunglasses Collection" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">Sun Collection</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Protect your eyes in style with our premium sunglasses collection.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {CATEGORIES.map((category, index) => (
            <button 
              key={index} 
              className={`px-6 py-2.5 rounded-full font-medium transition-colors ${
                index === 0 ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SUNGLASSES.map((product) => (
            <motion.div 
              key={product.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-gray-100 flex items-center justify-center">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white text-gray-900 px-6 py-3 rounded-full font-medium hover:bg-primary hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" /> Quick Add
                  </button>
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">{product.name}</h3>
                <span className="font-bold text-lg text-primary">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
