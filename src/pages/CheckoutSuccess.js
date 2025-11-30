import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { navigate } from '../utils/navigation';
import { CheckCircleIcon } from '../components/Icons';
import { getPaymentStatus } from '../services/payments';

const CheckoutSuccess = () => {
  const { clearCart } = useCart();
  const [orderNumber, setOrderNumber] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Limpar carrinho ao entrar na página de sucesso
    clearCart();

    // Extrair parâmetros da URL (Mercado Pago adiciona automaticamente)
    const hash = window.location.hash;
    const urlParams = new URLSearchParams(window.location.search);
    
    // Mercado Pago pode passar os parâmetros via query string ou hash
    const preferenceId = urlParams.get('preference_id') || urlParams.get('preference_id');
    const paymentId = urlParams.get('payment_id');
    const status = urlParams.get('status');
    
    // Tentar extrair order number da URL
    const orderMatch = hash.match(/order=([^&]+)/) || window.location.search.match(/order=([^&]+)/);
    if (orderMatch) {
      setOrderNumber(orderMatch[1]);
    }

    // Se tiver preference_id ou payment_id, o pagamento foi processado
    if (preferenceId || paymentId) {
      // O webhook do Mercado Pago já processou o pagamento
      // Aqui podemos apenas confirmar visualmente
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [clearCart]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Processando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-xl p-8 text-center">
        <CheckCircleIcon className="h-20 w-20 text-green-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Pagamento Confirmado!
        </h2>
        <p className="text-gray-600 mb-6">
          Seu pagamento foi processado com sucesso. Você receberá um email de confirmação em breve com todos os detalhes do pedido.
        </p>
        {orderNumber && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-2">Número do Pedido</p>
            <p className="text-xl font-bold text-green-600">
              #{orderNumber}
            </p>
          </div>
        )}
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

export default CheckoutSuccess;

