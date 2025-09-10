import React, { useState } from 'react';
import { Search, Filter, Package, Sparkles } from 'lucide-react';
import { ServiceCard } from './ServiceCard';
import { mockServices, mockBundles } from '../data/services';

export function Marketplace({ onServiceSelect }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showBundles, setShowBundles] = useState(false);

  const categories = ['all', 'Content', 'Visual', 'Analytics', 'Development'];

  const filteredServices = mockServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white neon-text mb-4">
          AI Microservice Marketplace
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Discover and monetize AI-powered services with transparent revenue sharing
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-gray-800/30 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search AI services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none text-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="text-gray-400 w-4 h-4" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-neon-blue focus:outline-none text-sm"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Bundle Toggle */}
          <button
            onClick={() => setShowBundles(!showBundles)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 ${
              showBundles
                ? 'bg-neon-purple text-white'
                : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>{showBundles ? 'Services' : 'Bundles'}</span>
          </button>
        </div>
      </div>

      {/* Content */}
      {showBundles ? (
        /* Bundles View */
        <div>
          <div className="flex items-center mb-6">
            <Sparkles className="w-5 h-5 text-neon-purple mr-2" />
            <h3 className="text-xl font-semibold text-white">Creator Bundles</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {mockBundles.map(bundle => (
              <div key={bundle.bundleId} className="glass-effect rounded-lg p-4 sm:p-6 hover:shadow-neon-purple cursor-pointer transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center text-lg sm:text-xl">
                      {bundle.creator.avatar}
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-white">
                        {bundle.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-400">
                        by {bundle.creator.username}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-neon-purple font-bold text-sm sm:text-base">
                      ${bundle.price}
                    </p>
                    <p className="text-green-400 text-xs">
                      {bundle.discount}% off
                    </p>
                  </div>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm mb-4">
                  {bundle.description}
                </p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">
                    {bundle.services.length} services included
                  </span>
                  <button 
                    onClick={() => onServiceSelect?.(bundle)}
                    className="px-3 py-1 bg-neon-purple text-white rounded text-xs hover:opacity-90"
                  >
                    Get Bundle
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Services View */
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">
              Available Services ({filteredServices.length})
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredServices.map(service => (
              <ServiceCard
                key={service.serviceId}
                service={service}
                variant="interactive"
                onSelect={onServiceSelect}
              />
            ))}
          </div>
        </div>
      )}

      {filteredServices.length === 0 && !showBundles && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">No services found</h3>
          <p className="text-gray-400">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}