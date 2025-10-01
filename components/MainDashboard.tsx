'use client';

import { useState } from 'react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { ShoppingCart, Package, Calendar, Settings2 } from 'lucide-react';
import { EventHeader } from './EventHeader';
import { QuickActions } from './QuickActions';
import { RecentActivity } from './RecentActivity';
import { SaleModal } from './SaleModal';
import { mockEvent, mockProducts, mockInventory } from '@/lib/mockData';

export function MainDashboard() {
  const [showSaleModal, setShowSaleModal] = useState(false);

  return (
    <div className="max-w-md mx-auto min-h-screen p-4 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-fg">StallSnap</h1>
            <p className="text-sm text-muted">Market Vendor</p>
          </div>
        </div>
        
        <Wallet>
          <ConnectWallet>
            <div className="flex items-center gap-2 glass-card px-3 py-2 rounded-lg">
              <Avatar className="w-8 h-8" />
              <Name className="text-sm font-medium" />
            </div>
          </ConnectWallet>
        </Wallet>
      </div>

      {/* Active Event */}
      <EventHeader event={mockEvent} />

      {/* Quick Actions */}
      <QuickActions />

      {/* Primary CTA - Log Sale */}
      <button
        onClick={() => setShowSaleModal(true)}
        className="w-full btn-primary text-lg py-4 mb-6 shadow-xl"
      >
        <ShoppingCart className="w-6 h-6 inline-block mr-2" />
        Log Sale
      </button>

      {/* Recent Activity */}
      <RecentActivity 
        products={mockProducts}
        inventory={mockInventory}
      />

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 glass-card border-t border-border">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center gap-1 text-primary">
              <ShoppingCart className="w-6 h-6" />
              <span className="text-xs font-medium">Sell</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-muted hover:text-fg transition-colors">
              <Package className="w-6 h-6" />
              <span className="text-xs font-medium">Inventory</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-muted hover:text-fg transition-colors">
              <Calendar className="w-6 h-6" />
              <span className="text-xs font-medium">Events</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-muted hover:text-fg transition-colors">
              <Settings2 className="w-6 h-6" />
              <span className="text-xs font-medium">Settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sale Modal */}
      {showSaleModal && (
        <SaleModal
          products={mockProducts}
          inventory={mockInventory}
          onClose={() => setShowSaleModal(false)}
        />
      )}
    </div>
  );
}
