import React, { useState } from 'react';
import { CustomerData, predictChurn, PredictionResult } from '../lib/churnLogic';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, BarChart2, Shield, CreditCard, User, LogIn } from 'lucide-react';
import { cn } from '../lib/utils';

interface PredictionFormProps {
  onPredict: (data: CustomerData, result: PredictionResult) => void;
}

export function PredictionForm({ onPredict }: PredictionFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CustomerData>({
    gender: 'Female',
    seniorCitizen: false,
    partner: false,
    dependents: false,
    tenure: 12,
    phoneService: true,
    multipleLines: 'No',
    internetService: 'Fiber optic',
    onlineSecurity: false,
    onlineBackup: false,
    deviceProtection: false,
    techSupport: false,
    streamingTV: false,
    streamingMovies: false,
    contract: 'Month-to-month',
    paperlessBilling: true,
    paymentMethod: 'Electronic check',
    monthlyCharges: 70.0,
    totalCharges: 840.0,
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
               type === 'number' ? parseFloat(value) : value
    }));
  };

  const handlePredict = () => {
    const result = predictChurn(formData);
    onPredict(formData, result);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm max-w-4xl mx-auto overflow-hidden">
      {/* Progress Bar */}
      <div className="bg-slate-50 border-bottom border-slate-200 p-1 flex">
        {[1, 2, 3].map((s) => (
          <div 
            key={s} 
            className={cn(
              "h-1 flex-1 transition-all duration-500",
              s <= step ? "bg-blue-600" : "bg-slate-200"
            )}
          />
        ))}
      </div>

      <div className="p-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 mb-6">
                <User className="w-5 h-5 text-blue-600" />
                <h3 className="text-xl font-bold text-slate-900">Personal & Account Details</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Gender</label>
                  <select 
                    name="gender" 
                    value={formData.gender} 
                    onChange={handleChange}
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div className="space-y-4 pt-8">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="seniorCitizen" 
                      checked={formData.seniorCitizen} 
                      onChange={handleChange}
                      className="w-4 h-4 rounded text-blue-600"
                    />
                    <span className="text-sm font-medium text-slate-700">Senior Citizen</span>
                  </label>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Tenure (Months)</label>
                  <input 
                    type="number" 
                    name="tenure" 
                    value={formData.tenure} 
                    onChange={handleChange}
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <p className="text-xs text-slate-400">Length of customer relationship</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Contract Type</label>
                  <select 
                    name="contract" 
                    value={formData.contract} 
                    onChange={handleChange}
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option>Month-to-month</option>
                    <option>One year</option>
                    <option>Two year</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 mb-6">
                <Shield className="w-5 h-5 text-blue-600" />
                <h3 className="text-xl font-bold text-slate-900">Services & Security</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { id: 'onlineSecurity', label: 'Online Security' },
                  { id: 'onlineBackup', label: 'Online Backup' },
                  { id: 'deviceProtection', label: 'Device Protection' },
                  { id: 'techSupport', label: 'Tech Support' },
                  { id: 'streamingTV', label: 'Streaming TV' },
                  { id: 'streamingMovies', label: 'Streaming Movies' },
                ].map((service) => (
                  <label key={service.id} className="flex items-center gap-3 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
                    <input 
                      type="checkbox" 
                      name={service.id}
                      checked={(formData as any)[service.id]} 
                      onChange={handleChange}
                      className="w-5 h-5 rounded text-blue-600"
                    />
                    <span className="text-sm font-medium text-slate-700">{service.label}</span>
                  </label>
                ))}
              </div>
              <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium text-slate-700">Internet Service</label>
                  <select 
                    name="internetService" 
                    value={formData.internetService} 
                    onChange={handleChange}
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option>Fiber optic</option>
                    <option>DSL</option>
                    <option>No</option>
                  </select>
                </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 mb-6">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <h3 className="text-xl font-bold text-slate-900">Billing & Payment</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Payment Method</label>
                  <select 
                    name="paymentMethod" 
                    value={formData.paymentMethod} 
                    onChange={handleChange}
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option>Electronic check</option>
                    <option>Mailed check</option>
                    <option>Bank transfer (automatic)</option>
                    <option>Credit card (automatic)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Monthly Charges ($)</label>
                  <input 
                    type="number" 
                    name="monthlyCharges" 
                    value={formData.monthlyCharges} 
                    onChange={handleChange}
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-4 pt-8">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="paperlessBilling" 
                      checked={formData.paperlessBilling} 
                      onChange={handleChange}
                      className="w-4 h-4 rounded text-blue-600"
                    />
                    <span className="text-sm font-medium text-slate-700">Paperless Billing</span>
                  </label>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between mt-12 pt-6 border-t border-slate-100">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold transition-all",
              step === 1 ? "text-slate-300 cursor-not-allowed" : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
          
          {step < 3 ? (
            <button
              onClick={nextStep}
              className="flex items-center gap-2 bg-blue-600 text-white px-8 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md shadow-blue-200"
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handlePredict}
              className="flex items-center gap-2 bg-blue-600 text-white px-10 py-3 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Analyze Churn Risk
              <LogIn className="w-5 h-5 ml-2" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
