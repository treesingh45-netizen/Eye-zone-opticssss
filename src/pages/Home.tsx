import { Link } from 'react-router-dom';
import { ArrowRight, Star, CheckCircle, Shield, Eye, ThumbsUp } from 'lucide-react';
import { motion } from 'motion/react';

const FEATURED_CATEGORIES = [
  { name: 'Prescription Glasses', image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=800', link: '/prescription' },
  { name: 'Fashion Frames', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800', link: '/shop' },
  { name: 'Computer Glasses', image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800', link: '/shop' },
  { name: 'Sunglasses', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800', link: '/sunglasses' },
];

const BEST_SELLERS = [
  { id: 1, name: 'Aura Classic', price: '$45.00', image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=600', rating: 5 },
  { id: 2, name: 'Nova Round', price: '$55.00', image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=600', rating: 4.8 },
  { id: 3, name: 'Zephyr Cat Eye', price: '$60.00', image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=600', rating: 4.9 },
  { id: 4, name: 'Titan Aviator', price: '$75.00', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600', rating: 5 },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center bg-gray-50 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1582142407894-ec85a1260a46?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-7xl font-bold text-primary leading-tight mb-6"
            >
              See Better.<br />Look Better.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 mb-8"
            >
              Premium Eyeglasses, Sunglasses, and Prescription Lenses tailored for your perfect vision and style.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/shop" className="bg-primary text-white px-8 py-4 rounded-full font-medium text-center hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl flex items-center justify-center">
                Shop Glasses <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a href="https://wa.me/923112466606" target="_blank" rel="noopener noreferrer" className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-full font-medium text-center hover:bg-gray-50 transition-all flex items-center justify-center">
                Order on WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Find the perfect pair for every occasion, from daily wear to fashion statements.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_CATEGORIES.map((category, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="relative rounded-2xl overflow-hidden group cursor-pointer aspect-[4/5]"
              >
                <Link to={category.link}>
                  <img src={category.image} alt={category.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                    <h3 className="text-white font-heading font-semibold text-xl mb-2">{category.name}</h3>
                    <span className="text-white/80 text-sm flex items-center group-hover:text-secondary transition-colors">
                      Explore <ArrowRight className="ml-1 w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">Best Selling Frames</h2>
              <p className="text-gray-600">Our most loved styles by customers.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center text-primary font-medium hover:text-secondary transition-colors">
              View All <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BEST_SELLERS.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all group">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-gray-100 flex items-center justify-center">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-primary hover:text-white transition-colors">
                      Quick View
                    </button>
                  </div>
                </div>
                <div className="mb-2 flex justify-between items-start">
                  <h3 className="font-heading font-semibold text-lg text-gray-900">{product.name}</h3>
                  <span className="font-bold text-primary">{product.price}</span>
                </div>
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 ml-2">({product.rating})</span>
                </div>
                <button className="w-full border border-gray-200 text-gray-900 py-2.5 rounded-xl font-medium hover:bg-primary hover:text-white hover:border-primary transition-colors">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/shop" className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors">
              View All <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Why Choose Eye Zone Optics</h2>
            <p className="text-primary-100 max-w-2xl mx-auto opacity-80">We combine premium quality with expert service to give you the best eyewear experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl glass">
              <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
                <Star className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">5.0 Customer Rating</h3>
              <p className="text-sm opacity-80">Trusted by thousands of happy customers in Karachi and beyond.</p>
            </div>
            <div className="text-center p-6 rounded-2xl glass">
              <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
                <ThumbsUp className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Affordable Eyewear</h3>
              <p className="text-sm opacity-80">Premium quality glasses that don't break the bank.</p>
            </div>
            <div className="text-center p-6 rounded-2xl glass">
              <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Premium Quality</h3>
              <p className="text-sm opacity-80">Durable frames and high-clarity lenses for perfect vision.</p>
            </div>
            <div className="text-center p-6 rounded-2xl glass">
              <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Expert Service</h3>
              <p className="text-sm opacity-80">Professional optical guidance to help you find the perfect fit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-6">Order Your Perfect Glasses Today</h2>
          <p className="text-lg text-gray-600 mb-10">Browse our collection online or visit our store in Bahria Town Karachi.</p>
          <Link to="/shop" className="inline-block bg-primary text-white px-10 py-4 rounded-full font-medium text-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
            Explore Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
