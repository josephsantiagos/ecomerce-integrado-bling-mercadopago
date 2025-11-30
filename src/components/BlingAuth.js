import React, { useEffect, useState } from 'react';
import { exchangeCodeForToken, isAuthenticated, getAuthorizationUrl } from '../services/bling';

const BlingAuth = ({ onAuthSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Verifica se há um código na URL (callback do OAuth)
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const state = urlParams.get('state');
    const savedState = localStorage.getItem('bling_oauth_state');

    if (code && state && state === savedState) {
      // Remove o código da URL
      window.history.replaceState({}, document.title, window.location.pathname);
      
      // Troca o código por token
      handleTokenExchange(code);
    } else if (code) {
      setError('Estado de segurança inválido. Tente novamente.');
    }
  }, []);

  const handleTokenExchange = async (code) => {
    setLoading(true);
    setError(null);
    
    try {
      await exchangeCodeForToken(code);
      localStorage.removeItem('bling_oauth_state');
      
      if (onAuthSuccess) {
        onAuthSuccess();
      }
      
      // Recarrega a página para atualizar os produtos
      window.location.reload();
    } catch (err) {
      let errorMessage = err.message || 'Erro ao autenticar com o Bling';
      
      // Tratamento específico para erro de redirect_uri
      if (errorMessage.includes('redirect_uri_mismatch') || errorMessage.includes('redirect')) {
        errorMessage = 'Erro: A URL de redirecionamento não corresponde à configurada no Bling. ' +
          'Verifique se a URL no arquivo .env corresponde à URL configurada no painel do aplicativo OAuth do Bling. ' +
          'Ou use API Key (mais simples, sem OAuth).';
      }
      
      setError(errorMessage);
      setLoading(false);
    }
  };

  const handleAuthorize = () => {
    try {
      const authUrl = getAuthorizationUrl();
      window.location.href = authUrl;
    } catch (err) {
      setError(err.message || 'Erro ao gerar URL de autorização');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Autenticando com o Bling...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated()) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
        <p className="text-green-800">
          ✓ Conectado ao Bling com sucesso!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
      <h3 className="text-lg font-semibold text-yellow-900 mb-2">
        Conectar ao Bling
      </h3>
      <p className="text-yellow-800 mb-4">
        Para exibir os produtos do seu ERP Bling, é necessário autorizar o acesso.
      </p>
      <div className="bg-emerald-50 border border-emerald-200 rounded p-3 mb-4">
        <p className="text-emerald-900 text-sm font-semibold mb-1">💡 Dica: Use API Key (mais simples)</p>
        <p className="text-emerald-800 text-xs">
          Se você tiver problemas com OAuth, use API Key que não requer autorização manual. 
          Edite o arquivo .env e adicione: <code className="bg-emerald-100 px-1 rounded">REACT_APP_BLING_API_KEY=sua_api_key</code>
        </p>
      </div>
      {error && (
        <div className="bg-red-50 border border-red-200 rounded p-3 mb-4">
          <p className="text-red-800 text-sm whitespace-pre-line">{error}</p>
          {error.includes('redirect_uri') && (
            <div className="mt-3 p-3 bg-white rounded border border-red-200">
              <p className="text-xs text-gray-700 font-semibold mb-2">Solução rápida:</p>
              <p className="text-xs text-gray-600 mb-2">
                1. Acesse o painel do aplicativo OAuth no Bling
              </p>
              <p className="text-xs text-gray-600 mb-2">
                2. Configure a URL de redirecionamento exatamente como: <code className="bg-gray-100 px-1 rounded">http://localhost:3000/auth/bling/callback</code>
              </p>
              <p className="text-xs text-gray-600">
                3. Ou melhor ainda: use API Key (mais simples, sem OAuth) - veja instruções abaixo
              </p>
            </div>
          )}
        </div>
      )}
      <button
        onClick={handleAuthorize}
        className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
      >
        Autorizar Acesso ao Bling
      </button>
    </div>
  );
};

export default BlingAuth;

