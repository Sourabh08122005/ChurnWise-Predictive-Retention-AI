/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  BarChart3, 
  Search, 
  TrendingUp, 
  LayoutDashboard, 
  AlertCircle,
  HelpCircle,
  Settings,
  Bell,
  LogOut,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MetricCard } from './components/MetricCard';
import { ChurnDashboard } from './components/ChurnDashboard';
import { PredictionForm } from './components/PredictionForm';
import { ResultDisplay } from './components/ResultDisplay';
import { CustomerData, PredictionResult } from './lib/churnLogic';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'predictor'>('dashboard');
  const [prediction, setPrediction] = useState<{ data: CustomerData; result: PredictionResult } | null>(null);

  const handlePredict = (data: CustomerData, result: PredictionResult) => {
    setPrediction({ data, result });
  };

  const handleReset = () => {
    setPrediction(null);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed inset-y-0 z-50">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-black tracking-tight leading-tight">
              Churn<span className="text-blue-500">Wise</span>
            </h1>
          </div>

          <nav className="space-y-1">
            <button
              onClick={() => { setActiveTab('dashboard'); setPrediction(null); }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",
                activeTab === 'dashboard' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "text-slate-400 hover:text-white hover:bg-slate-800"
              )}
            >
              <LayoutDashboard className="w-5 h-5" />
              Intelligence Center
            </button>
            <button
              onClick={() => { setActiveTab('predictor'); setPrediction(null); }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",
                activeTab === 'predictor' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "text-slate-400 hover:text-white hover:bg-slate-800"
              )}
            >
              <Users className="w-5 h-5" />
              Risk Predictor
            </button>
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-800">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-slate-400 hover:text-white cursor-pointer px-4 py-2 transition-colors">
              <Settings className="w-5 h-5" />
              <span className="text-sm font-medium">Model Settings</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400 hover:text-white cursor-pointer px-4 py-2 transition-colors">
              <HelpCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Documentation</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-40 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 text-slate-400">
            <Search className="w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search customer records..." 
              className="bg-transparent border-none focus:ring-0 text-sm w-64 placeholder:text-slate-400"
            />
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <Bell className="w-5 h-5 text-slate-500 cursor-pointer hover:text-slate-900 transition-colors" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </div>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900 leading-none">Analyst Prime</p>
                <p className="text-xs text-slate-500 mt-1">Growth & Retention</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center text-slate-500 font-bold">
                AP
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="flex items-end justify-between">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Intelligence Dashboard</h2>
                    <p className="text-slate-500 mt-1">Global churn analysis based on historical optimization data.</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 flex items-center gap-2">
                       <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                       Real-time Model Active
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <MetricCard 
                    title="Model Accuracy" 
                    value="89%" 
                    icon={BarChart3} 
                    trend="+11% improvement" 
                    trendUp={true} 
                  />
                  <MetricCard 
                    title="Total Sample" 
                    value="50k+" 
                    icon={Users} 
                  />
                  <MetricCard 
                    title="ROC-AUC Score" 
                    value="0.91" 
                    icon={TrendingUp} 
                    trendUp={true}
                    trend="State-of-the-art"
                  />
                  <MetricCard 
                    title="High Risk Flags" 
                    value="1,284" 
                    icon={AlertCircle} 
                    trend="Requires action"
                    trendUp={false}
                  />
                </div>

                <ChurnDashboard />
              </motion.div>
            ) : (
              <motion.div
                key="predictor"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Real-time Churn Predictor</h2>
                  <p className="text-slate-500 mt-2">
                    Enter customer behavioral and contractual data to determine the probability of attrition 
                    using our optimized Random Forest production model.
                  </p>
                </div>

                {prediction ? (
                  <ResultDisplay 
                    data={prediction.data} 
                    result={prediction.result} 
                    onReset={handleReset} 
                  />
                ) : (
                  <PredictionForm onPredict={handlePredict} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
