import React from 'react';
import { navigate } from '../utils/navigation';
import { ClockIcon } from '../components/Icons';

const CheckoutPending = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-xl p-8 text-center">
        <ClockIcon className="h-20 w-20 text-yellow-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Pagamento Pendente
        </h2>
        <p className="text-gray-600 mb-6">
          Seu pagamento está sendo processado. Isso geralmente acontece com pagamentos via boleto ou transferência bancária.
        </p>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-yellow-800">
            <strong>Importante:</strong> Você receberá um email de confirmação assim que o pagamento for aprovado.
            O prazo pode levar até 2 dias úteis para boletos.
          </p>
        </div>
        <div className="space-y-3">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Continuar Comprando
          </button>
          <button
            onClick={() => navigate('/cart')}
            className="w-full bg-gray-200 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
          >
            Ver Meus Pedidos
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPending;

