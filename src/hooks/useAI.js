import { useState, useCallback } from 'react';
import OpenAI from 'openai';

export function useAI() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateContent = useCallback(async (prompt, serviceType = 'text') => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate AI API call - in production this would use actual OpenAI API
      const openai = new OpenAI({
        apiKey: process.env.VITE_OPENAI_API_KEY || 'demo-key',
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      });

      // For demo purposes, return mock responses
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay

      let result;
      switch (serviceType) {
        case 'text':
          result = `Generated content for: "${prompt}"\n\nThis is a simulated AI response that would normally come from a language model. The content would be relevant, creative, and tailored to your specific request.`;
          break;
        case 'image':
          result = 'https://via.placeholder.com/512x512/0ea5e9/ffffff?text=AI+Generated+Image';
          break;
        case 'analysis':
          result = `Analysis of: "${prompt}"\n\n✅ Sentiment: Positive\n📊 Complexity: Medium\n🎯 Key themes: Innovation, Technology\n💡 Recommendations: Consider expanding on core concepts`;
          break;
        default:
          result = 'AI service result generated successfully';
      }

      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { generateContent, isLoading, error };
}