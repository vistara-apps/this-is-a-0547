import React, { useState } from 'react';
import { TrendingUp, DollarSign, Zap, Users, Calendar, BarChart3 } from 'lucide-react';
import { PayoutSplitter } from './PayoutSplitter';
import { BillingCounter } from './BillingCounter';

export function Dashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  // Mock dashboard data
  const stats = {
    totalRevenue: 156.78,
    totalTransactions: 234,
    activeServices: 3,
    avgRating: 4.7
  };

  const recentTransactions = [
    {
      transactionId: '1',
      serviceId: '1',
      serviceName: 'AI Content Generator',
      amount: 0.05,
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: 'completed'
    },
    {
      transactionId: '2',
      serviceId: '2',
      serviceName: 'Smart Image Generator',
      amount: 0.08,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: 'completed'
    },
    {
      transactionId: '3',
      serviceId: '1',
      serviceName: 'AI Content Generator',
      amount: 0.05,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
      status: 'pending'
    }
  ];

  const myServices = [
    {
      serviceId: '1',
      name: 'AI Content Generator',
      usageCount: 89,
      revenue: 4.45,
      unitPrice: 0.05
    },
    {
      serviceId: '2',
      name: 'Data Analyzer Pro',
      usageCount: 23,
      revenue: 2.30,
      unitPrice: 0.10
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white neon-text mb-2">
            Creator Dashboard
          </h2>
          <p className="text-gray-400">
            Monitor your AI services and revenue performance
          </p>
        </div>
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <Calendar className="w-4 h-4 text-gray-400" />
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-neon-blue focus:outline-none text-sm"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="glass-effect rounded-lg p-4 sm:p-6">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-6 h-6 text-green-400" />
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-white">
            ${stats.totalRevenue}
          </p>
          <p className="text-gray-400 text-xs sm:text-sm">Total Revenue</p>
        </div>

        <div className="glass-effect rounded-lg p-4 sm:p-6">
          <div className="flex items-center justify-between mb-2">
            <Zap className="w-6 h-6 text-neon-blue" />
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-white">
            {stats.totalTransactions}
          </p>
          <p className="text-gray-400 text-xs sm:text-sm">Transactions</p>
        </div>

        <div className="glass-effect rounded-lg p-4 sm:p-6">
          <div className="flex items-center justify-between mb-2">
            <BarChart3 className="w-6 h-6 text-neon-purple" />
            <span className="text-xs text-green-400">+2</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-white">
            {stats.activeServices}
          </p>
          <p className="text-gray-400 text-xs sm:text-sm">Active Services</p>
        </div>

        <div className="glass-effect rounded-lg p-4 sm:p-6">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-6 h-6 text-yellow-400" />
            <span className="text-xs text-green-400">+0.2</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-white">
            {stats.avgRating}
          </p>
          <p className="text-gray-400 text-xs sm:text-sm">Avg Rating</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* My Services */}
        <div className="lg:col-span-2">
          <h3 className="text-xl font-semibold text-white mb-4">My Services</h3>
          <div className="space-y-4">
            {myServices.map(service => (
              <BillingCounter
                key={service.serviceId}
                service={service}
                variant="usage"
              />
            ))}
          </div>

          {/* Recent Transactions */}
          <h3 className="text-xl font-semibold text-white mt-8 mb-4">
            Recent Transactions
          </h3>
          <div className="glass-effect rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Service
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {recentTransactions.map(tx => (
                    <tr key={tx.transactionId} className="hover:bg-gray-800/30">
                      <td className="px-4 py-4 text-sm text-white">
                        {tx.serviceName}
                      </td>
                      <td className="px-4 py-4 text-sm text-neon-blue font-semibold">
                        ${tx.amount.toFixed(3)}
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            tx.status === 'completed'
                              ? 'bg-green-900/30 text-green-400'
                              : 'bg-yellow-900/30 text-yellow-400'
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-300">
                        {tx.timestamp.toLocaleTimeString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Revenue Breakdown */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Revenue Breakdown
          </h3>
          <PayoutSplitter
            transaction={{ amount: 0.15, serviceId: 'example' }}
            variant="detailed"
          />
        </div>
      </div>
    </div>
  );
}