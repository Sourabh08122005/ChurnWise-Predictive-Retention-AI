import React, { useEffect, useState } from 'react';
import { CustomerData, PredictionResult } from '../lib/churnLogic';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle, RefreshCcw, Sparkles, BrainCircuit, Target, Info } from 'lucide-react';
import { cn } from '../lib/utils';
import { getRetentionStrategy } from '../lib/gemini';

interface ResultDisplayProps {
  data: CustomerData;
  result: PredictionResult;
  onReset: () => void;
}

export function ResultDisplay({ data, result, onReset }: ResultDisplayProps) {
  const [aiInsights, setAiInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInsights() {
      setLoading(true);
      const insights = await getRetentionStrategy(data, result);
      setAiInsights(insights);
      setLoading(false);
    }
    fetchInsights();
  }, [data, result]);

  const riskColor = 
    result.riskLevel === 'High' ? 'text-rose-600 bg-rose-50 border-rose-200' :
    result.riskLevel === 'Medium' ? 'text-amber-600 bg-amber-50 border-amber-200' :
    'text-emerald-600 bg-emerald-50 border-emerald-200';

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Risk Score Summary */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-5 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center space-y-4"
        >
          <div className="relative w-48 h-48">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96" cy="96" r="88"
                stroke="currentColor" strokeWidth="12"
                fill="transparent"
                className="text-slate-100"
              />
              <circle
                cx="96" cy="96" r="88"
                stroke="currentColor" strokeWidth="12"
                strokeDasharray={552.92}
                strokeDashoffset={552.92 * (1 - result.probability)}
                strokeLinecap="round"
                fill="transparent"
                className={cn("transition-all duration-1000", 
                  result.riskLevel === 'High' ? 'text-rose-500' : 
                  result.riskLevel === 'Medium' ? 'text-amber-500' : 'text-emerald-500'
                )}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-extrabold text-slate-900">{(result.probability * 100).toFixed(0)}%</span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Churn Probability</span>
            </div>
          </div>
          
          <div className={cn("px-6 py-2 rounded-full border text-sm font-bold uppercase tracking-tighter", riskColor)}>
            {result.riskLevel} Potential Risk
          </div>

          <div className="pt-4 text-left w-full">
            <h5 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-slate-400" />
              Primary Drivers:
            </h5>
            <ul className="space-y-2">
              {result.topFactors.map((f, i) => (
                <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* AI Retention Recommendations */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Sparkles className="w-32 h-32" />
            </div>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <BrainCircuit className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="text-xl font-bold">ChurnWise Intel Engine</h4>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <RefreshCcw className="w-10 h-10 text-blue-400 animate-spin" />
                <p className="text-slate-400 text-sm animate-pulse">Scanning behavioral patterns & generating retention strategy...</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h5 className="text-blue-400 text-xs font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Info className="w-3 h-3" />
                    Risk Assessment
                  </h5>
                  <p className="text-slate-300 leading-relaxed italic">{aiInsights?.summary || "Unable to generate specific summary."}</p>
                </div>
                
                <div className="grid grid-cols-1 gap-4">
                  {aiInsights?.strategies?.map((strat: string, i: number) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * i }}
                      className="bg-white/5 border border-white/10 p-4 rounded-xl flex gap-4"
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
                        {i + 1}
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{strat}</p>
                    </motion.div>
                  )) || <p className="text-slate-500">Contact admin for AI strategy generation.</p>}
                </div>

                <div className="bg-blue-600/10 border border-blue-500/30 p-4 rounded-xl">
                  <h5 className="text-blue-400 text-xs font-black uppercase tracking-widest mb-1">Recommended Offer:</h5>
                  <p className="font-medium text-blue-100">{aiInsights?.offer || "Proactive engagement necessary."}</p>
                </div>
              </div>
            )}
          </div>
          
          <button
            onClick={onReset}
            className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-900 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all border border-slate-200"
          >
            <RefreshCcw className="w-5 h-5" />
            Analyze Another Profile
          </button>
        </motion.div>
      </div>
    </div>
  );
}
