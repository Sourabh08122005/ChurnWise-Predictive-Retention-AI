import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function getRetentionStrategy(customerData: any, prediction: any) {
  const prompt = `
    As a Senior Customer Success Strategist, analyze this customer's churn risk and provide specific retention recommendations.

    CUSTOMER DATA:
    ${JSON.stringify(customerData, null, 2)}

    PREDICTION:
    Risk Level: ${prediction.riskLevel}
    Churn Probability: ${(prediction.probability * 100).toFixed(1)}%
    Top Risk Factors: ${prediction.topFactors.join(', ')}

    Please provide:
    1. A concise risk summary (2 sentences).
    2. 3 targeted retention strategies for this specific customer profiles.
    3. Suggested communication style or offer.
    
    Format the response as JSON with keys: "summary", "strategies" (array), "offer".
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("AI Insight Error:", error);
    return null;
  }
}
