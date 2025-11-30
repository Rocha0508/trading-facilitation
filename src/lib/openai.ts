import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || '',
  dangerouslyAllowBrowser: true
});

export async function analyzeChartImage(imageBase64: string): Promise<{
  signal: 'BUY' | 'SELL' | 'HOLD';
  confidence: number;
  reasoning: string;
  patterns: string[];
}> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `Você é um analista técnico especializado em trading. Analise o gráfico fornecido e forneça:
1. Sinal claro: BUY (compra), SELL (venda) ou HOLD (aguardar)
2. Nível de confiança (0-100)
3. Justificativa técnica detalhada
4. Padrões identificados (suportes, resistências, tendências, candlesticks, indicadores)

Responda SEMPRE em JSON no formato:
{
  "signal": "BUY" | "SELL" | "HOLD",
  "confidence": número entre 0-100,
  "reasoning": "explicação detalhada",
  "patterns": ["padrão1", "padrão2", ...]
}`
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Analise este gráfico de trading e forneça sua recomendação:'
            },
            {
              type: 'image_url',
              image_url: {
                url: imageBase64
              }
            }
          ]
        }
      ],
      max_tokens: 1000,
      temperature: 0.3
    });

    const content = response.choices[0]?.message?.content || '{}';
    const analysis = JSON.parse(content);

    return {
      signal: analysis.signal || 'HOLD',
      confidence: analysis.confidence || 50,
      reasoning: analysis.reasoning || 'Análise não disponível',
      patterns: analysis.patterns || []
    };
  } catch (error) {
    console.error('Erro na análise:', error);
    throw new Error('Falha ao analisar o gráfico. Verifique sua chave API.');
  }
}
