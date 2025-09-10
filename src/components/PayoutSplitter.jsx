import React from 'react';
import { DollarSign, Users, Percent } from 'lucide-react';

export function PayoutSplitter({ transaction, variant = 'summary' }) {
  const isDetailed = variant === 'detailed';

  // Mock payout calculation
  const calculatePayouts = (amount) => {
    const platformFee = amount * 0.1; // 10%
    const creatorShare = amount * 0.7; // 70%
    const contributorShare = amount * 0.2; // 20%

    return {
      platform: platformFee,
      creator: creatorShare,
      contributors: contributorShare,
      total: amount
    };
  };

  const payouts = calculatePayouts(transaction?.amount || 0);

  if (!isDetailed) {
    return (
      <div className="glass-effect rounded-lg p-3 sm:p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-semibold text-white flex items-center">
            <DollarSign className="w-4 h-4 mr-2 text-neon-blue" />
            Revenue Split
          </h4>
          <span className="text-neon-blue font-bold text-sm">
            ${transaction?.amount?.toFixed(3) || '0.000'}
          </span>
        </div>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-400">Creator</span>
            <span className="text-green-400">${payouts.creator.toFixed(3)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Platform</span>
            <span className="text-gray-300">${payouts.platform.toFixed(3)}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-lg p-4 sm:p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <Users className="w-5 h-5 mr-2 text-neon-purple" />
          Revenue Distribution
        </h3>
        <div className="text-right">
          <p className="text-neon-blue font-bold text-xl">
            ${payouts.total.toFixed(3)}
          </p>
          <p className="text-gray-400 text-sm">Total Revenue</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Creator Payout */}
        <div className="bg-green-900/20 rounded-lg p-4 border border-green-500/30">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                👨‍💻
              </div>
              <div>
                <p className="text-white font-semibold">Creator Share</p>
                <p className="text-green-400 text-sm">70% of revenue</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-green-400 font-bold text-lg">
                ${payouts.creator.toFixed(3)}
              </p>
              <div className="flex items-center text-green-300 text-xs">
                <Percent className="w-3 h-3 mr-1" />
                70%
              </div>
            </div>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '70%' }}></div>
          </div>
        </div>

        {/* Contributors Payout */}
        <div className="bg-blue-900/20 rounded-lg p-4 border border-blue-500/30">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                🤝
              </div>
              <div>
                <p className="text-white font-semibold">Contributors</p>
                <p className="text-blue-400 text-sm">20% shared</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-blue-400 font-bold text-lg">
                ${payouts.contributors.toFixed(3)}
              </p>
              <div className="flex items-center text-blue-300 text-xs">
                <Percent className="w-3 h-3 mr-1" />
                20%
              </div>
            </div>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '20%' }}></div>
          </div>
        </div>

        {/* Platform Fee */}
        <div className="bg-purple-900/20 rounded-lg p-4 border border-purple-500/30">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3">
                ⚡
              </div>
              <div>
                <p className="text-white font-semibold">Platform Fee</p>
                <p className="text-purple-400 text-sm">Infrastructure & ops</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-purple-400 font-bold text-lg">
                ${payouts.platform.toFixed(3)}
              </p>
              <div className="flex items-center text-purple-300 text-xs">
                <Percent className="w-3 h-3 mr-1" />
                10%
              </div>
            </div>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-purple-500 h-2 rounded-full" style={{ width: '10%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}