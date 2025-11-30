'use client';

import { useState } from 'react';
import { UploadZone } from '@/components/custom/upload-zone';
import { AnalysisResult } from '@/components/custom/analysis-result';
import { analyzeChartImage } from '@/lib/openai';
import type { ChartAnalysis } from '@/lib/types';
import { TrendingUp, Sparkles, Zap } from 'lucide-react';

export default function Home() {
  const [analysis, setAnalysis] = useState<ChartAnalysis>({
    isLoading: false,
    result: null,
    error: null
  });
  const [imageUrl, setImageUrl] = useState<string>('');

  const handleImageSelect = async (base64: string) => {
    setImageUrl(base64);
    setAnalysis({ isLoading: true, result: null, error: null });

    try {
      const result = await analyzeChartImage(base64);
      setAnalysis({
        isLoading: false,
        result: {
          ...result,
          timestamp: new Date()
        },
        error: null
      });
    } catch (error) {
      setAnalysis({
        isLoading: false,
        result: null,
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  };

  const handleNewAnalysis = () => {
    setAnalysis({ isLoading: false, result: null, error: null });
    setImageUrl('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Trading Facilitation</h1>
                <p className="text-sm text-gray-400">Análise inteligente de gráficos</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
              <Sparkles className="w-4 h-4 text-green-500" />
              <span className="text-green-500 text-sm font-semibold">IA Avançada</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {!analysis.result ? (
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Hero Section */}
            <div className="text-center space-y-4 mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-4">
                <Zap className="w-4 h-4 text-purple-500" />
                <span className="text-purple-300 text-sm font-semibold">Análise em Segundos</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Transforme Gráficos em
                <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"> Decisões Inteligentes</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Nossa IA analisa padrões técnicos e fornece sinais claros de compra ou venda em tempo real
              </p>
            </div>

            {/* Upload Zone */}
            <UploadZone 
              onImageSelect={handleImageSelect} 
              isAnalyzing={analysis.isLoading}
            />

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                {
                  icon: '🎯',
                  title: 'Precisão Técnica',
                  description: 'Análise baseada em padrões comprovados do mercado'
                },
                {
                  icon: '⚡',
                  title: 'Resultados Rápidos',
                  description: 'Sinais claros em menos de 5 segundos'
                },
                {
                  icon: '🔒',
                  title: 'Seguro e Privado',
                  description: 'Suas análises são processadas com total segurança'
                }
              ].map((feature, index) => (
                <div 
                  key={index}
                  className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors"
                >
                  <div className="text-4xl mb-3">{feature.icon}</div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Error Message */}
            {analysis.error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-center">
                <p className="text-red-400">{analysis.error}</p>
              </div>
            )}
          </div>
        ) : (
          <AnalysisResult 
            result={analysis.result}
            imageUrl={imageUrl}
            onNewAnalysis={handleNewAnalysis}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p className="mb-2">
              <strong className="text-gray-400">Trading Facilitation</strong> - Análise inteligente para traders
            </p>
            <p className="text-xs">
              ⚠️ Aviso: Os resultados do trading não são garantidos e envolvem riscos significativos. 
              Avalie suas condições financeiras antes de operar.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
