import { useState } from 'react';
import { Check, Upload, ArrowRight, Eye, Shield, Sun } from 'lucide-react';
import { motion } from 'motion/react';

const LENS_TYPES = [
  { id: 'single', name: 'Single Vision', desc: 'For everyday use, distance or reading', icon: Eye, price: '+$0' },
  { id: 'reading', name: 'Reading Glasses', desc: 'For reading and close-up work', icon: Eye, price: '+$0' },
  { id: 'progressive', name: 'Progressive Lenses', desc: 'Multifocal lenses with no visible lines', icon: Eye, price: '+$50' },
  { id: 'blue', name: 'Blue Light Protection', desc: 'Reduces eye strain from digital screens', icon: Shield, price: '+$20' },
  { id: 'photochromic', name: 'Photochromic Lenses', desc: 'Darkens outdoors, clear indoors', icon: Sun, price: '+$40' },
];

export default function Prescription() {
  const [step, setStep] = useState(1);
  const [selectedLens, setSelectedLens] = useState('');

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">Customize Your Glasses</h1>
          <p className="text-gray-600">Follow these simple steps to get your perfect prescription glasses.</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 -translate-y-1/2"></div>
            <div className="absolute top-1/2 left-0 h-1 bg-primary -z-10 -translate-y-1/2 transition-all duration-500" style={{ width: `${((step - 1) / 4) * 100}%` }}></div>
            
            {[1, 2, 3, 4, 5].map((num) => (
              <div key={num} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
                  step >= num ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > num ? <Check className="w-5 h-5" /> : num}
                </div>
                <span className={`text-xs mt-2 font-medium ${step >= num ? 'text-primary' : 'text-gray-500'} hidden sm:block`}>
                  {num === 1 && 'Frame'}
                  {num === 2 && 'Prescription'}
                  {num === 3 && 'Lenses'}
                  {num === 4 && 'Upload'}
                  {num === 5 && 'Review'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-3xl shadow-sm p-6 md:p-10">
          
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-heading text-2xl font-bold mb-6">Step 1: Select Your Frame</h2>
              <div className="bg-gray-50 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-8 mb-8 border border-gray-100">
                <div className="w-full md:w-1/3 aspect-[4/3] bg-white rounded-xl overflow-hidden flex items-center justify-center p-4 shadow-sm">
                  <img src="https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=600" alt="Selected Frame" className="w-full h-auto mix-blend-multiply" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">Aura Classic</h3>
                  <p className="text-gray-500 mb-4">Color: Matte Black | Size: Medium</p>
                  <div className="text-2xl font-bold text-primary mb-6">$45.00</div>
                  <button className="text-secondary font-medium hover:underline">Change Frame</button>
                </div>
              </div>
              <div className="flex justify-end">
                <button onClick={() => setStep(2)} className="bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center">
                  Continue to Prescription <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-heading text-2xl font-bold mb-6">Step 2: Enter Prescription Details</h2>
              <p className="text-gray-600 mb-8">You can enter your prescription manually or skip this and just upload a photo in Step 4.</p>
              
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="p-4 border-b border-gray-200 font-semibold text-gray-700">Eye</th>
                      <th className="p-4 border-b border-gray-200 font-semibold text-gray-700">SPH (Sphere)</th>
                      <th className="p-4 border-b border-gray-200 font-semibold text-gray-700">CYL (Cylinder)</th>
                      <th className="p-4 border-b border-gray-200 font-semibold text-gray-700">Axis</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-4 border-b border-gray-100 font-medium text-gray-900">OD (Right)</td>
                      <td className="p-4 border-b border-gray-100"><input type="text" placeholder="0.00" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></td>
                      <td className="p-4 border-b border-gray-100"><input type="text" placeholder="0.00" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></td>
                      <td className="p-4 border-b border-gray-100"><input type="text" placeholder="0" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></td>
                    </tr>
                    <tr>
                      <td className="p-4 border-b border-gray-100 font-medium text-gray-900">OS (Left)</td>
                      <td className="p-4 border-b border-gray-100"><input type="text" placeholder="0.00" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></td>
                      <td className="p-4 border-b border-gray-100"><input type="text" placeholder="0.00" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></td>
                      <td className="p-4 border-b border-gray-100"><input type="text" placeholder="0" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <label className="font-medium text-gray-900">PD (Pupillary Distance):</label>
                <input type="text" placeholder="63" className="w-24 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
                <span className="text-gray-500 text-sm">mm</span>
              </div>

              <div className="flex justify-between">
                <button onClick={() => setStep(1)} className="text-gray-500 font-medium hover:text-gray-900 px-6 py-3">Back</button>
                <button onClick={() => setStep(3)} className="bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center">
                  Continue to Lenses <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-heading text-2xl font-bold mb-6">Step 3: Choose Lens Type</h2>
              <div className="grid gap-4 mb-8">
                {LENS_TYPES.map((lens) => {
                  const Icon = lens.icon;
                  return (
                    <div 
                      key={lens.id}
                      onClick={() => setSelectedLens(lens.id)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 ${
                        selectedLens === lens.id ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                        selectedLens === lens.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading font-semibold text-lg text-gray-900">{lens.name}</h3>
                        <p className="text-gray-500 text-sm">{lens.desc}</p>
                      </div>
                      <div className="font-bold text-gray-900">{lens.price}</div>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between">
                <button onClick={() => setStep(2)} className="text-gray-500 font-medium hover:text-gray-900 px-6 py-3">Back</button>
                <button 
                  onClick={() => setStep(4)} 
                  disabled={!selectedLens}
                  className="bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Upload <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-heading text-2xl font-bold mb-6">Step 4: Upload Prescription</h2>
              <p className="text-gray-600 mb-8">Please upload a clear photo or scan of your doctor's prescription.</p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-3xl p-12 text-center hover:bg-gray-50 hover:border-primary transition-colors cursor-pointer mb-8">
                <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                  <Upload className="w-10 h-10" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">Click to upload or drag and drop</h3>
                <p className="text-gray-500 text-sm">SVG, PNG, JPG or PDF (max. 5MB)</p>
              </div>

              <div className="flex justify-between">
                <button onClick={() => setStep(3)} className="text-gray-500 font-medium hover:text-gray-900 px-6 py-3">Back</button>
                <button onClick={() => setStep(5)} className="bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center">
                  Review Order <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-heading text-2xl font-bold mb-6">Step 5: Review & Add to Cart</h2>
              
              <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                <h3 className="font-heading font-semibold text-lg mb-4 border-b border-gray-200 pb-2">Order Summary</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <img src="https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=100" alt="Frame" className="w-16 h-12 object-cover rounded mix-blend-multiply" />
                      <div>
                        <p className="font-medium text-gray-900">Aura Classic Frame</p>
                        <p className="text-sm text-gray-500">Matte Black</p>
                      </div>
                    </div>
                    <span className="font-medium">$45.00</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-gray-900">Blue Light Protection Lenses</p>
                      <p className="text-sm text-gray-500">Prescription uploaded</p>
                    </div>
                    <span className="font-medium">$20.00</span>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                    <span className="font-heading font-bold text-xl text-gray-900">Total</span>
                    <span className="font-heading font-bold text-2xl text-primary">$65.00</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button onClick={() => setStep(4)} className="text-gray-500 font-medium hover:text-gray-900 px-6 py-3">Back</button>
                <button className="bg-gray-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-primary transition-colors flex items-center">
                  Add to Cart
                </button>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
