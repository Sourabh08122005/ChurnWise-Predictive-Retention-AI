/**
 * Simulated churn prediction model based on real-world patterns.
 * In a production environment, this would call a FastAPI or similar backend
 * hosting the Random Forest model mentioned in the project overview.
 */

export interface CustomerData {
  gender: string;
  seniorCitizen: boolean;
  partner: boolean;
  dependents: boolean;
  tenure: number;
  phoneService: boolean;
  multipleLines: string;
  internetService: string;
  onlineSecurity: boolean;
  onlineBackup: boolean;
  deviceProtection: boolean;
  techSupport: boolean;
  streamingTV: boolean;
  streamingMovies: boolean;
  contract: string;
  paperlessBilling: boolean;
  paymentMethod: string;
  monthlyCharges: number;
  totalCharges: number;
}

export interface PredictionResult {
  probability: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  topFactors: string[];
}

export function predictChurn(data: CustomerData): PredictionResult {
  let score = 0;
  const factors: string[] = [];

  // Contract analysis (Strongest predictor)
  if (data.contract === 'Month-to-month') {
    score += 0.45;
    factors.push('Month-to-month contract');
  } else if (data.contract === 'One year') {
    score += 0.1;
  }

  // Tenure analysis
  if (data.tenure < 6) {
    score += 0.3;
    factors.push('Very short tenure (< 6 months)');
  } else if (data.tenure < 12) {
    score += 0.15;
    factors.push('Short tenure (< 1 year)');
  } else if (data.tenure > 48) {
    score -= 0.2; // Loyalty bonus
  }

  // Internet service
  if (data.internetService === 'Fiber optic') {
    score += 0.15;
    factors.push('Fiber optic internet service');
  }

  // Security & Support (Retention features)
  if (!data.onlineSecurity) {
    score += 0.1;
    factors.push('No online security service');
  }
  if (!data.techSupport) {
    score += 0.1;
    factors.push('No tech support enrollment');
  }

  // Monthly charges
  if (data.monthlyCharges > 85) {
    score += 0.15;
    factors.push('High monthly charges (>$85)');
  }

  // Payment method
  if (data.paymentMethod === 'Electronic check') {
    score += 0.1;
    factors.push('Electronic check payment method');
  }

  // Final normalization
  const probability = Math.min(Math.max(score, 0.05), 0.95);
  
  let riskLevel: 'Low' | 'Medium' | 'High' = 'Low';
  if (probability > 0.7) riskLevel = 'High';
  else if (probability > 0.4) riskLevel = 'Medium';

  return {
    probability,
    riskLevel,
    topFactors: factors.slice(0, 3)
  };
}

// Mock EDA Data
export const EDA_DATA = {
  churnDistribution: [
    { name: 'Retained', value: 73.5, color: '#10b981' },
    { name: 'Churned', value: 26.5, color: '#ef4444' },
  ],
  tenureVsChurn: [
    { range: '0-12m', churn: 45, total: 2000 },
    { range: '12-24m', churn: 28, total: 1500 },
    { range: '24-48m', churn: 18, total: 3000 },
    { range: '48-72m', churn: 8, total: 3500 },
  ],
  contractImpact: [
    { type: 'Month-to-month', churnRate: 42 },
    { type: 'One year', churnRate: 11 },
    { type: 'Two year', churnRate: 3 },
  ]
};
