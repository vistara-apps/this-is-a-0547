import React from 'react';
import { Star, Zap, Users } from 'lucide-react';

export function ServiceCard({ service, variant = 'interactive', onSelect }) {
  const isInteractive = variant === 'interactive';

  return (
    <div 
      className={`glass-effect rounded-lg p-4 sm:p-6 transition-all duration-300 ${
        isInteractive ? 'hover:shadow-neon cursor-pointer hover:scale-[1.02]' : ''
      }`}
      onClick={isInteractive ? () => onSelect?.(service) : undefined}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-lg sm:text-xl">
            {service.creator?.avatar || '🤖'}
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-semibold text-white neon-text">
              {service.name}
            </h3>
            <p className="text-xs sm:text-sm text-gray-400">
              by {service.creator?.username}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-neon-blue font-bold text-sm sm:text-base">
            ${service.unitPrice}
          </p>
          <p className="text-xs text-gray-400">
            {service.pricingModel === 'per-request' ? 'per use' : 'per token'}
          </p>
        </div>
      </div>

      <p className="text-gray-300 text-xs sm:text-sm mb-4 line-clamp-2">
        {service.description}
      </p>

      <div className="flex items-center justify-between text-xs sm:text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
            <span className="text-gray-300">{service.rating}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
            <span className="text-gray-300">{service.usageCount}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-neon-blue" />
          <span className="text-neon-blue text-xs">{service.aiModel}</span>
        </div>
      </div>

      {isInteractive && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <button className="w-full py-2 px-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg text-white font-semibold text-sm hover:opacity-90 transition-opacity">
            Use Service
          </button>
        </div>
      )}
    </div>
  );
}