import React, { useState } from 'react';
import { X, Send, Loader, AlertCircle, CheckCircle } from 'lucide-react';
import { BillingCounter } from './BillingCounter';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAI } from '../hooks/useAI';

export function ServiceModal({ service, onClose }) {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [paid, setPaid] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const { createSession } = usePaymentContext();
  const { generateContent, isLoading } = useAI();

  const handlePayAndGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setProcessing(true);
    setError('');

    try {
      // Process payment
      const amount = `$${service.unitPrice.toFixed(3)}`;
      await createSession(amount);
      setPaid(true);

      // Generate AI content
      const aiResult = await generateContent(prompt, service.category?.toLowerCase());
      setResult(aiResult);
    } catch (err) {
      setError(err.message || 'Transaction failed');
    } finally {
      setProcessing(false);
    }
  };

  const getServiceIcon = (category) => {
    switch (category) {
      case 'Content': return '📝';
      case 'Visual': return '🎨';
      case 'Analytics': return '📊';
      case 'Development': return '⚡';
      default: return '🤖';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-900 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-700">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-xl">
              {getServiceIcon(service.category)}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">
                {service.name}
              </h2>
              <p className="text-gray-400 text-sm">
                by {service.creator?.username}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Service Description */}
          <div>
            <p className="text-gray-300 mb-4">{service.description}</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-neon-blue/20 text-neon-blue text-xs rounded">
                {service.aiModel}
              </span>
              <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded">
                {service.category}
              </span>
            </div>
          </div>

          {/* Billing */}
          <BillingCounter
            service={service}
            estimatedCost={service.unitPrice}
            variant="cost"
          />

          {/* Input */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Enter your prompt or request:
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Describe what you want the AI to ${service.category?.toLowerCase() === 'visual' ? 'create' : 'generate'}...`}
              className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none resize-none"
              rows="4"
              disabled={processing || isLoading}
            />
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-red-400" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Result */}
          {result && (
            <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <h4 className="text-green-400 font-semibold">AI Generated Result</h4>
              </div>
              {service.category === 'Visual' ? (
                <img
                  src={result}
                  alt="AI Generated"
                  className="w-full rounded-lg"
                />
              ) : (
                <div className="text-gray-300 whitespace-pre-wrap text-sm">
                  {result}
                </div>
              )}
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={handlePayAndGenerate}
            disabled={processing || isLoading || (!prompt.trim() && !paid)}
            className="w-full py-3 px-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {processing ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                <span>Processing Payment...</span>
              </>
            ) : isLoading ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                <span>Generating Content...</span>
              </>
            ) : paid ? (
              <>
                <Send className="w-4 h-4" />
                <span>Generate Again</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Pay ${service.unitPrice.toFixed(3)} & Generate</span>
              </>
            )}
          </button>

          {paid && (
            <div className="text-center">
              <p className="text-green-400 text-sm">
                ✅ Payment successful! Revenue has been distributed automatically.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}