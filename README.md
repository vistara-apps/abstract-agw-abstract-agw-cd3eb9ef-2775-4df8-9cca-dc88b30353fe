# DeFi OmniView - Your Unified DeFi Command Center

A production-ready dApp built on Abstract L2 with Abstract Global Wallet (AGW) integration, providing a unified view of DeFi assets across multiple chains with intelligent swap and yield recommendations.

## Features

- **Cross-Chain Portfolio Aggregation**: View all your assets from multiple chains in one dashboard
- **Optimal Swap Routing**: Find the best rates and lowest fees for token swaps
- **Yield Recommendations**: Get personalized staking and yield farming suggestions
- **Gasless Transactions**: Execute transactions without gas fees via AGW
- **Native Account Abstraction**: Smart contract wallet with social login support

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **React**: 19.0.0
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW)
- **Web3 Libraries**: Wagmi v2, Viem v2
- **State Management**: React Query
- **Styling**: Tailwind CSS (standard classes only)
- **Icons**: Heroicons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build

```bash
npm run build
npm start
```

## Abstract Global Wallet Integration

This dApp uses Abstract Global Wallet (AGW) for:

- **Seamless Onboarding**: Users sign up with email, social accounts, or passkeys
- **Cross-App Compatibility**: Wallet works across all Abstract applications
- **Gasless Transactions**: Native account abstraction enables gas-free transactions
- **Smart Contract Wallet**: Built-in security and recovery features

## Architecture

### Scaling for 100M Users

- **Global State**: AbstractWalletProvider for efficient state management
- **Data Fetching**: React Query with optimized caching strategies
- **Bundle Optimization**: Dynamic imports and code splitting
- **Error Handling**: Comprehensive error boundaries and user feedback
- **SEO**: Next.js metadata and server-side rendering

### Key Components

- `Header`: Wallet connection and user info
- `Dashboard`: Main navigation and tab management
- `PortfolioOverview`: Asset aggregation and analytics
- `SwapInterface`: Token swap with optimal routing
- `YieldRecommendations`: Personalized yield strategies

## Network Information

- **Chain**: Abstract Testnet
- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

## License

MIT
