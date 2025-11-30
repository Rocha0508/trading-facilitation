'use client';

import { TrendingUp, TrendingDown, Minus, CheckCircle, AlertCircle } from 'lucide-react';
import type { AnalysisResult } from '@/lib/types';

interface AnalysisResultProps {
  result: AnalysisResult;
  imageUrl: string;
  onNewAnalysis: () => void;
}

export function AnalysisResult({ result, imageUrl, onNewAnalysis }: AnalysisResultProps) {
  const getSignalConfig = () => {
    switch (result.signal) {
      case 'BUY':
        return {
          icon: TrendingUp,
          color: 'text-green-500',
          bg: 'bg-green-500/10',
          border: 'border-green-500',
          gradient: 'from-green-500 to-emerald-600',
          label: 'COMPRAR',
          description: 'Momento favorável para entrada'
        };
      case 'SELL':
        return {
          icon: TrendingDown,
          color: 'text-red-500',
          bg: 'bg-red-500/10',
          border: 'border-red-500',
          gradient: 'from-red-500 to-rose-600',
          label: 'VENDER',
          description: 'Momento favorável para saída'
        };
      default:
        return {
          icon: Minus,
          color: 'text-yellow-500',
          bg: 'bg-yellow-500/10',
          border: 'border-yellow-500',
          gradient: 'from-yellow-500 to-orange-600',
          label: 'AGUARDAR',
          description: 'Aguarde melhor oportunidade'
        };
    }
  };

  const config = getSignalConfig();
  const Icon = config.icon;

  return (
    <div className="w-full max-w-4xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Sinal Principal */}
      <div className={`relative overflow-hidden rounded-3xl border-2 ${config.border} ${config.bg} p-8`}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br opacity-20 blur-3xl" 
             style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
        
        <div className="relative flex flex-col md:flex-row items-center gap-6">
          <div className={`p-6 bg-gradient-to-br ${config.gradient} rounded-2xl shadow-2xl`}>
            <Icon className="w-16 h-16 text-white" />
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h2 className={`text-5xl font-bold ${config.color} mb-2`}>
              {config.label}
            </h2>
            <p className="text-gray-400 text-lg">{config.description}</p>
          </div>

          <div className="text-center">
            <div className={`text-4xl font-bold ${config.color}`}>
              {result.confidence}%
            </div>
            <p className="text-gray-500 text-sm">Confiança</p>
          </div>
        </div>
      </div>

      {/* Grid de Informações */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Imagem Analisada */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            Gráfico Analisado
          </h3>
          <img 
            src={imageUrl} 
            alt="Gráfico analisado" 
            className="w-full rounded-lg border border-gray-700"
          />
        </div>

        {/* Análise Técnica */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-purple-500" />
            Análise Técnica
          </h3>
          
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500 mb-1">Justificativa</p>
              <p className="text-gray-300 leading-relaxed">{result.reasoning}</p>
            </div>

            {result.patterns.length > 0 && (
              <div>
                <p className="text-sm text-gray-500 mb-2">Padrões Identificados</p>
                <div className="flex flex-wrap gap-2">
                  {result.patterns.map((pattern, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-700"
                    >
                      {pattern}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-gray-800">
              <p className="text-xs text-gray-600">
                Análise realizada em {result.timestamp.toLocaleString('pt-BR')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Botão Nova Análise */}
      <button
        onClick={onNewAnalysis}
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
      >
        Analisar Novo Gráfico
      </button>

      {/* Disclaimer */}
      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
        <p className="text-yellow-200 text-sm text-center">
          ⚠️ <strong>Aviso:</strong> Esta análise é apenas informativa. Trading envolve riscos significativos. 
          Sempre avalie suas condições financeiras antes de operar.
        </p>
      </div>
    </div>
  );
}
