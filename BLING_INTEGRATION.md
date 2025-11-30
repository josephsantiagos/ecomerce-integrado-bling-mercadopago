# Integração com Bling API

Este projeto está configurado para buscar produtos diretamente do ERP Bling através da API oficial, **sem necessidade de autenticação do usuário**.

## 🚀 Configuração Rápida (Recomendado)

### Opção 1: Usar API Key (Mais Simples - SEM OAuth)

Esta é a forma mais simples e não requer interação do usuário:

1. **Gerar API Key no Bling:**
   - Acesse sua conta no Bling
   - Vá em **Preferências** → **Sistema** → **Usuários e usuário API**
   - Clique em **Incluir um usuário** → **Usuário API**
   - Preencha nome e e-mail
   - Clique em **Gerar** para criar a API Key
   - Nas permissões, selecione todas as opções necessárias para acessar produtos
   - **Copie a API Key gerada**

2. **Criar arquivo `.env` na raiz do projeto:**
   ```env
   REACT_APP_BLING_API_KEY=sua_api_key_aqui
   ```

3. **Reiniciar o servidor:**
   ```bash
   npm start
   ```

4. **Pronto!** Os produtos aparecerão automaticamente na tela.

### Opção 2: Usar OAuth (Client ID + Secret)

Se você preferir usar OAuth (requer autorização uma vez):

1. **Criar arquivo `.env` na raiz do projeto:**
   ```env
   REACT_APP_BLING_CLIENT_ID=55cfe6a7e05fa93279c9889f5e49bfe83c08ccec
   REACT_APP_BLING_CLIENT_SECRET=64a1f26c08657fe166be2acd37795a56d35d6be63c39c9991369082b574e
   REACT_APP_BLING_REDIRECT_URI=http://localhost:3000/auth/bling/callback
   REACT_APP_BLING_API_BASE_URL=https://api.bling.com.br/Api/v3
   ```

2. **Configurar Redirect URI no Bling:**
   - No painel do aplicativo OAuth no Bling
   - Configure: `http://localhost:3000/auth/bling/callback`

3. **Reiniciar o servidor:**
   ```bash
   npm start
   ```

4. **Na primeira vez:** Será necessário autorizar o acesso (apenas uma vez)

## 📋 Como Funciona

### Com API Key (Opção 1 - Recomendado)
- ✅ **Sem interação do usuário** - produtos aparecem direto
- ✅ **Mais simples** - apenas uma variável de ambiente
- ✅ **Funciona imediatamente** - sem configuração adicional
- ✅ **Usa API v2** do Bling

### Com OAuth (Opção 2)
- ⚠️ Requer autorização na primeira vez
- ⚠️ Token expira após 1 hora
- ✅ Usa API v3 do Bling (mais recursos)

## 🔧 Estrutura de Arquivos

```
src/
├── services/
│   └── bling.js          # Serviço de integração (suporta API Key e OAuth)
├── components/
│   └── BlingAuth.js      # Componente de autenticação OAuth (só aparece se necessário)
└── pages/
    └── Products.js       # Página de produtos (carrega automaticamente)
```

## 🐛 Solução de Problemas

### Erro: "Credenciais do Bling não configuradas"

**Solução:**
1. Verifique se o arquivo `.env` existe na raiz do projeto
2. Verifique se as variáveis começam com `REACT_APP_`
3. **Reinicie o servidor** após criar/modificar o `.env`

### Erro: "client_id não encontrado"

**Causas possíveis:**
1. Arquivo `.env` não foi criado
2. Variáveis não começam com `REACT_APP_`
3. Servidor não foi reiniciado após criar o `.env`

**Solução:**
1. Crie o arquivo `.env` na raiz do projeto
2. Adicione as variáveis com o prefixo `REACT_APP_`
3. Pare o servidor (Ctrl+C) e inicie novamente (`npm start`)

### Produtos não aparecem

**Verifique:**
1. Se a API Key está correta (se usando Opção 1)
2. Se há produtos cadastrados no Bling
3. Se os produtos têm preço configurado
4. Console do navegador (F12) para ver erros

### Como verificar se o .env está sendo lido

Adicione temporariamente no código:
```javascript
console.log('API Key:', process.env.REACT_APP_BLING_API_KEY ? 'Configurada' : 'Não configurada');
```

## 🔐 Segurança

- ⚠️ O arquivo `.env` está no `.gitignore` e **não será versionado**
- ⚠️ **NUNCA** commite credenciais no Git
- ⚠️ Para produção, use variáveis de ambiente do servidor/hosting

## 📚 Documentação da API

- [Documentação Oficial Bling](https://developers.bling.com.br/)
- [API v2 - Produtos](https://ajuda.bling.com.br/hc/pt-br/articles/360035558634-Usu%C3%A1rio-e-Usu%C3%A1rio-API)
- [API v3 - OAuth](https://developers.bling.com.br/referencia)

## ✅ Checklist

- [ ] Arquivo `.env` criado na raiz do projeto
- [ ] API Key ou Client ID/Secret configurados
- [ ] Servidor reiniciado após criar `.env`
- [ ] Produtos aparecem na tela automaticamente
