const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

// Criar preferência de pagamento (Checkout Pro - PIX, Boleto, Cartão)
export const createPaymentPreference = async (orderData) => {
  try {
    const response = await fetch(`${API_URL}/api/payments/create-preference`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Erro ao criar preferência de pagamento');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao criar preferência:', error);
    throw error;
  }
};

// Processar pagamento com cartão de crédito
export const processPayment = async (paymentData, orderData) => {
  try {
    const response = await fetch(`${API_URL}/api/payments/process-payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ paymentData, orderData }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Erro ao processar pagamento');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao processar pagamento:', error);
    throw error;
  }
};

// Verificar status do pagamento
export const getPaymentStatus = async (paymentId) => {
  try {
    const response = await fetch(`${API_URL}/api/payments/payment-status/${paymentId}`);

    if (!response.ok) {
      throw new Error('Erro ao buscar status do pagamento');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao buscar status:', error);
    throw error;
  }
};

