import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Have a question or need help finding the perfect pair? We're here for you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm">
              <h3 className="font-heading font-bold text-xl mb-6 text-gray-900">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0 mr-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Address</p>
                    <p className="text-gray-600 text-sm mt-1">Precinct, AQ Super Market<br/>Shop Number G60, 19<br/>Bahria Town Karachi<br/>Karachi, 75340, Pakistan</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0 mr-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Phone / WhatsApp</p>
                    <p className="text-gray-600 text-sm mt-1">03112466606</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100">
                <a 
                  href="https://wa.me/923112466606" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white py-3 rounded-xl font-medium hover:bg-[#128C7E] transition-colors flex items-center justify-center shadow-sm"
                >
                  <Phone className="w-5 h-5 mr-2" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm">
              <div className="flex items-center mb-6">
                <Clock className="w-6 h-6 text-primary mr-3" />
                <h3 className="font-heading font-bold text-xl text-gray-900">Business Hours</h3>
              </div>
              
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <span className="text-gray-600">Monday</span>
                  <span className="font-medium text-gray-900">1:00 PM - 10:00 PM</span>
                </li>
                <li className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <span className="text-gray-600">Tuesday</span>
                  <span className="font-medium text-gray-900">1:00 PM - 10:00 PM</span>
                </li>
                <li className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <span className="text-gray-600">Wednesday</span>
                  <span className="font-medium text-gray-900">1:00 PM - 10:30 PM</span>
                </li>
                <li className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <span className="text-gray-600">Thursday</span>
                  <span className="font-medium text-gray-900">1:00 PM - 10:00 PM</span>
                </li>
                <li className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <span className="text-gray-600">Friday</span>
                  <span className="font-medium text-gray-900">3:00 PM - 10:00 PM</span>
                </li>
                <li className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-medium text-gray-900">1:00 PM - 11:00 PM</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-gray-600">Sunday</span>
                  <span className="font-medium text-gray-900">3:00 PM - 8:30 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm h-full">
              <h3 className="font-heading font-bold text-2xl mb-6 text-gray-900">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                    <input type="text" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input type="email" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input type="text" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="How can we help you?" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea rows={6} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none" placeholder="Write your message here..."></textarea>
                </div>
                <button type="submit" className="bg-primary text-white px-8 py-4 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center justify-center w-full md:w-auto shadow-md">
                  <Send className="w-4 h-4 mr-2" /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="bg-white p-4 rounded-3xl shadow-sm">
          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-gray-100 relative">
            {/* Placeholder for Google Maps iframe */}
            <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-400">
              <MapPin className="w-12 h-12 mb-2 opacity-50" />
              <p>Google Maps Integration</p>
              <p className="text-sm">Bahria Town Karachi</p>
            </div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3616.486663248881!2d67.3204!3d24.9837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU5JzAxLjMiTiA2N8KwMTknMTMuNCJF!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}
