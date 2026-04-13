import { motion } from 'motion/react';
import { Eye, Target, Award, Star } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="relative py-24 bg-gray-50 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=2000" 
            alt="Store Interior" 
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Eye Zone Optics provides stylish eyewear and high-quality prescription lenses to help customers see clearly while looking fashionable.
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1582142407894-ec85a1260a46?auto=format&fit=crop&q=80&w=1000" 
              alt="Eye Zone Optics Store" 
              className="rounded-3xl shadow-2xl"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">About Eye Zone Optics</h2>
              <p className="text-gray-600 leading-relaxed">
                Located in the heart of Bahria Town Karachi, Eye Zone Optics has established itself as a premier destination for quality eyewear. We believe that glasses are more than just a visual aid; they are a statement of your personal style. Our curated collection features everything from timeless classics to the latest fashion trends.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                Provide affordable eyewear with professional optical guidance. We strive to make premium vision care accessible to everyone, ensuring that every customer leaves our store seeing perfectly and feeling confident in their new look.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Stats/Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          <div className="bg-gray-50 p-8 rounded-3xl text-center">
            <div className="text-4xl font-heading font-bold text-primary mb-2">5.0</div>
            <div className="flex justify-center text-yellow-400 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
            <p className="text-gray-600 font-medium">Customer Rating</p>
          </div>
          <div className="bg-gray-50 p-8 rounded-3xl text-center">
            <div className="text-4xl font-heading font-bold text-primary mb-2">1000+</div>
            <div className="h-6 mb-2"></div>
            <p className="text-gray-600 font-medium">Frames in Stock</p>
          </div>
          <div className="bg-gray-50 p-8 rounded-3xl text-center">
            <div className="text-4xl font-heading font-bold text-primary mb-2">100%</div>
            <div className="h-6 mb-2"></div>
            <p className="text-gray-600 font-medium">Satisfaction Guarantee</p>
          </div>
        </div>
      </div>
    </div>
  );
}
