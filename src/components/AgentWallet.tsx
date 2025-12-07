import { Wallet, RefreshCw, Plus, Bot } from 'lucide-react';
import type { Agent } from '../types/database';

interface AgentWalletProps {
  agent: Agent | null;
  onConnect: () => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export function AgentWallet({ agent, onConnect, onRefresh, isRefreshing }: AgentWalletProps) {
  if (!agent) {
    return (
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Bot className="w-8 h-8" />
          <h2 className="text-xl font-bold">AI Agent Wallet</h2>
        </div>
        <p className="text-blue-100 mb-6">Connect your wallet to create an AI agent and start purchasing services</p>
        <button
          onClick={onConnect}
          className="w-full bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
        >
          <Wallet className="w-5 h-5" />
          Connect Wallet
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Bot className="w-8 h-8" />
          <div>
            <h2 className="text-xl font-bold">{agent.name}</h2>
            <p className="text-blue-100 text-sm">{agent.description}</p>
          </div>
        </div>
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="p-2 bg-blue-500 rounded-lg hover:bg-blue-400 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="bg-blue-500/30 rounded-lg p-4 mb-4">
        <p className="text-blue-100 text-sm mb-1">Available Balance</p>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold">{Number(agent.balance_mnee).toFixed(2)}</span>
          <span className="text-xl font-medium text-blue-100">MNEE</span>
        </div>
      </div>

      <div className="bg-blue-500/20 rounded-lg p-3">
        <p className="text-blue-100 text-xs mb-1">Wallet Address</p>
        <p className="font-mono text-sm truncate">{agent.wallet_address}</p>
      </div>
    </div>
  );
}
