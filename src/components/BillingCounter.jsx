import React from 'react';
import { Calculator, Clock, TrendingUp } from 'lucide-react';

export function BillingCounter({ service, estimatedCost, variant = 'cost' }) {
  const isUsage = variant === 'usage';

  if (isUsage) {
    return (
      <div className="glass-effect rounded-lg p-3 sm:p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-semibold text-white flex items-center">
            <TrendingUp className="w-4 h-4 mr-2 text-neon-green" />
            Usage Stats
          </h4>
        </div>
        <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-neon-green">
              {service?.usageCount || 0}
            </p>
            <p className="text-gray-400">Total Uses</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-neon-blue">
              ${((service?.usageCount || 0) * (service?.unitPrice || 0)).toFixed(2)}
            </p>
            <p className="text-gray-400">Revenue</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-lg p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <Calculator className="w-5 h-5 mr-2 text-neon-blue" />
          Cost Estimate
        </h3>
        <div className="flex items-center text-gray-400 text-sm">
          <Clock className="w-4 h-4 mr-1" />
          Real-time
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center py-2 border-b border-gray-700">
          <span className="text-gray-300">Service</span>
          <span className="text-white font-semibold">{service?.name}</span>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-700">
          <span className="text-gray-300">Base Rate</span>
          <span className="text-neon-blue">${service?.unitPrice}</span>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-700">
          <span className="text-gray-300">Billing Model</span>
          <span className="text-gray-300 capitalize">
            {service?.pricingModel?.replace('-', ' ')}
          </span>
        </div>

        <div className="bg-neon-blue/10 rounded-lg p-4 border border-neon-blue/30">
          <div className="flex justify-between items-center">
            <span className="text-white font-semibold">Estimated Cost</span>
            <span className="text-neon-blue font-bold text-xl">
              ${estimatedCost?.toFixed(3) || service?.unitPrice?.toFixed(3)}
            </span>
          </div>
          <p className="text-gray-400 text-xs mt-1">
            Final cost may vary based on actual usage
          </p>
        </div>
      </div>
    </div>
  );
}