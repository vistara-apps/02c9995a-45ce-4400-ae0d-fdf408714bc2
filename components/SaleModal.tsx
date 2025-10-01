'use client';

import { useState } from 'react';
import { Product, EventInventory } from '@/lib/types';
import { X, Plus, Minus, Check } from 'lucide-react';

interface SaleModalProps {
  products: Product[];
  inventory: EventInventory[];
  onClose: () => void;
}

export function SaleModal({ products, inventory, onClose }: SaleModalProps) {
  const [selectedProducts, setSelectedProducts] = useState<Map<string, number>>(new Map());
  const [showSuccess, setShowSuccess] = useState(false);

  const handleProductClick = (productId: string) => {
    const current = selectedProducts.get(productId) || 0;
    const newMap = new Map(selectedProducts);
    newMap.set(productId, current + 1);
    setSelectedProducts(newMap);
  };

  const handleQuantityChange = (productId: string, delta: number) => {
    const current = selectedProducts.get(productId) || 0;
    const newQuantity = Math.max(0, current + delta);
    const newMap = new Map(selectedProducts);
    
    if (newQuantity === 0) {
      newMap.delete(productId);
    } else {
      newMap.set(productId, newQuantity);
    }
    
    setSelectedProducts(newMap);
  };

  const calculateTotal = () => {
    let total = 0;
    selectedProducts.forEach((quantity, productId) => {
      const product = products.find(p => p.id === productId);
      if (product) {
        total += product.basePrice * quantity;
      }
    });
    return total.toFixed(2);
  };

  const handleLogSale = () => {
    // Simulate sale logging with haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    
    setShowSuccess(true);
    
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="glass-card p-8 rounded-lg max-w-sm w-full text-center space-y-4 animate-in fade-in zoom-in duration-300">
          <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-fg">Sale Logged!</h3>
          <p className="text-muted">Total: ${calculateTotal()}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center">
      <div className="glass-card w-full max-w-md rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-xl font-bold text-fg">Log Sale</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface transition-colors"
          >
            <X className="w-6 h-6 text-muted" />
          </button>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 gap-3">
            {products.map((product) => {
              const inv = inventory.find(i => i.productId === product.id);
              const quantity = selectedProducts.get(product.id) || 0;
              const isSelected = quantity > 0;
              const isOutOfStock = inv && inv.currentStock === 0;

              return (
                <button
                  key={product.id}
                  onClick={() => !isOutOfStock && handleProductClick(product.id)}
                  disabled={isOutOfStock}
                  className={`product-tile text-left relative ${
                    isSelected ? 'ring-2 ring-primary' : ''
                  } ${isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-fg text-sm">{product.name}</h3>
                      {isSelected && (
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {quantity}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">
                        ${product.basePrice.toFixed(2)}
                      </span>
                      {inv && (
                        <span className="text-xs text-muted">
                          {inv.currentStock} left
                        </span>
                      )}
                    </div>
                  </div>
                  {isOutOfStock && (
                    <div className="absolute inset-0 flex items-center justify-center bg-surface/80 rounded-lg">
                      <span className="text-sm font-semibold text-error">Sold Out</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Items */}
        {selectedProducts.size > 0 && (
          <div className="border-t border-border p-4 space-y-3">
            {Array.from(selectedProducts.entries()).map(([productId, quantity]) => {
              const product = products.find(p => p.id === productId);
              if (!product) return null;

              return (
                <div key={productId} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-fg">{product.name}</p>
                    <p className="text-sm text-muted">
                      ${product.basePrice.toFixed(2)} × {quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleQuantityChange(productId, -1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-surface hover:bg-gray-200 transition-colors"
                    >
                      <Minus className="w-4 h-4 text-fg" />
                    </button>
                    <span className="w-8 text-center font-semibold text-fg">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(productId, 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-surface hover:bg-gray-200 transition-colors"
                    >
                      <Plus className="w-4 h-4 text-fg" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-border p-4 space-y-3">
          <div className="flex items-center justify-between text-lg">
            <span className="font-semibold text-fg">Total</span>
            <span className="font-bold text-primary text-2xl">
              ${calculateTotal()}
            </span>
          </div>
          <button
            onClick={handleLogSale}
            disabled={selectedProducts.size === 0}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Log Sale
          </button>
        </div>
      </div>
    </div>
  );
}
