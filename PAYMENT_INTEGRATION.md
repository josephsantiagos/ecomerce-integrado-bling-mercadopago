# Integração de Pagamento

## Status Atual

Atualmente, a plataforma utiliza uma simulação de pagamento para desenvolvimento. O sistema está preparado para integração com serviços reais de pagamento.

## Opções de Integração

### 1. Mercado Pago (Recomendado para Brasil)

#### Instalação
```bash
npm install mercadopago
```

#### Configuração no arquivo `src/pages/Checkout.js`

1. Importar o SDK do Mercado Pago:
```javascript
import { MercadoPagoConfig, Payment } from 'mercadopago';
```

2. Substituir a função `handlePayment`:
```javascript
const handlePayment = async () => {
  setProcessing(true);
  
  try {
    const client = new MercadoPagoConfig({ 
      accessToken: 'SEU_ACCESS_TOKEN_AQUI' 
    });
    const payment = new Payment(client);
    
    const paymentData = {
      transaction_amount: getTotalPrice(),
      description: 'Compra na MJS Store',
      payment_method_id: paymentMethod === 'credit' ? 'visa' : 'pix',
      payer: {
        email: formData.email,
        identification: {
          type: 'CPF',
          number: formData.cpf
        }
      }
    };
    
    const result = await payment.create({ body: paymentData });
    
    if (result.status === 'approved' || result.status === 'pending') {
      setOrderComplete(true);
      clearCart();
      setStep(3);
    }
  } catch (error) {
    console.error('Erro no pagamento:', error);
    alert('Erro ao processar pagamento. Tente novamente.');
  }
  
  setProcessing(false);
};
```

#### Obter Credenciais
1. Acesse: https://www.mercadopago.com.br/developers
2. Crie uma aplicação
3. Obtenha suas credenciais (Access Token)
4. Para testes, use as credenciais de sandbox

### 2. Stripe (Internacional)

#### Instalação
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

#### Configuração
1. Criar um backend para processar pagamentos (recomendado)
2. Usar Stripe Elements para formulários de cartão
3. Processar pagamentos via API do Stripe

### 3. PagSeguro

Similar ao Mercado Pago, mas com SDK próprio.

## Notas Importantes

- **NUNCA** exponha suas chaves de API no frontend
- Use variáveis de ambiente para credenciais
- Implemente validação de pagamento no backend
- Use modo sandbox para testes
- Implemente webhooks para confirmação de pagamento

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```
REACT_APP_MERCADOPAGO_ACCESS_TOKEN=seu_token_aqui
REACT_APP_MERCADOPAGO_PUBLIC_KEY=sua_chave_publica_aqui
```

Acesse via `process.env.REACT_APP_MERCADOPAGO_ACCESS_TOKEN`

