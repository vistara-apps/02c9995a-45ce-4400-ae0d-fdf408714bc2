# StallSnap - Market Vendor Sales & Inventory Tracker

A lightning-fast Base Mini App for market vendors to track sales and inventory in real-time.

## Features

- ⚡ **Lightning-Fast Sale Logging**: Log sales in under 3 seconds with one-tap interface
- 📦 **Event-Based Inventory**: Track stock per market/event with real-time updates
- 🔔 **Live Stock Alerts**: Get notified when inventory runs low
- 📊 **Performance Analytics**: Compare events and optimize inventory (Premium)
- 🤖 **AI Restock Recommendations**: Smart suggestions based on historical data (Premium)
- 💰 **Micro-Transactions**: Pay-as-you-go premium features via Base Wallet

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Coinbase L2)
- **Wallet Integration**: OnchainKit + Base MiniKit
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local`:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── layout.tsx          # Root layout with providers
├── page.tsx            # Main dashboard
├── providers.tsx       # OnchainKit provider setup
└── globals.css         # Global styles + Tailwind

components/
├── MainDashboard.tsx   # Main app interface
├── EventHeader.tsx     # Active event display
├── QuickActions.tsx    # Quick action buttons
├── RecentActivity.tsx  # Activity feed
└── SaleModal.tsx       # Sale logging modal

lib/
├── types.ts            # TypeScript interfaces
└── mockData.ts         # Mock data for demo
```

## Key Features Implementation

### Lightning-Fast Sale Logging
- One-tap primary button always visible
- Product grid with quantity selectors
- Haptic feedback on sale confirmation
- <3 second flow from open to logged

### Event-Based Inventory
- Each market is a separate event session
- Track starting stock vs. current stock
- Compare performance across events
- Event-specific analytics

### Live Stock Alerts
- Real-time notifications via Base Wallet
- Configurable thresholds per product
- Quick actions: Restock or Mark Sold Out
- Visual badges: Healthy, Low, Out

### Premium Features (Micro-Transactions)
- Event Performance Comparison: $0.50
- AI Restock Recommendations: $1.00
- Full Analytics Dashboard: $2.00/month
- Payments via Base Wallet (USDC)

## Design System

### Colors
- **Primary**: Fresh Green (#22c55e) - Action buttons, success states
- **Accent**: Warm Orange (#fb923c) - Highlights, warnings
- **Background**: White with gradient overlays
- **Surface**: Light gray (#f8fafc) for cards

### Typography
- **Display**: 3xl, bold, tight tracking
- **Title**: xl, semibold
- **Body**: base, normal leading
- **Caption**: sm, muted color

### Components
- **Glass Cards**: Frosted glass effect with subtle borders
- **Touch Targets**: Minimum 44px for outdoor usability
- **High Contrast**: Optimized for bright sunlight
- **Rounded Corners**: 8px (sm), 12px (md), 16px (lg)

## Deployment

Deploy to Vercel:

```bash
npm run build
vercel deploy
```

## License

MIT
