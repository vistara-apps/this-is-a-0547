import React, { useState } from 'react';
import { Settings, Sliders, Bot, Save } from 'lucide-react';

export function AgentConfigurator({ onSave, variant = 'simple' }) {
  const [config, setConfig] = useState({
    name: '',
    description: '',
    aiModel: 'gpt-4',
    pricingModel: 'per-request',
    unitPrice: 0.05,
    maxTokens: 1000,
    temperature: 0.7,
    revenueSplit: {
      creator: 70,
      contributors: 20,
      platform: 10
    }
  });

  const isAdvanced = variant === 'advanced';

  const handleSave = () => {
    onSave?.(config);
  };

  const updateRevenueSplit = (field, value) => {
    const newSplit = { ...config.revenueSplit };
    newSplit[field] = value;
    
    // Auto-adjust other fields to maintain 100%
    const total = Object.values(newSplit).reduce((sum, val) => sum + val, 0);
    if (total !== 100) {
      const diff = 100 - total;
      if (field !== 'platform') newSplit.platform = Math.max(0, newSplit.platform + diff);
    }
    
    setConfig(prev => ({ ...prev, revenueSplit: newSplit }));
  };

  return (
    <div className="glass-effect rounded-lg p-4 sm:p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <Bot className="w-5 h-5 mr-2 text-neon-purple" />
          AI Service Configuration
        </h3>
        <div className="flex items-center text-gray-400 text-sm">
          <Settings className="w-4 h-4 mr-1" />
          {isAdvanced ? 'Advanced' : 'Simple'}
        </div>
      </div>

      <div className="space-y-4 sm:space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Service Name
            </label>
            <input
              type="text"
              value={config.name}
              onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none text-sm"
              placeholder="AI Content Generator"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              AI Model
            </label>
            <select
              value={config.aiModel}
              onChange={(e) => setConfig(prev => ({ ...prev, aiModel: e.target.value }))}
              className="w-full px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:border-neon-blue focus:outline-none text-sm"
            >
              <option value="gpt-4">GPT-4</option>
              <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
              <option value="claude-3">Claude 3</option>
              <option value="dall-e-3">DALL-E 3</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Description
          </label>
          <textarea
            value={config.description}
            onChange={(e) => setConfig(prev => ({ ...prev, description: e.target.value }))}
            className="w-full px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none text-sm"
            placeholder="Describe what your AI service does..."
            rows="3"
          />
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Pricing Model
            </label>
            <select
              value={config.pricingModel}
              onChange={(e) => setConfig(prev => ({ ...prev, pricingModel: e.target.value }))}
              className="w-full px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:border-neon-blue focus:outline-none text-sm"
            >
              <option value="per-request">Per Request</option>
              <option value="per-token">Per Token</option>
              <option value="per-minute">Per Minute</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Unit Price ($)
            </label>
            <input
              type="number"
              step="0.001"
              value={config.unitPrice}
              onChange={(e) => setConfig(prev => ({ ...prev, unitPrice: parseFloat(e.target.value) }))}
              className="w-full px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none text-sm"
              placeholder="0.05"
            />
          </div>
        </div>

        {isAdvanced && (
          <>
            {/* Advanced AI Settings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Max Tokens
                </label>
                <input
                  type="number"
                  value={config.maxTokens}
                  onChange={(e) => setConfig(prev => ({ ...prev, maxTokens: parseInt(e.target.value) }))}
                  className="w-full px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Temperature
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="2"
                  value={config.temperature}
                  onChange={(e) => setConfig(prev => ({ ...prev, temperature: parseFloat(e.target.value) }))}
                  className="w-full px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none text-sm"
                />
              </div>
            </div>

            {/* Revenue Split */}
            <div className="bg-gray-800/30 rounded-lg p-4">
              <h4 className="text-white font-semibold mb-4 flex items-center">
                <Sliders className="w-4 h-4 mr-2 text-neon-blue" />
                Revenue Split Configuration
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm">Creator Share</span>
                  <div className="flex items-center space-x-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={config.revenueSplit.creator}
                      onChange={(e) => updateRevenueSplit('creator', parseInt(e.target.value))}
                      className="w-20"
                    />
                    <span className="text-green-400 text-sm w-10">
                      {config.revenueSplit.creator}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm">Contributors</span>
                  <div className="flex items-center space-x-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={config.revenueSplit.contributors}
                      onChange={(e) => updateRevenueSplit('contributors', parseInt(e.target.value))}
                      className="w-20"
                    />
                    <span className="text-blue-400 text-sm w-10">
                      {config.revenueSplit.contributors}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm">Platform Fee</span>
                  <span className="text-purple-400 text-sm">
                    {config.revenueSplit.platform}%
                  </span>
                </div>
              </div>
            </div>
          </>
        )}

        <button
          onClick={handleSave}
          className="w-full py-3 px-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Configuration
        </button>
      </div>
    </div>
  );
}