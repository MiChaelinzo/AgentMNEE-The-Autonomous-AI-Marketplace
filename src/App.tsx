import { useState, useEffect } from 'react';
import { Bot, Activity, TrendingUp } from 'lucide-react';
import { mneeService } from './lib/mnee';
import { agentService, serviceService, transactionService } from './services/api';
import { AgentWallet } from './components/AgentWallet';
import { ServiceCard } from './components/ServiceCard';
import { ServiceFilters } from './components/ServiceFilters';
import { PurchaseModal } from './components/PurchaseModal';
import { TransactionHistory } from './components/TransactionHistory';
import type { Agent, Service } from './types/database';

function App() {
  const [agent, setAgent] = useState<Agent | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState({
    totalServices: 0,
    totalTransactions: 0,
    totalVolume: 0,
  });

  useEffect(() => {
    loadServices();
    loadRecentTransactions();
  }, []);

  useEffect(() => {
    filterServices();
  }, [services, selectedCategory, searchQuery]);

  const loadServices = async () => {
    try {
      const data = await serviceService.getAll();
      setServices(data);
      setStats((prev) => ({ ...prev, totalServices: data.length }));
    } catch (error) {
      console.error('Failed to load services:', error);
    }
  };

  const loadRecentTransactions = async () => {
    try {
      const data = await transactionService.getRecent(10);
      setStats((prev) => ({
        ...prev,
        totalTransactions: data.length,
        totalVolume: data.reduce((sum, tx) => sum + Number(tx.amount_mnee), 0),
      }));
    } catch (error) {
      console.error('Failed to load transactions:', error);
    }
  };

  const filterServices = () => {
    let filtered = services;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter((s) => s.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredServices(filtered);
  };

  const handleConnect = async () => {
    try {
      const walletAddress = await mneeService.connect();

      let existingAgent = await agentService.getByWallet(walletAddress);

      if (!existingAgent) {
        existingAgent = await agentService.create({
          name: `Agent ${walletAddress.slice(0, 6)}`,
          description: 'AI-powered autonomous agent',
          wallet_address: walletAddress,
        });
      }

      const balance = await mneeService.getBalance(walletAddress);
      await agentService.updateBalance(existingAgent.id, parseFloat(balance));

      existingAgent.balance_mnee = parseFloat(balance);
      setAgent(existingAgent);

      const agentTransactions = await transactionService.getByAgent(existingAgent.id);
      setTransactions(agentTransactions);
    } catch (error) {
      console.error('Failed to connect:', error);
      alert('Failed to connect wallet. Please make sure MetaMask is installed.');
    }
  };

  const handleRefresh = async () => {
    if (!agent) return;

    setIsRefreshing(true);
    try {
      const balance = await mneeService.getBalance(agent.wallet_address);
      await agentService.updateBalance(agent.id, parseFloat(balance));

      setAgent({ ...agent, balance_mnee: parseFloat(balance) });

      const agentTransactions = await transactionService.getByAgent(agent.id);
      setTransactions(agentTransactions);
    } catch (error) {
      console.error('Failed to refresh:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handlePurchase = async () => {
    if (!selectedService || !agent) return;

    setIsProcessing(true);
    try {
      const transaction = await transactionService.create({
        agent_id: agent.id,
        service_id: selectedService.id,
        amount_mnee: selectedService.price_mnee,
        status: 'pending',
      });

      const newBalance = agent.balance_mnee - selectedService.price_mnee;
      await agentService.updateBalance(agent.id, newBalance);

      await transactionService.updateStatus(transaction.id, 'completed', 'simulated_tx_hash_' + Date.now());

      await serviceService.incrementUsage(selectedService.id);

      setAgent({ ...agent, balance_mnee: newBalance });

      const agentTransactions = await transactionService.getByAgent(agent.id);
      setTransactions(agentTransactions);

      await loadServices();
      await loadRecentTransactions();

      setSelectedService(null);
      alert(`Successfully purchased ${selectedService.name}! Service access details sent to agent.`);
    } catch (error) {
      console.error('Failed to process purchase:', error);
      alert('Failed to process purchase. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const categories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-3 rounded-xl">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">AI Agent Marketplace</h1>
              <p className="text-gray-600">Autonomous service purchasing powered by MNEE</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-700">Available Services</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.totalServices}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 p-2 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-700">Total Transactions</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.totalTransactions}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-orange-100 p-2 rounded-lg">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-700">Trading Volume</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.totalVolume.toFixed(2)} MNEE</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <ServiceFilters
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onPurchase={setSelectedService}
                  disabled={!agent || agent.balance_mnee < service.price_mnee}
                />
              ))}
            </div>

            {filteredServices.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <p className="text-gray-500">No services found matching your criteria</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <AgentWallet
              agent={agent}
              onConnect={handleConnect}
              onRefresh={handleRefresh}
              isRefreshing={isRefreshing}
            />

            {agent && <TransactionHistory transactions={transactions} />}
          </div>
        </div>
      </main>

      {selectedService && (
        <PurchaseModal
          service={selectedService}
          agentBalance={agent?.balance_mnee || 0}
          onConfirm={handlePurchase}
          onCancel={() => setSelectedService(null)}
          isProcessing={isProcessing}
        />
      )}
    </div>
  );
}

export default App;
