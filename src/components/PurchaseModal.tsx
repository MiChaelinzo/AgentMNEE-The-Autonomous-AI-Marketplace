import { X, AlertCircle, Loader2 } from 'lucide-react';
import type { Service } from '../types/database';

interface PurchaseModalProps {
  service: Service | null;
  agentBalance: number;
  onConfirm: () => void;
  onCancel: () => void;
  isProcessing: boolean;
}

export function PurchaseModal({
  service,
  agentBalance,
  onConfirm,
  onCancel,
  isProcessing,
}: PurchaseModalProps) {
  if (!service) return null;

  const hasInsufficientBalance = agentBalance < service.price_mnee;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Confirm Purchase</h2>
          <button
            onClick={onCancel}
            disabled={isProcessing}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Service</p>
            <p className="font-semibold text-gray-900">{service.name}</p>
            <p className="text-sm text-gray-500 mt-1">{service.provider_name}</p>
          </div>

          <div className="flex items-center justify-between py-3 border-t border-b border-gray-200">
            <span className="text-gray-600">Price</span>
            <span className="text-xl font-bold text-gray-900">{service.price_mnee} MNEE</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-600">Your Balance</span>
            <span className={`font-semibold ${hasInsufficientBalance ? 'text-red-600' : 'text-gray-900'}`}>
              {agentBalance.toFixed(2)} MNEE
            </span>
          </div>

          {hasInsufficientBalance && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-800">Insufficient Balance</p>
                <p className="text-xs text-red-600 mt-1">
                  You need {(service.price_mnee - agentBalance).toFixed(2)} more MNEE to complete this purchase.
                </p>
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button
              onClick={onCancel}
              disabled={isProcessing}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={hasInsufficientBalance || isProcessing}
              className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                'Confirm Purchase'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
