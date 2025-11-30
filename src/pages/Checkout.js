import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { navigate } from '../utils/navigation';
import { processPayment, createPaymentPreference } from '../services/payments';
import {
  CreditCardIcon,
  BanknotesIcon,
  CheckCircleIcon,
} from '../components/Icons';

const Checkout = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    number: '',
    complement: '',
    city: '',
    state: '',
    zipCode: '',
    cpf: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });
  const [processing, setProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);
  const [paymentError, setPaymentError] = useState(null);
  const [pixQrCode, setPixQrCode] = useState(null);
  const [pixCopyPaste, setPixCopyPaste] = useState(null);

  // Gerar número de pedido único
  const generateOrderNumber = () => {
    return `PED${Date.now().toString().slice(-8)}`;
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setPaymentError(null);
  };

  // Buscar endereço pelo CEP
  const handleCepBlur = async () => {
    if (formData.zipCode.replace(/\D/g, '').length === 8) {
      try {
        const cep = formData.zipCode.replace(/\D/g, '');
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        
        if (!data.erro) {
          setFormData({
            ...formData,
            address: data.logradouro || '',
            city: data.localidade || '',
            state: data.uf || '',
            complement: data.complemento || '',
          });
        }
      } catch (error) {
        console.error('Erro ao buscar CEP:', error);
      }
    }
  };

  const handlePayment = async () => {
    setProcessing(true);
    setPaymentError(null);

    try {
      const orderNum = generateOrderNumber();
      setOrderNumber(orderNum);

      const totalAmount = getTotalPrice();
      const shippingAddress = `${formData.address}, ${formData.number || 'S/N'}${formData.complement ? ' - ' + formData.complement : ''}, ${formData.city} - ${formData.state}, CEP: ${formData.zipCode}`;

      const orderData = {
        orderNumber: orderNum,
        customerName: formData.fullName,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
        })),
        shippingAddress,
        totalAmount,
      };

      if (paymentMethod === 'pix' || paymentMethod === 'credit') {
        // Criar preferência para Checkout Pro (PIX, Cartão, Boleto)
        const preferenceData = {
          items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          })),
          customer: {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone.replace(/\D/g, ''),
          },
          shipping: {
            address: formData.address,
            number: formData.number,
            complement: formData.complement,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode.replace(/\D/g, ''),
          },
          orderNumber: orderNum,
        };

        const preference = await createPaymentPreference(preferenceData);
        
        // Redirecionar para o Checkout Pro do Mercado Pago
        // O Checkout Pro permite pagamento com cartão, PIX, boleto, etc.
        const checkoutUrl = preference.initPoint || preference.sandboxInitPoint;
        if (checkoutUrl) {
          window.location.href = checkoutUrl;
          return;
        } else {
          throw new Error('Erro ao gerar link de pagamento');
        }
      } else if (paymentMethod === 'credit') {
        // Processar pagamento com cartão
        // Nota: Em produção, você deve usar o Mercado Pago SDK para tokenizar o cartão
        // Por enquanto, vamos simular o processo
        
        // Validar dados do cartão
        if (!formData.cardNumber || !formData.cardName || !formData.expiryDate || !formData.cvv) {
          throw new Error('Por favor, preencha todos os dados do cartão');
        }

        // Em produção, você precisaria:
        // 1. Usar o Mercado Pago SDK para tokenizar o cartão
        // 2. Enviar o token para o backend
        // Por enquanto, vamos simular com dados mockados
        
        const paymentData = {
          amount: totalAmount,
          token: 'mock_token_' + Date.now(), // Em produção, viria do SDK
          paymentMethodId: 'visa', // Em produção, detectar automaticamente
          installments: 1,
          identificationType: 'CPF',
          identificationNumber: formData.cpf.replace(/\D/g, ''),
        };

        const result = await processPayment(paymentData, orderData);

        if (result.success) {
          setOrderComplete(true);
          clearCart();
          setStep(3);
        } else {
          throw new Error(result.message || 'Erro ao processar pagamento');
        }
      }
    } catch (error) {
      console.error('Erro no pagamento:', error);
      setPaymentError(error.message || 'Erro ao processar pagamento. Tente novamente.');
    } finally {
      setProcessing(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      // Validar dados de entrega
      if (!formData.fullName || !formData.email || !formData.phone || 
          !formData.address || !formData.city || !formData.zipCode) {
        setPaymentError('Por favor, preencha todos os campos obrigatórios');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      handlePayment();
    }
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-2xl w-full bg-white rounded-xl shadow-xl p-8 text-center">
          <CheckCircleIcon className="h-20 w-20 text-green-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Pedido Confirmado!
          </h2>
          <p className="text-gray-600 mb-6">
            Seu pedido foi processado com sucesso. Você receberá um email de confirmação em breve.
          </p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-2">Número do Pedido</p>
            <p className="text-xl font-bold text-green-600">
              #{orderNumber}
            </p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Continuar Comprando
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      step >= 1
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    1
                  </div>
                  <span className="ml-2 font-medium text-gray-700">Endereço</span>
                </div>
                <div className="flex-1 h-1 bg-gray-200 mx-4">
                  <div
                    className={`h-full transition-all ${
                      step >= 2 ? 'bg-green-600' : 'bg-gray-200'
                    }`}
                    style={{ width: step >= 2 ? '100%' : '0%' }}
                  />
                </div>
                <div className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      step >= 2
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    2
                  </div>
                  <span className="ml-2 font-medium text-gray-700">Pagamento</span>
                </div>
              </div>

              {paymentError && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 text-sm">{paymentError}</p>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      Informações de Entrega
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nome Completo *
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Telefone *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '');
                            const formatted = value.length <= 10
                              ? value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
                              : value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
                            setFormData({ ...formData, phone: formatted });
                          }}
                          placeholder="(00) 00000-0000"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CPF *
                        </label>
                        <input
                          type="text"
                          name="cpf"
                          required
                          value={formData.cpf}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '');
                            const formatted = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
                            setFormData({ ...formData, cpf: formatted });
                          }}
                          placeholder="000.000.000-00"
                          maxLength="14"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CEP *
                        </label>
                        <input
                          type="text"
                          name="zipCode"
                          required
                          value={formData.zipCode}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '');
                            const formatted = value.replace(/(\d{5})(\d{3})/, '$1-$2');
                            setFormData({ ...formData, zipCode: formatted });
                          }}
                          onBlur={handleCepBlur}
                          placeholder="00000-000"
                          maxLength="9"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Estado *
                        </label>
                        <input
                          type="text"
                          name="state"
                          required
                          value={formData.state}
                          onChange={handleInputChange}
                          placeholder="SP"
                          maxLength="2"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Endereço *
                        </label>
                        <input
                          type="text"
                          name="address"
                          required
                          value={formData.address}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Número *
                        </label>
                        <input
                          type="text"
                          name="number"
                          required
                          value={formData.number}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Complemento
                        </label>
                        <input
                          type="text"
                          name="complement"
                          value={formData.complement}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Cidade *
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      Método de Pagamento
                    </h2>

                    {/* Payment Method Selection */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentMethod('credit');
                          setPaymentError(null);
                        }}
                        className={`p-4 border-2 rounded-lg flex items-center gap-3 transition-colors ${
                          paymentMethod === 'credit'
                            ? 'border-green-600 bg-green-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <CreditCardIcon className="h-6 w-6" />
                        <span className="font-medium">Cartão de Crédito</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentMethod('pix');
                          setPaymentError(null);
                        }}
                        className={`p-4 border-2 rounded-lg flex items-center gap-3 transition-colors ${
                          paymentMethod === 'pix'
                            ? 'border-green-600 bg-green-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <BanknotesIcon className="h-6 w-6" />
                        <span className="font-medium">PIX</span>
                      </button>
                    </div>

                    {(paymentMethod === 'credit' || paymentMethod === 'pix') && (
                      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
                        <div className="mb-4">
                          {paymentMethod === 'credit' ? (
                            <CreditCardIcon className="h-16 w-16 text-blue-600 mx-auto" />
                          ) : (
                            <BanknotesIcon className="h-16 w-16 text-green-600 mx-auto" />
                          )}
                        </div>
                        <p className="text-gray-700 mb-2 font-medium text-lg">
                          Checkout Pro do Mercado Pago
                        </p>
                        <p className="text-sm text-gray-600 mb-4">
                          Você será redirecionado para uma página segura do Mercado Pago onde poderá escolher:
                        </p>
                        <ul className="text-sm text-gray-600 text-left max-w-md mx-auto space-y-2 mb-4">
                          <li>✓ Cartão de crédito ou débito</li>
                          <li>✓ PIX (pagamento instantâneo)</li>
                          <li>✓ Boleto bancário</li>
                          <li>✓ Saldo na conta Mercado Pago</li>
                        </ul>
                        <p className="text-xs text-gray-500">
                          Seus dados são processados de forma 100% segura pelo Mercado Pago
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex justify-between mt-8">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setStep(step - 1);
                        setPaymentError(null);
                      }}
                      className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                    >
                      Voltar
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={processing}
                    className="ml-auto px-8 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processing
                      ? 'Processando...'
                      : step === 1
                      ? 'Continuar para Pagamento'
                      : 'Finalizar Pedido'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Resumo do Pedido
              </h2>
              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200x200?text=Produto';
                      }}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        Qtd: {item.quantity} x R$ {item.price.toFixed(2).replace('.', ',')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>R$ {getTotalPrice().toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Frete</span>
                  <span className="text-green-600">Grátis</span>
                </div>
                <div className="border-t border-gray-200 pt-2">
                  <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>Total</span>
                    <span className="text-green-600">
                      R$ {getTotalPrice().toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
