export interface Vendor {
  walletAddress: string;
  displayName: string;
  farcasterFid?: string;
  createdAt: Date;
  totalEvents: number;
  totalRevenue: number;
}

export interface Product {
  id: string;
  vendorId: string;
  name: string;
  barcode?: string;
  photoUrl?: string;
  basePrice: number;
  category: string;
  sortOrder: number;
  createdAt: Date;
}

export interface Event {
  id: string;
  vendorId: string;
  name: string;
  venueName: string;
  venueType: 'market' | 'fair' | 'festival' | 'popup';
  eventDate: Date;
  startTime: string;
  endTime: string;
  weatherCondition?: string;
  status: 'upcoming' | 'active' | 'completed';
  createdAt: Date;
}

export interface EventInventory {
  id: string;
  eventId: string;
  productId: string;
  startingStock: number;
  currentStock: number;
  lowStockThreshold: number;
  alertSent: boolean;
}

export interface Sale {
  id: string;
  eventId: string;
  timestamp: Date;
  totalAmount: number;
}

export interface SaleItem {
  id: string;
  saleId: string;
  productId: string;
  quantity: number;
  priceAtSale: number;
}

export interface StockAlert {
  id: string;
  eventId: string;
  productId: string;
  triggeredAt: Date;
  acknowledged: boolean;
  actionTaken?: string;
}

export interface PremiumUnlock {
  id: string;
  vendorId: string;
  featureType: 'comparison' | 'restock' | 'dashboard';
  eventId?: string;
  amountPaid: number;
  txHash: string;
  unlockedAt: Date;
}
