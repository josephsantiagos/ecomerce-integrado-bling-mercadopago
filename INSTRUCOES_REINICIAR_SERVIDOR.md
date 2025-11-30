# ⚠️ IMPORTANTE: Reinicie o Servidor Backend

## 🔴 Problema Atual

O erro "Configuração do Mercado Pago não encontrada" ocorre porque:

1. ✅ O arquivo `server/.env.server` foi criado
2. ❌ **O servidor backend NÃO foi reiniciado** para carregar as variáveis de ambiente

## ✅ Solução

### Passo 1: Parar o Servidor

No terminal onde o servidor está rodando:
- Pressione `Ctrl + C` para parar o servidor
- Aguarde até ver a mensagem confirmando que parou

### Passo 2: Reiniciar o Servidor

```bash
cd server
npm start
```

Ou se estiver usando nodemon:

```bash
cd server
npm run dev
```

### Passo 3: Verificar os Logs

Ao iniciar, você DEVE ver estas mensagens:

```
✅ Arquivo .env.server carregado com sucesso
MERCADOPAGO_ACCESS_TOKEN carregado? true
✅ MERCADOPAGO_ACCESS_TOKEN encontrado
Token (primeiros 20 chars): APP_USR-2186174371
✅ Mercado Pago SDK configurado com sucesso
Bling backend rodando na porta 4000
```

### Passo 4: Testar Novamente

Após reiniciar, tente fazer um pedido novamente. O erro deve estar resolvido.

## 🔍 Verificação Rápida

Se ainda houver erro, verifique:

1. **Arquivo existe?**
   ```bash
   cd server
   dir .env.server
   ```

2. **Conteúdo correto?**
   ```bash
   cd server
   type .env.server
   ```
   
   Primeira linha deve ser:
   ```
   MERCADOPAGO_ACCESS_TOKEN=APP_USR-2186174371163964-113012-4398d8e8be8bba8f2f5d8eaee1f19063-3025218397
   ```

3. **Servidor reiniciado?**
   - Certifique-se de que parou completamente o servidor anterior
   - Inicie um novo processo

## 📝 Nota Importante

**SEMPRE reinicie o servidor após:**
- Criar ou modificar arquivos `.env`
- Alterar variáveis de ambiente
- Instalar novas dependências

O Node.js carrega as variáveis de ambiente apenas na inicialização!

