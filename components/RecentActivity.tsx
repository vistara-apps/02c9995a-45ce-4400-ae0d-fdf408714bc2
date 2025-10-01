'use client';

import { Product, EventInventory } from '@/lib/types';
import { TrendingUp, Package, AlertCircle, CheckCircle } from 'lucide-react';

interface RecentActivityProps {
  products: Product[];
  inventory: EventInventory[];
}

export function RecentActivity({ products, inventory }: RecentActivityProps) {
  const getStockStatus = (inv: EventInventory) => {
    if (inv.currentStock === 0) return 'out';
    if (inv.currentStock <= inv.lowStockThreshold) return 'low';
    return 'healthy';
  };

  const getStockBadge = (status: string, stock: number) => {
    if (status === 'out') {
      return (
        <span className="stock-badge-out flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          Sold Out
        </span>
      );
    }
    if (status === 'low') {
      return (
        <span className="stock-badge-low flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {stock} left
        </span>
      );
    }
    return (
      <span className="stock-badge-healthy flex items-center gap-1">
        <CheckCircle className="w-3 h-3" />
        {stock} in stock
      </span>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-fg">Recent Activity</h3>
        <button className="text-sm text-primary font-medium hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {/* Stock Alert */}
        <div className="glass-card p-4 rounded-lg border-l-4 border-warning">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-warning" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-semibold text-fg">Stock Alert</h4>
                <span className="text-xs text-muted">2m ago</span>
              </div>
              <p className="text-sm text-muted">Cold Brew Coffee running low</p>
            </div>
          </div>
        </div>

        {/* Recent Sale */}
        <div className="glass-card p-4 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-semibold text-fg">Sale: 1 Item</h4>
                <span className="text-xs text-muted">5m ago</span>
              </div>
              <p className="text-sm text-muted">Honey Jar - $12.99</p>
            </div>
          </div>
        </div>

        {/* Inventory Status */}
        {inventory.map((inv) => {
          const product = products.find(p => p.id === inv.productId);
          if (!product) return null;
          
          const status = getStockStatus(inv);
          
          return (
            <div key={inv.id} className="glass-card p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-surface rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="w-5 h-5 text-muted" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-fg">{product.name}</h4>
                    {getStockBadge(status, inv.currentStock)}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">
                      Started: {inv.startingStock}
                    </span>
                    <span className="text-muted">
                      Sold: {inv.startingStock - inv.currentStock}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
