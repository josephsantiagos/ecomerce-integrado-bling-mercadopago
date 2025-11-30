import express from 'express';
import { MercadoPagoConfig, Preference, Payment } from 'mercadopago';
import nodemailer from 'nodemailer';
import twilio from 'twilio';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Configuração do Mercado Pago conforme documentação
// https://www.mercadopago.com.br/developers/pt/docs/checkout-pro/configure-development-enviroment

let client;
let preference;
let payment;

// Função para inicializar o SDK do Mercado Pago
// Chamada após o servidor iniciar para garantir que as variáveis estejam carregadas
const initializeMercadoPago = () => {
  if (process.env.MERCADOPAGO_ACCESS_TOKEN) {
    console.log('✅ MERCADOPAGO_ACCESS_TOKEN encontrado');
    console.log('Token (primeiros 20 chars):', process.env.MERCADOPAGO_ACCESS_TOKEN.substring(0, 20));
    
    client = new MercadoPagoConfig({
      accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN,
      options: {
        timeout: 5000,
        idempotencyKey: 'abc',
      },
    });
    
    preference = new Preference(client);
    payment = new Payment(client);
    
    console.log('✅ Mercado Pago SDK configurado com sucesso');
    return true;
  } else {
    console.error('❌ MERCADOPAGO_ACCESS_TOKEN não configurado!');
    console.error('Verifique se o arquivo server/.env.server existe e contém: MERCADOPAGO_ACCESS_TOKEN=...');
    console.error('Reinicie o servidor após criar/editar o arquivo .env.server');
    return false;
  }
};

// Tentar inicializar após um pequeno delay para garantir que dotenv terminou de carregar
// Em ES modules, os imports são processados antes do código, então precisamos aguardar
setTimeout(() => {
  initializeMercadoPago();
}, 100);

// Configuração do Nodemailer
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true para 465, false para outras portas
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Configuração do Twilio (WhatsApp) - opcional
let twilioClient = null;
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
  twilioClient = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  );
}

// Função para ler template de email
const readEmailTemplate = (templateName, replacements = {}) => {
  try {
    const templatePath = path.join(__dirname, '../templates', `${templateName}.html`);
    let template = fs.readFileSync(templatePath, 'utf8');
    
    // Substituir placeholders
    Object.keys(replacements).forEach(key => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      template = template.replace(regex, replacements[key]);
    });
    
    return template;
  } catch (error) {
    console.error(`Erro ao ler template ${templateName}:`, error);
    return null;
  }
};

// Função para enviar email ao vendedor
const sendSellerEmail = async (orderData) => {
  try {
      const template = readEmailTemplate('seller-order-notification', {
      orderNumber: orderData.orderNumber,
      date: new Date().toLocaleDateString('pt-BR', { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      customerName: orderData.customerName,
      customerEmail: orderData.customerEmail,
      customerPhone: orderData.customerPhone,
      totalAmount: orderData.totalAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
      items: orderData.items.map(item => 
        `<tr>
          <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
          <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
          <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">${(item.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
        </tr>`
      ).join(''),
      shippingAddress: orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod,
      paymentStatus: orderData.paymentStatus,
    });

    if (!template) {
      // Fallback para template simples
      const mailOptions = {
        from: process.env.SMTP_USER,
        to: process.env.SELLER_EMAIL || process.env.SMTP_USER,
        subject: `🎉 Nova Venda Realizada - Pedido #${orderData.orderNumber}`,
        html: `
          <h2>Nova Venda Realizada!</h2>
          <p><strong>Número do Pedido:</strong> #${orderData.orderNumber}</p>
          <p><strong>Cliente:</strong> ${orderData.customerName}</p>
          <p><strong>Email:</strong> ${orderData.customerEmail}</p>
          <p><strong>Telefone:</strong> ${orderData.customerPhone}</p>
          <p><strong>Total:</strong> ${orderData.totalAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
          <p><strong>Método de Pagamento:</strong> ${orderData.paymentMethod}</p>
          <p><strong>Status do Pagamento:</strong> ${orderData.paymentStatus}</p>
          <h3>Itens do Pedido:</h3>
          <ul>
            ${orderData.items.map(item => `<li>${item.quantity}x ${item.name} - ${item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</li>`).join('')}
          </ul>
          <h3>Endereço de Entrega:</h3>
          <p>${orderData.shippingAddress}</p>
        `,
      };
      await transporter.sendMail(mailOptions);
    } else {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: process.env.SELLER_EMAIL || process.env.SMTP_USER,
        subject: `🎉 Nova Venda Realizada - Pedido #${orderData.orderNumber}`,
        html: template,
      });
    }
  } catch (error) {
    console.error('Erro ao enviar email para vendedor:', error);
  }
};

// Função para enviar email ao cliente
const sendCustomerEmail = async (orderData) => {
  try {
    const template = readEmailTemplate('customer-order-confirmation', {
      customerName: orderData.customerName,
      orderNumber: orderData.orderNumber,
      totalAmount: orderData.totalAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
      items: orderData.items.map(item => 
        `<tr>
          <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
          <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
          <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">${(item.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
        </tr>`
      ).join(''),
      shippingAddress: orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod,
      paymentStatus: orderData.paymentStatus,
      estimatedDelivery: orderData.estimatedDelivery,
      trackingCode: orderData.trackingCode || 'Aguardando postagem',
      trackingUrl: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/#/pedido/${orderData.orderNumber}`,
    });

    if (!template) {
      // Fallback para template simples
      const mailOptions = {
        from: process.env.SMTP_USER,
        to: orderData.customerEmail,
        subject: `✅ Pedido Confirmado - #${orderData.orderNumber}`,
        html: `
          <h2>Pedido Confirmado!</h2>
          <p>Olá ${orderData.customerName},</p>
          <p>Seu pedido foi confirmado com sucesso!</p>
          <p><strong>Número do Pedido:</strong> #${orderData.orderNumber}</p>
          <p><strong>Total:</strong> ${orderData.totalAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
          <p><strong>Status do Pagamento:</strong> ${orderData.paymentStatus}</p>
          <p><strong>Prazo de Entrega Estimado:</strong> ${orderData.estimatedDelivery}</p>
          <h3>Itens do Pedido:</h3>
          <ul>
            ${orderData.items.map(item => `<li>${item.quantity}x ${item.name} - ${item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</li>`).join('')}
          </ul>
          <h3>Endereço de Entrega:</h3>
          <p>${orderData.shippingAddress}</p>
          <p>Acompanhe seu pedido através do código de rastreamento: <strong>${orderData.trackingCode || 'Aguardando postagem'}</strong></p>
        `,
      };
      await transporter.sendMail(mailOptions);
    } else {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: orderData.customerEmail,
        subject: `✅ Pedido Confirmado - #${orderData.orderNumber}`,
        html: template,
      });
    }
  } catch (error) {
    console.error('Erro ao enviar email para cliente:', error);
  }
};

// Função para enviar WhatsApp ao vendedor
const sendSellerWhatsApp = async (orderData) => {
  try {
    if (!twilioClient) {
      console.log('Twilio não configurado, pulando envio de WhatsApp');
      return;
    }

    const sellerPhone = process.env.SELLER_PHONE; // Formato: +5511999999999
    if (!sellerPhone) {
      console.log('Telefone do vendedor não configurado');
      return;
    }

    const message = `🎉 *Nova Venda Realizada!*\n\n` +
      `*Pedido:* #${orderData.orderNumber}\n` +
      `*Cliente:* ${orderData.customerName}\n` +
      `*Email:* ${orderData.customerEmail}\n` +
      `*Telefone:* ${orderData.customerPhone}\n` +
      `*Total:* ${orderData.totalAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}\n` +
      `*Pagamento:* ${orderData.paymentMethod} - ${orderData.paymentStatus}\n\n` +
      `*Itens:*\n${orderData.items.map(item => `• ${item.quantity}x ${item.name} - ${(item.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`).join('\n')}\n\n` +
      `*Endereço de Entrega:*\n${orderData.shippingAddress}`;

    await twilioClient.messages.create({
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`, // Formato: whatsapp:+14155238886
      to: `whatsapp:${sellerPhone}`,
      body: message,
    });

    console.log('WhatsApp enviado com sucesso para o vendedor');
  } catch (error) {
    console.error('Erro ao enviar WhatsApp para vendedor:', error);
  }
};

// Salvar pedido em arquivo JSON (simulação de banco de dados)
const saveOrder = (orderData) => {
  try {
    const ordersPath = path.join(__dirname, '../../data/orders.json');
    let orders = [];
    
    if (fs.existsSync(ordersPath)) {
      orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    }
    
    orders.push({
      ...orderData,
      createdAt: new Date().toISOString(),
    });
    
    fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));
  } catch (error) {
    console.error('Erro ao salvar pedido:', error);
  }
};

// Criar preferência de pagamento (Checkout Pro - PIX, Boleto, Cartão, etc.)
// Documentação: https://www.mercadopago.com.br/developers/pt/docs/checkout-pro/create-payment-preference
router.post('/create-preference', async (req, res) => {
  try {
    // Tentar inicializar novamente se não estiver inicializado
    if (!preference && process.env.MERCADOPAGO_ACCESS_TOKEN) {
      console.log('🔄 Tentando inicializar Mercado Pago SDK...');
      initializeMercadoPago();
    }
    
    // Verificar se o Access Token está configurado
    if (!process.env.MERCADOPAGO_ACCESS_TOKEN || !preference) {
      console.error('MERCADOPAGO_ACCESS_TOKEN não configurado ou SDK não inicializado');
      console.error('Token presente?', !!process.env.MERCADOPAGO_ACCESS_TOKEN);
      console.error('Preference inicializado?', !!preference);
      return res.status(500).json({ 
        error: 'Configuração do Mercado Pago não encontrada',
        details: 'Access Token não configurado no arquivo .env.server. Reinicie o servidor após configurar.',
        solution: '1. Verifique se server/.env.server existe\n2. Confirme que MERCADOPAGO_ACCESS_TOKEN está configurado\n3. Reinicie o servidor backend'
      });
    }

    const { items, customer, shipping, orderNumber } = req.body;

    // Validações básicas
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items são obrigatórios' });
    }

    if (!customer || !customer.fullName || !customer.email) {
      return res.status(400).json({ error: 'Dados do cliente são obrigatórios' });
    }

    // Validar e formatar telefone
    const phoneNumber = customer.phone ? customer.phone.replace(/\D/g, '') : '';
    if (phoneNumber.length < 10) {
      return res.status(400).json({ error: 'Telefone inválido' });
    }

    // Construir URLs de retorno (sem placeholders, o Mercado Pago adiciona os parâmetros automaticamente)
    const frontendUrl = (process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/$/, '');
    const backendUrl = (process.env.BACKEND_URL || 'http://localhost:4000').replace(/\/$/, '');
    
    const preferenceData = {
      items: items.map(item => ({
        title: item.name || 'Produto',
        quantity: parseInt(item.quantity) || 1,
        unit_price: parseFloat(item.price) || 0,
        currency_id: 'BRL',
      })),
      payer: {
        name: customer.fullName,
        email: customer.email,
        phone: {
          area_code: phoneNumber.substring(0, 2),
          number: phoneNumber.substring(2),
        },
      },
      back_urls: {
        success: `${frontendUrl}/#/checkout/success`,
        failure: `${frontendUrl}/#/checkout/failure`,
        pending: `${frontendUrl}/#/checkout/pending`,
      },
      notification_url: `${backendUrl}/api/payments/webhook`,
      statement_descriptor: 'AGRO+CONSTRUCAO',
      external_reference: orderNumber || `PED${Date.now()}`,
    };

    if (shipping && shipping.zipCode) {
      preferenceData.shipments = {
        receiver_address: {
          zip_code: shipping.zipCode.replace(/\D/g, ''),
          street_name: shipping.address || '',
          street_number: shipping.number || '0',
          city_name: shipping.city || '',
          state_name: shipping.state || '',
        },
      };
    }

    // Validar que back_urls está correto antes de enviar
    if (!preferenceData.back_urls || !preferenceData.back_urls.success) {
      console.error('❌ back_urls.success não está definido!');
      console.error('back_urls:', preferenceData.back_urls);
      return res.status(400).json({
        error: 'Configuração de URLs de retorno inválida',
        details: 'back_urls.success deve estar definido'
      });
    }

    console.log('Criando preferência com dados:', JSON.stringify(preferenceData, null, 2));
    console.log('back_urls.success:', preferenceData.back_urls.success);

    // Criar preferência conforme documentação do Mercado Pago
    const response = await preference.create({ body: preferenceData });

    if (!response || !response.id) {
      throw new Error('Resposta inválida do Mercado Pago');
    }

    console.log('✅ Preferência criada com sucesso:', response.id);
    console.log('Init Point:', response.init_point || response.sandbox_init_point);

    // Retornar conforme documentação - usar init_point ou sandbox_init_point
    res.json({
      preferenceId: response.id,
      initPoint: response.init_point || response.sandbox_init_point,
      sandboxInitPoint: response.sandbox_init_point,
    });
  } catch (error) {
    console.error('❌ Erro ao criar preferência:', error);
    console.error('Mensagem:', error.message);
    console.error('Erro:', error.error);
    console.error('Status:', error.status || error.statusCode);
    
    // Se for erro do Mercado Pago, retornar detalhes
    if (error.error || error.status) {
      const errorDetails = {
        error: error.error || 'Erro ao criar preferência',
        message: error.message,
        status: error.status || 500
      };
      
      console.error('Detalhes do erro do Mercado Pago:', errorDetails);
      
      return res.status(error.status || 500).json({
        error: 'Erro ao criar preferência de pagamento',
        details: errorDetails,
        message: error.message
      });
    }
    
    // Retornar mais detalhes do erro em desenvolvimento
    const errorMessage = process.env.NODE_ENV === 'development' 
      ? error.message || 'Erro ao criar preferência de pagamento'
      : 'Erro ao criar preferência de pagamento';
    
    res.status(500).json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? {
        message: error.message,
        error: error.error,
        status: error.status
      } : undefined
    });
  }
});

// Processar pagamento com cartão de crédito
router.post('/process-payment', async (req, res) => {
  try {
    const { paymentData, orderData } = req.body;

    const paymentRequest = {
      transaction_amount: paymentData.amount,
      token: paymentData.token,
      description: `Pedido #${orderData.orderNumber}`,
      installments: paymentData.installments || 1,
      payment_method_id: paymentData.paymentMethodId,
      issuer_id: paymentData.issuerId,
      payer: {
        email: orderData.customerEmail,
        identification: {
          type: paymentData.identificationType || 'CPF',
          number: paymentData.identificationNumber,
        },
      },
    };

    const response = await payment.create({ body: paymentRequest });

    if (response.status === 'approved' || response.status === 'pending') {
      // Salvar pedido
      const fullOrderData = {
        orderNumber: orderData.orderNumber,
        customerName: orderData.customerName,
        customerEmail: orderData.customerEmail,
        customerPhone: orderData.customerPhone,
        totalAmount: paymentData.amount,
        items: orderData.items,
        shippingAddress: orderData.shippingAddress,
        paymentMethod: paymentData.paymentMethodId,
        paymentStatus: response.status === 'approved' ? 'Aprovado' : 'Pendente',
        paymentId: response.id,
        estimatedDelivery: '5 a 10 dias úteis',
        trackingCode: null,
      };

      saveOrder(fullOrderData);

      // Enviar notificações
      await Promise.all([
        sendSellerEmail(fullOrderData),
        sendCustomerEmail(fullOrderData),
        sendSellerWhatsApp(fullOrderData),
      ]);

      res.json({
        success: true,
        status: response.status,
        paymentId: response.id,
        orderNumber: orderData.orderNumber,
      });
    } else {
      res.status(400).json({
        success: false,
        status: response.status,
        message: 'Pagamento não aprovado',
      });
    }
  } catch (error) {
    console.error('Erro ao processar pagamento:', error);
    res.status(500).json({ error: 'Erro ao processar pagamento', details: error.message });
  }
});

// Webhook do Mercado Pago
router.post('/webhook', async (req, res) => {
  try {
    const { type, data } = req.body;

    if (type === 'payment') {
      const paymentId = data.id;
      
      // Buscar informações do pagamento
      const paymentInfo = await payment.get({ id: paymentId });

      // Buscar pedido relacionado pela external_reference ou paymentId
      const ordersPath = path.join(__dirname, '../../data/orders.json');
      if (fs.existsSync(ordersPath)) {
        let orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
        
        // Tentar encontrar pelo paymentId primeiro
        let order = orders.find(o => o.paymentId === paymentId);
        
        // Se não encontrar, tentar pela external_reference (orderNumber)
        if (!order && paymentInfo.external_reference) {
          order = orders.find(o => o.orderNumber === paymentInfo.external_reference);
        }

        if (order) {
          const previousStatus = order.paymentStatus;
          
          // Atualizar status do pedido
          if (paymentInfo.status === 'approved') {
            order.paymentStatus = 'Aprovado';
          } else if (paymentInfo.status === 'pending') {
            order.paymentStatus = 'Pendente';
          } else if (paymentInfo.status === 'rejected' || paymentInfo.status === 'cancelled') {
            order.paymentStatus = 'Rejeitado';
          } else if (paymentInfo.status === 'refunded') {
            order.paymentStatus = 'Reembolsado';
          }

          // Atualizar paymentId se não existir
          if (!order.paymentId) {
            order.paymentId = paymentId;
          }

          fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));

          // Se o status mudou para aprovado, enviar notificações
          if (paymentInfo.status === 'approved' && previousStatus !== 'Aprovado') {
            await Promise.all([
              sendSellerEmail(order),
              sendCustomerEmail(order),
              sendSellerWhatsApp(order),
            ]);
          }
        } else if (paymentInfo.status === 'approved' && paymentInfo.external_reference) {
          // Se não encontrou o pedido, criar novo a partir do webhook (Checkout Pro)
          const newOrder = {
            orderNumber: paymentInfo.external_reference,
            customerName: (paymentInfo.payer?.first_name || '') + ' ' + (paymentInfo.payer?.last_name || ''),
            customerEmail: paymentInfo.payer?.email || '',
            customerPhone: paymentInfo.payer?.phone?.number || '',
            totalAmount: paymentInfo.transaction_amount,
            items: paymentInfo.additional_info?.items || [],
            shippingAddress: paymentInfo.additional_info?.shipments?.[0]?.receiver_address 
              ? `${paymentInfo.additional_info.shipments[0].receiver_address.street_name}, ${paymentInfo.additional_info.shipments[0].receiver_address.street_number}, ${paymentInfo.additional_info.shipments[0].receiver_address.city_name} - ${paymentInfo.additional_info.shipments[0].receiver_address.state_name}`
              : 'Não informado',
            paymentMethod: paymentInfo.payment_method_id,
            paymentStatus: 'Aprovado',
            paymentId: paymentId,
            estimatedDelivery: '5 a 10 dias úteis',
            trackingCode: null,
            createdAt: new Date().toISOString(),
          };

          orders.push(newOrder);
          fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));

          // Enviar notificações
          await Promise.all([
            sendSellerEmail(newOrder),
            sendCustomerEmail(newOrder),
            sendSellerWhatsApp(newOrder),
          ]);
        }
      }
    }

    res.status(200).send('OK');
  } catch (error) {
    console.error('Erro no webhook:', error);
    res.status(500).send('Error');
  }
});

// Obter status do pagamento
router.get('/payment-status/:paymentId', async (req, res) => {
  try {
    const { paymentId } = req.params;
    const paymentInfo = await payment.get({ id: paymentId });
    
    res.json({
      status: paymentInfo.status,
      status_detail: paymentInfo.status_detail,
    });
  } catch (error) {
    console.error('Erro ao buscar status do pagamento:', error);
    res.status(500).json({ error: 'Erro ao buscar status do pagamento' });
  }
});

export default router;

