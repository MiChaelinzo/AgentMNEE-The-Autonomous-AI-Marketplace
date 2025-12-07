import { ShoppingCart, TrendingUp, Zap } from 'lucide-react';
import type { Service } from '../types/database';

interface ServiceCardProps {
  service: Service;
  onPurchase: (service: Service) => void;
  disabled?: boolean;
}

export function ServiceCard({ service, onPurchase, disabled }: ServiceCardProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI Model':
        return <Zap className="w-5 h-5" />;
      case 'Data Feed':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <ShoppingCart className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'AI Model':
        return 'bg-blue-100 text-blue-700';
      case 'Data Feed':
        return 'bg-green-100 text-green-700';
      case 'Data Analysis':
        return 'bg-orange-100 text-orange-700';
      case 'Compute':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 hover:border-blue-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${getCategoryColor(service.category)}`}>
            {getCategoryIcon(service.category)}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{service.name}</h3>
            <p className="text-sm text-gray-500">{service.provider_name}</p>
          </div>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{service.description}</p>

      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-gray-900">{service.price_mnee}</span>
            <span className="text-sm text-gray-500">MNEE</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">{service.usage_count} purchases</p>
        </div>

        <button
          onClick={() => onPurchase(service)}
          disabled={disabled}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed font-medium"
        >
          Purchase
        </button>
      </div>
    </div>
  );
}
