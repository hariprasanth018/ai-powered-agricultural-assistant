export interface CropRecommendation {
  cropName: string;
  confidence: number;
  expectedYield: string;
  reason: string;
}

export interface RecommendationResponse {
  recommendations: CropRecommendation[];
  farmingTips: string[];
  precautions: string[];
}

export interface SoilAnalysisResponse {
  healthScore: number;
  nutrientDeficiency: string;
  fertilizerRecommendations: string[];
  organicAlternatives: string[];
  soilImprovementSuggestions: string[];
}

export interface PestDetectionResponse {
  diseaseName: string;
  pestType: string;
  severity: string;
  prevention: string[];
  organicSolutions: string[];
  recommendedPesticides: string[];
  safetyPrecautions: string[];
}

export const geminiService = {
  async getCropRecommendations(data: any): Promise<RecommendationResponse> {
    const response = await fetch("/api/ai/crop-recommendation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async getSoilAnalysis(data: any): Promise<SoilAnalysisResponse> {
    const response = await fetch("/api/ai/soil-analysis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async detectPest(imageBase64: string): Promise<PestDetectionResponse> {
    const response = await fetch("/api/ai/detect-pest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageBase64 }),
    });
    return response.json();
  },

  async askAssistant(query: string, language: string): Promise<{ reply: string }> {
    const response = await fetch("/api/ai/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, language }),
    });
    return response.json();
  },
};
