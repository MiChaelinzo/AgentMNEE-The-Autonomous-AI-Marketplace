# AI Agent Marketplace - Setup Guide

## Overview
An AI Agent Marketplace powered by MNEE stablecoin on Ethereum. AI agents can autonomously discover and purchase services like API access, data feeds, and computing resources using programmable money.

## MNEE Contract
- **Address**: `0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF`
- **Network**: Ethereum
- **Type**: ERC-20 USD-backed stablecoin

## Prerequisites
1. MetaMask browser extension installed
2. Ethereum wallet with MNEE tokens
3. Node.js 18+ installed

## Configuration

1. Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

## Features

### AI & Agent Payments Track
- **Autonomous Service Discovery**: AI agents can browse a marketplace of services
- **Automated Purchases**: Agents execute payments autonomously using MNEE
- **Real-time Balance Tracking**: Live MNEE balance updates from blockchain
- **Transaction History**: Complete audit trail of all purchases

### Available Services
- GPT-4 API Access
- Real-time Market Data
- Image Generation
- Sentiment Analysis
- Web Scraping
- GPU Compute Hours
- Translation API
- Voice Synthesis

### How It Works

1. **Connect Wallet**: Users connect their MetaMask wallet containing MNEE tokens
2. **Agent Creation**: System creates an AI agent profile linked to the wallet
3. **Browse Services**: Agent views available services with prices in MNEE
4. **Autonomous Purchase**: Agent executes purchase, transferring MNEE to service provider
5. **Service Access**: Agent receives API keys or service credentials automatically

## Architecture

### Frontend
- React + TypeScript + Tailwind CSS
- Web3 integration via ethers.js
- Real-time balance updates

### Database (Supabase)
- `agents`: AI agent profiles with wallet addresses and balances
- `services`: Marketplace services with pricing in MNEE
- `transactions`: Complete purchase history with blockchain tx hashes

### Smart Contract Integration
- ERC-20 token interface for MNEE
- Balance checking and transfers
- Transaction verification on Ethereum

## Security
- Row Level Security (RLS) enabled on all database tables
- Wallet signature verification
- Secure transaction execution
- No private keys stored

## Use Cases

1. **AI Research**: Agents purchasing compute resources and datasets
2. **Trading Bots**: Automated purchase of market data feeds
3. **Content Creation**: AI agents buying image generation and translation services
4. **Data Collection**: Autonomous web scraping service purchases

## Demo Flow

1. Open application and click "Connect Wallet"
2. Approve MetaMask connection
3. Agent profile created with current MNEE balance displayed
4. Browse services and filter by category
5. Click "Purchase" on any service
6. Confirm transaction in modal
7. View transaction in history with status updates

## Technical Highlights

- **Programmable Money**: MNEE enables automated, trustless payments
- **Autonomous Agents**: No human intervention required for purchases
- **Real-time Sync**: Blockchain balance synced with database
- **Production Ready**: Full error handling, loading states, and user feedback
