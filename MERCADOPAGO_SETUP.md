# Configuração do Mercado Pago e Sistema de Notificações

Este documento explica como configurar a integração completa com Mercado Pago, envio de emails e notificações WhatsApp.

## 📋 Pré-requisitos

1. Conta no Mercado Pago (https://www.mercadopago.com.br)
2. Conta de email (Gmail recomendado) ou servidor SMTP
3. (Opcional) Conta no Twilio para WhatsApp

## 🔧 Configuração

### 1. Mercado Pago

1. Acesse https://www.mercadopago.com.br/developers
2. Crie uma aplicação
3. Obtenha seu **Access Token**
4. Para testes, use as credenciais de **Sandbox**

### 2. Email (Nodemailer)

#### Para Gmail:
1. Ative a verificação em duas etapas
2. Gere uma "Senha de app":
   - Acesse: https://myaccount.google.com/apppasswords
   - Selecione "App" e "Outro (nome personalizado)"
   - Digite "Agro Construção" e gere
   - Use essa senha no `.env.server`

#### Para outros provedores SMTP:
- Configure as variáveis `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`

### 3. WhatsApp (Opcional - Twilio)

1. Crie uma conta no Twilio: https://www.twilio.com
2. Obtenha seu Account SID e Auth Token
3. Configure um número WhatsApp Business (sandbox ou produção)
4. Adicione as credenciais no `.env.server`

## 📝 Variáveis de Ambiente

Crie um arquivo `.env.server` na pasta `server/` com o seguinte conteúdo:

```env
# Mercado Pago
MERCADOPAGO_ACCESS_TOKEN=seu_access_token_aqui

# Email (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu_email@gmail.com
SMTP_PASS=sua_senha_de_app_aqui

# Vendedor
SELLER_EMAIL=vendedor@agroconstrucao.com.br
SELLER_PHONE=+5511999999999

# Twilio (WhatsApp) - Opcional
TWILIO_ACCOUNT_SID=seu_account_sid
TWILIO_AUTH_TOKEN=seu_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# URLs
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:4000

# Porta do servidor
PORT=4000
```

## 🚀 Fluxo de Pagamento

### Cartão de Crédito
1. Cliente preenche dados do cartão
2. Frontend envia dados para backend
3. Backend processa pagamento via Mercado Pago
4. Se aprovado:
   - Salva pedido
   - Envia email para vendedor
   - Envia email para cliente
   - Envia WhatsApp para vendedor (se configurado)

### PIX
1. Cliente seleciona PIX
2. Backend cria preferência de pagamento
3. Cliente é redirecionado para checkout do Mercado Pago
4. Após pagamento, webhook confirma:
   - Atualiza status do pedido
   - Envia notificações

## 📧 Templates de Email

Os templates estão em `server/src/templates/`:
- `seller-order-notification.html` - Email para vendedor
- `customer-order-confirmation.html` - Email para cliente

## 🔔 Webhook

O webhook do Mercado Pago está configurado em:
```
POST /api/payments/webhook
```

Configure no painel do Mercado Pago:
- URL: `https://seu-dominio.com/api/payments/webhook`
- Eventos: `payment`

## 🧪 Testes

### Cartões de Teste (Sandbox)
- Aprovado: 5031 4332 1540 6351
- CVV: 123
- Validade: 11/25
- Nome: APRO

### PIX de Teste
- Use a conta sandbox do Mercado Pago
- O pagamento será aprovado automaticamente

## ⚠️ Importante

1. **Nunca** exponha suas credenciais no código
2. Use variáveis de ambiente sempre
3. Em produção, use HTTPS
4. Configure o webhook corretamente
5. Teste todos os fluxos antes de ir para produção

## 📚 Documentação

- Mercado Pago: https://www.mercadopago.com.br/developers/pt/docs
- Nodemailer: https://nodemailer.com/about/
- Twilio WhatsApp: https://www.twilio.com/docs/whatsapp

