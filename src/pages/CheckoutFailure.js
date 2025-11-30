import React from 'react';
import { navigate } from '../utils/navigation';
import { XMarkIcon } from '../components/Icons';

const CheckoutFailure = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-xl p-8 text-center">
        <XMarkIcon className="h-20 w-20 text-red-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Pagamento Não Processado
        </h2>
        <p className="text-gray-600 mb-6">
          Não foi possível processar seu pagamento. Isso pode ter acontecido por vários motivos:
        </p>
        <ul className="text-left text-gray-600 mb-6 space-y-2 max-w-md mx-auto">
          <li>• Dados do cartão incorretos</li>
          <li>• Saldo insuficiente</li>
          <li>• Cartão bloqueado ou expirado</li>
          <li>• Problema temporário com o processador</li>
        </ul>
        <div className="space-y-3">
          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Tentar Novamente
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-gray-200 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
          >
            Voltar para a Loja
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutFailure;

