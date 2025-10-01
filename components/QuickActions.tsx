'use client';

import { Camera, BarChart3, Bell, Sparkles } from 'lucide-react';

export function QuickActions() {
  return (
    <div className="grid grid-cols-4 gap-3 mb-6">
      <button className="flex flex-col items-center gap-2 glass-card p-3 rounded-lg hover:shadow-md transition-all duration-200 active:scale-95">
        <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
          <Camera className="w-5 h-5 text-secondary" />
        </div>
        <span className="text-xs font-medium text-fg">Scan</span>
      </button>
      
      <button className="flex flex-col items-center gap-2 glass-card p-3 rounded-lg hover:shadow-md transition-all duration-200 active:scale-95">
        <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-accent" />
        </div>
        <span className="text-xs font-medium text-fg">Stats</span>
      </button>
      
      <button className="flex flex-col items-center gap-2 glass-card p-3 rounded-lg hover:shadow-md transition-all duration-200 active:scale-95 relative">
        <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
          <Bell className="w-5 h-5 text-warning" />
        </div>
        <span className="text-xs font-medium text-fg">Alerts</span>
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full flex items-center justify-center text-white text-xs font-bold">
          2
        </div>
      </button>
      
      <button className="flex flex-col items-center gap-2 glass-card p-3 rounded-lg hover:shadow-md transition-all duration-200 active:scale-95">
        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <span className="text-xs font-medium text-fg">Premium</span>
      </button>
    </div>
  );
}
