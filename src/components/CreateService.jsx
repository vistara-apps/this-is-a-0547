import React, { useState } from 'react';
import { AgentConfigurator } from './AgentConfigurator';
import { BillingCounter } from './BillingCounter';
import { PayoutSplitter } from './PayoutSplitter';
import { CheckCircle, AlertCircle } from 'lucide-react';

export function CreateService() {
  const [currentStep, setCurrentStep] = useState(0);
  const [serviceConfig, setServiceConfig] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isCreated, setIsCreated] = useState(false);

  const steps = [
    { title: 'Configure Service', component: 'config' },
    { title: 'Review Pricing', component: 'pricing' },
    { title: 'Revenue Split', component: 'revenue' },
    { title: 'Confirm & Deploy', component: 'confirm' }
  ];

  const handleConfigSave = (config) => {
    setServiceConfig(config);
    setCurrentStep(1);
  };

  const handleDeploy = async () => {
    setIsCreating(true);
    // Simulate deployment
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsCreating(false);
    setIsCreated(true);
  };

  const mockTransaction = {
    amount: serviceConfig?.unitPrice || 0.05,
    serviceId: 'new-service',
    timestamp: new Date()
  };

  if (isCreated) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Service Created Successfully!
          </h2>
          <p className="text-gray-400 mb-8">
            Your AI service "{serviceConfig?.name}" is now live in the marketplace
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                setIsCreated(false);
                setCurrentStep(0);
                setServiceConfig(null);
              }}
              className="px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Create Another Service
            </button>
            <button className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition-colors">
              View in Marketplace
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white neon-text mb-4">
          Create AI Service
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Set up your AI-powered microservice with automated revenue sharing
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center relative z-10">
              <div
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold ${
                  index <= currentStep
                    ? 'bg-neon-blue text-white'
                    : 'bg-gray-700 text-gray-400'
                }`}
              >
                {index + 1}
              </div>
              <span
                className={`text-xs mt-2 ${
                  index <= currentStep ? 'text-white' : 'text-gray-400'
                }`}
              >
                {step.title}
              </span>
            </div>
          ))}
          <div className="absolute top-4 sm:top-5 left-4 sm:left-5 right-4 sm:right-5 h-0.5 bg-gray-700 -z-10">
            <div
              className="h-full bg-neon-blue transition-all duration-500"
              style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="space-y-6">
        {currentStep === 0 && (
          <AgentConfigurator
            onSave={handleConfigSave}
            variant="advanced"
          />
        )}

        {currentStep === 1 && serviceConfig && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BillingCounter
              service={serviceConfig}
              estimatedCost={serviceConfig.unitPrice}
              variant="cost"
            />
            <BillingCounter
              service={{ ...serviceConfig, usageCount: 0 }}
              variant="usage"
            />
          </div>
        )}

        {currentStep === 2 && serviceConfig && (
          <PayoutSplitter
            transaction={mockTransaction}
            variant="detailed"
          />
        )}

        {currentStep === 3 && serviceConfig && (
          <div className="glass-effect rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-6">
              Confirm Service Deployment
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm">Service Name</label>
                  <p className="text-white font-semibold">{serviceConfig.name}</p>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">AI Model</label>
                  <p className="text-white">{serviceConfig.aiModel}</p>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Pricing</label>
                  <p className="text-neon-blue font-bold">
                    ${serviceConfig.unitPrice} {serviceConfig.pricingModel.replace('-', ' ')}
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm">Revenue Split</label>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Creator:</span>
                      <span className="text-green-400">{serviceConfig.revenueSplit.creator}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Contributors:</span>
                      <span className="text-blue-400">{serviceConfig.revenueSplit.contributors}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Platform:</span>
                      <span className="text-purple-400">{serviceConfig.revenueSplit.platform}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5" />
                <div>
                  <h4 className="text-yellow-400 font-semibold text-sm">
                    Important Notes
                  </h4>
                  <ul className="text-yellow-300 text-xs mt-2 space-y-1">
                    <li>• Once deployed, pricing changes require 24h notice</li>
                    <li>• Revenue splits are locked for 30 days after deployment</li>
                    <li>• Service must maintain 95% uptime for marketplace listing</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        {currentStep < steps.length - 1 ? (
          <button
            onClick={() => setCurrentStep(currentStep + 1)}
            disabled={currentStep === 0 && !serviceConfig}
            className="px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleDeploy}
            disabled={isCreating}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {isCreating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Deploying...</span>
              </>
            ) : (
              <span>Deploy Service</span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}