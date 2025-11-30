// Tipos para análise de trading
export interface AnalysisResult {
  signal: 'BUY' | 'SELL' | 'HOLD';
  confidence: number; // 0-100
  reasoning: string;
  patterns: string[];
  timestamp: Date;
}

export interface ChartAnalysis {
  isLoading: boolean;
  result: AnalysisResult | null;
  error: string | null;
}
