import { Upload, Phone, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export default function Order() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">Place Your Order</h1>
          <p className="text-gray-600">Fill out the form below to order your custom glasses.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 md:p-10">
            <form className="space-y-8">
              
              {/* Personal Details */}
              <div>
                <h3 className="font-heading font-semibold text-xl mb-4 border-b border-gray-100 pb-2">Personal Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input type="text" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="John Doe" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input type="tel" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="03XXXXXXXXX" required />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input type="email" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="john@example.com" />
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div>
                <h3 className="font-heading font-semibold text-xl mb-4 border-b border-gray-100 pb-2">Order Details</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Frame Model *</label>
                    <input type="text" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="e.g. Aura Classic Matte Black" required />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Prescription Details (Optional)</label>
                    <textarea rows={3} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="Enter your prescription details here or upload below..."></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Upload Prescription</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                      <span className="text-sm text-gray-600">Click to upload image or PDF</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery */}
              <div>
                <h3 className="font-heading font-semibold text-xl mb-4 border-b border-gray-100 pb-2">Delivery Address</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Complete Address *</label>
                  <textarea rows={3} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="House/Apartment, Street, Area, City" required></textarea>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 flex flex-col sm:flex-row gap-4">
                <button type="submit" className="flex-1 bg-primary text-white py-4 rounded-xl font-medium text-lg hover:bg-primary/90 transition-colors flex items-center justify-center shadow-lg">
                  <ShoppingBag className="w-5 h-5 mr-2" /> Place Order
                </button>
                <a href="https://wa.me/923112466606" target="_blank" rel="noopener noreferrer" className="flex-1 bg-[#25D366] text-white py-4 rounded-xl font-medium text-lg hover:bg-[#128C7E] transition-colors flex items-center justify-center shadow-lg">
                  <Phone className="w-5 h-5 mr-2" /> Order via WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
