# Solução para Erro: redirect_uri_mismatch

## 🔴 Problema

Erro: `redirect_uri_mismatch` - A URL de redirecionamento não corresponde à configurada no Bling.

## ✅ Soluções

### Solução 1: Configurar URL no Bling (OAuth)

1. **Acesse o painel do aplicativo OAuth no Bling:**
   - Faça login no Bling
   - Vá em **Preferências** → **Aplicativos** ou **Integrações**
   - Encontre seu aplicativo OAuth (Client ID: `55cfe6a7e05fa93279c9889f5e49bfe83c08ccec`)

2. **Configure a URL de redirecionamento:**
   - Adicione exatamente esta URL: `http://localhost:3000/auth/bling/callback`
   - **IMPORTANTE:** A URL deve ser EXATAMENTE igual (com ou sem barra final pode fazer diferença)

3. **Salve as configurações**

4. **Reinicie o servidor:**
   ```bash
   npm start
   ```

### Solução 2: Usar API Key (RECOMENDADO - Mais Simples)

Esta é a solução mais simples e **não requer OAuth**:

1. **Gerar API Key no Bling:**
   - Acesse: Bling → **Preferências** → **Sistema** → **Usuários e usuário API**
   - Clique em: **Incluir um usuário** → **Usuário API**
   - Preencha nome e e-mail
   - Clique em **Gerar** para criar a API Key
   - **Copie a API Key gerada**

2. **Editar arquivo `.env`:**
   - Abra o arquivo `.env` na raiz do projeto
   - **Comente** as linhas do OAuth (adicione `#` no início):
     ```env
     # REACT_APP_BLING_CLIENT_ID=55cfe6a7e05fa93279c9889f5e49bfe83c08ccec
     # REACT_APP_BLING_CLIENT_SECRET=64a1f26c08657fe166be2acd37795a56d35d6be63c39c9991369082b574e
     # REACT_APP_BLING_REDIRECT_URI=http://localhost:3000/auth/bling/callback
     ```
   - **Descomente** e adicione a API Key:
     ```env
     REACT_APP_BLING_API_KEY=sua_api_key_aqui
     ```

3. **Reiniciar o servidor:**
   ```bash
   npm start
   ```

4. **Pronto!** Os produtos aparecerão automaticamente, sem necessidade de autorização.

## 📋 Comparação

| Método | Complexidade | Requer Autorização | Recomendado |
|--------|--------------|-------------------|-------------|
| **API Key** | ⭐ Simples | ❌ Não | ✅ Sim |
| **OAuth** | ⭐⭐ Média | ✅ Sim (1 vez) | ⚠️ Se já configurado |

## 🎯 Recomendação

**Use API Key** - É mais simples, não requer configuração de redirect URI, e os produtos aparecem automaticamente sem interação do usuário.

