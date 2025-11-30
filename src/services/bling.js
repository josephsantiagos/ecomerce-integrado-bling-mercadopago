/**
 * Serviço de integração com a API do Bling
 * Documentação: https://developers.bling.com.br/
 */

const BLING_API_BASE_URL = process.env.REACT_APP_BLING_API_BASE_URL || 'https://api.bling.com.br/Api/v3';
const BLING_API_V2_BASE_URL = 'https://bling.com.br/Api/v2';
const BACKEND_BASE_URL =
  process.env.REACT_APP_BACKEND_URL ||
  (process.env.NODE_ENV === 'development' ? 'http://localhost:4000' : '');
const BACKEND_ENABLED = Boolean(BACKEND_BASE_URL);
const CLIENT_ID = process.env.REACT_APP_BLING_CLIENT_ID;
const CLIENT_SECRET = process.env.REACT_APP_BLING_CLIENT_SECRET;
const API_KEY = process.env.REACT_APP_BLING_API_KEY;
const REDIRECT_URI = process.env.REACT_APP_BLING_REDIRECT_URI || 'http://localhost:3000/auth/bling/callback';

// Validação das credenciais
if (!BACKEND_ENABLED && !API_KEY && (!CLIENT_ID || !CLIENT_SECRET)) {
  console.warn('⚠️ Credenciais do Bling não configuradas. Configure REACT_APP_BLING_API_KEY ou REACT_APP_BLING_CLIENT_ID e REACT_APP_BLING_CLIENT_SECRET no arquivo .env');
}
export const isBackendEnabled = BACKEND_ENABLED;

/**
 * Obtém o access token do localStorage
 */
export const getAccessToken = () => {
  return localStorage.getItem('bling_access_token');
};

/**
 * Salva o access token no localStorage
 */
export const saveAccessToken = (token) => {
  localStorage.setItem('bling_access_token', token);
  // Salva também a data de expiração (tokens geralmente expiram em 1 hora)
  const expiresAt = Date.now() + (60 * 60 * 1000); // 1 hora
  localStorage.setItem('bling_token_expires_at', expiresAt.toString());
};

/**
 * Verifica se o token está expirado
 */
export const isTokenExpired = () => {
  const expiresAt = localStorage.getItem('bling_token_expires_at');
  if (!expiresAt) return true;
  return Date.now() > parseInt(expiresAt);
};

/**
 * Remove o access token do localStorage
 */
export const clearAccessToken = () => {
  localStorage.removeItem('bling_access_token');
  localStorage.removeItem('bling_token_expires_at');
};

/**
 * Gera a URL de autorização OAuth
 */
export const getAuthorizationUrl = () => {
  if (!CLIENT_ID) {
    throw new Error('Client ID não configurado. Configure REACT_APP_BLING_CLIENT_ID no arquivo .env');
  }

  const state = Math.random().toString(36).substring(2, 15);
  localStorage.setItem('bling_oauth_state', state);
  
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    state: state,
  });

  return `https://www.bling.com.br/Api/v3/oauth/authorize?${params.toString()}`;
};

/**
 * Troca o código de autorização por um access token
 */
export const exchangeCodeForToken = async (code) => {
  if (!CLIENT_ID || !CLIENT_SECRET) {
    throw new Error('Credenciais OAuth não configuradas. Configure REACT_APP_BLING_CLIENT_ID e REACT_APP_BLING_CLIENT_SECRET no arquivo .env');
  }

  try {
    const response = await fetch('https://www.bling.com.br/Api/v3/oauth/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: code,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        redirect_uri: REDIRECT_URI,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Erro ao obter token: ${error}`);
    }

    const data = await response.json();
    
    if (data.access_token) {
      saveAccessToken(data.access_token);
      return data.access_token;
    }

    throw new Error('Token não recebido na resposta');
  } catch (error) {
    console.error('Erro ao trocar código por token:', error);
    throw error;
  }
};

/**
 * Faz uma requisição autenticada para a API do Bling
 */
const makeAuthenticatedRequest = async (endpoint, options = {}) => {
  let token = getAccessToken();

  // Se o token estiver expirado ou não existir, precisa reautenticar
  if (!token || isTokenExpired()) {
    throw new Error('Token expirado ou não encontrado. É necessário reautenticar.');
  }

  const url = `${BLING_API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  };

  const response = await fetch(url, {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  });

  if (response.status === 401) {
    // Token inválido ou expirado
    clearAccessToken();
    throw new Error('Token inválido. É necessário reautenticar.');
  }

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Erro na requisição: ${response.status} - ${error}`);
  }

  return response.json();
};

/**
 * Busca produtos via backend (Node/Express) usando OAuth v3 corretamente
 * Endpoint: GET /api/bling/produtos
 */
const getProductsFromBackend = async () => {
  const url = `${BACKEND_BASE_URL}/api/bling/produtos`;
  const response = await fetch(url);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Erro ao buscar produtos no backend: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data.produtos || [];
};

/**
 * Busca produtos usando API Key (método mais simples, sem OAuth, direto no front)
 */
const getProductsWithApiKey = async () => {
  if (!API_KEY) {
    throw new Error('API Key do Bling não configurada. Configure REACT_APP_BLING_API_KEY no arquivo .env');
  }

  try {
    const url = `${BLING_API_V2_BASE_URL}/produtos/json?apikey=${API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Erro ao buscar produtos: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    
    // A API v2 retorna os produtos em retorno.produtos
    if (data.retorno && data.retorno.produtos && Array.isArray(data.retorno.produtos)) {
      return data.retorno.produtos.map(item => {
        const product = item.produto;
        
        // Função auxiliar para extrair a URL da imagem (API v2)
        const getImageUrl = () => {
          if (product.imagem) return product.imagem;
          if (product.imagens && Array.isArray(product.imagens) && product.imagens.length > 0) {
            const primeiraImagem = product.imagens[0];
            if (typeof primeiraImagem === 'string') return primeiraImagem;
            if (primeiraImagem.link) return primeiraImagem.link;
            if (primeiraImagem.url) return primeiraImagem.url;
            if (primeiraImagem.src) return primeiraImagem.src;
          }
          // Tenta outros campos possíveis da API v2
          if (product.imagemPrincipal) {
            if (typeof product.imagemPrincipal === 'string') return product.imagemPrincipal;
            if (product.imagemPrincipal.link) return product.imagemPrincipal.link;
            if (product.imagemPrincipal.url) return product.imagemPrincipal.url;
          }
          return 'https://via.placeholder.com/500x500/cccccc/666666?text=Sem+Imagem';
        };

        return {
          id: product.id || product.idProduto || Math.random().toString(),
          name: product.descricao || product.nome || 'Produto sem nome',
          price: parseFloat(product.preco || product.precoVenda || product.valorUnitario || 0),
          description: product.descricaoCurta || product.descricao || product.nome || '',
          image: getImageUrl(),
          sku: product.codigo || '',
          stock: product.estoqueAtual || product.estoque || 0,
          rating: 4.5,
          reviews: 0,
        };
      });
    }
    
    return [];
  } catch (error) {
    console.error('Erro ao buscar produtos com API Key:', error);
    throw error;
  }
};

/**
 * Busca informações da empresa do Bling via backend
 */
export const getCompanyInfo = async () => {
  const BACKEND_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';
  const BACKEND_ENABLED = !!BACKEND_BASE_URL;

  if (!BACKEND_ENABLED) {
    // Retorna dados padrão se não tiver backend
    return {
      nome: 'Agro + Construção',
      nomeFantasia: 'Agro + Construção',
      cnpj: '',
      telefone: '',
      email: '',
      endereco: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      uf: '',
      cep: '',
    };
  }

  try {
    const url = `${BACKEND_BASE_URL}/api/bling/empresa`;
    const response = await fetch(url);

    if (!response.ok) {
      // Se der erro, retorna dados padrão
      return {
        nome: 'Agro + Construção',
        nomeFantasia: 'Agro + Construção',
        cnpj: '',
        telefone: '',
        email: '',
        endereco: '',
        numero: '',
        complemento: '',
        bairro: '',
        cidade: '',
        uf: '',
        cep: '',
      };
    }

    const data = await response.json();
    return data.empresa || {
      nome: 'Agro + Construção',
      nomeFantasia: 'Agro + Construção',
      cnpj: '',
      telefone: '',
      email: '',
      endereco: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      uf: '',
      cep: '',
    };
  } catch (error) {
    console.error('Erro ao buscar informações da empresa no backend:', error);
    // Retorna dados padrão em caso de erro
    return {
      nome: 'Agro + Construção',
      nomeFantasia: 'Agro + Construção',
      cnpj: '',
      telefone: '',
      email: '',
      endereco: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      uf: '',
      cep: '',
    };
  }
};

/**
 * Busca categorias do Bling via backend
 */
export const getCategories = async () => {
  const BACKEND_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';
  const BACKEND_ENABLED = !!BACKEND_BASE_URL;

  if (!BACKEND_ENABLED) {
    // Se não tiver backend, retorna array vazio
    return [];
  }

  try {
    const url = `${BACKEND_BASE_URL}/api/bling/categorias`;
    const response = await fetch(url);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Erro ao buscar categorias: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return data.categorias || [];
  } catch (error) {
    console.error('Erro ao buscar categorias no backend:', error);
    return [];
  }
};

/**
 * Busca produtos por categoria via backend
 */
export const getProductsByCategory = async (categoriaId, page = 1, limit = 100) => {
  const BACKEND_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';
  const BACKEND_ENABLED = !!BACKEND_BASE_URL;

  if (!BACKEND_ENABLED) {
    throw new Error('Backend não configurado');
  }

  try {
    const url = `${BACKEND_BASE_URL}/api/bling/produtos/categoria/${categoriaId}?pagina=${page}&limite=${limit}`;
    const response = await fetch(url);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Erro ao buscar produtos por categoria: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return data.produtos || [];
  } catch (error) {
    console.error('Erro ao buscar produtos por categoria no backend:', error);
    throw error;
  }
};

/**
 * Busca todos os produtos do Bling (tenta API Key primeiro, depois OAuth)
 */
export const getProducts = async (page = 1, limit = 100) => {
  // Estratégia:
  // 1) Se houver backend configurado, usar sempre o backend (recomendado)
  if (BACKEND_ENABLED) {
    return await getProductsFromBackend();
  }

  // 2) Se não houver backend, usar API Key (se configurada)
  if (API_KEY) {
    return await getProductsWithApiKey();
  }

  // 3) Como último recurso, tentar OAuth direto (não recomendado no front)
  try {
    const endpoint = `/produtos?pagina=${page}&limite=${limit}`;
    const data = await makeAuthenticatedRequest(endpoint);
    
    if (data.data && Array.isArray(data.data)) {
      return data.data.map(product => {
        // Função auxiliar para extrair a URL da imagem
        const getImageUrl = () => {
          // Prioridade 1: imagemURL (campo usado pela API v3 do Bling)
          if (product.imagemURL) return product.imagemURL;
          // Prioridade 2: campo imagem
          if (product.imagem) return product.imagem;
          // Prioridade 3: array de imagens
          if (product.imagens && Array.isArray(product.imagens) && product.imagens.length > 0) {
            const primeiraImagem = product.imagens[0];
            if (primeiraImagem.link) return primeiraImagem.link;
            if (primeiraImagem.url) return primeiraImagem.url;
            if (primeiraImagem.src) return primeiraImagem.src;
            if (typeof primeiraImagem === 'string') return primeiraImagem;
          }
          // Prioridade 4: objeto de imagem único
          if (product.imagemPrincipal) {
            if (typeof product.imagemPrincipal === 'string') return product.imagemPrincipal;
            if (product.imagemPrincipal.link) return product.imagemPrincipal.link;
            if (product.imagemPrincipal.url) return product.imagemPrincipal.url;
          }
          // Fallback: sem imagem
          return null;
        };

        return {
          id: product.id,
          name: product.nome || product.descricao || 'Produto sem nome',
          price: parseFloat(product.preco || product.precoVenda || 0),
          description: product.descricao || product.nome || '',
          image: getImageUrl(),
          sku: product.codigo || '',
          stock: product.estoqueAtual || 0,
          rating: 4.5,
          reviews: 0,
        };
      });
    }
    
    return [];
  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
    throw error;
  }
};

/**
 * Busca um produto específico por ID via backend
 */
export const getProductById = async (productId) => {
  const BACKEND_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';
  const BACKEND_ENABLED = !!BACKEND_BASE_URL;

  if (BACKEND_ENABLED) {
    try {
      const url = `${BACKEND_BASE_URL}/api/bling/produtos/${productId}`;
      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 404) {
          return null;
        }
        const errorText = await response.text();
        throw new Error(`Erro ao buscar produto: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return data.produto || null;
    } catch (error) {
      console.error('Erro ao buscar produto no backend:', error);
      throw error;
    }
  }

  // Fallback: tentar OAuth direto (não recomendado)
  try {
    const endpoint = `/produtos/${productId}`;
    const data = await makeAuthenticatedRequest(endpoint);
    
    if (data.data) {
      const product = data.data;
      
      // Função auxiliar para extrair imagens
      const getImageUrl = () => {
        if (product.imagemURL) return product.imagemURL;
        if (product.imagem) return product.imagem;
        if (product.imagens && Array.isArray(product.imagens) && product.imagens.length > 0) {
          const primeiraImagem = product.imagens[0];
          if (primeiraImagem.link) return primeiraImagem.link;
          if (primeiraImagem.url) return primeiraImagem.url;
          if (typeof primeiraImagem === 'string') return primeiraImagem;
        }
        return null;
      };

      const getAllImages = () => {
        const images = [];
        if (product.imagemURL) images.push(product.imagemURL);
        if (product.imagens && Array.isArray(product.imagens)) {
          product.imagens.forEach(img => {
            if (typeof img === 'string') images.push(img);
            else if (img.link) images.push(img.link);
            else if (img.url) images.push(img.url);
          });
        }
        return [...new Set(images)];
      };

      return {
        id: product.id,
        name: product.nome || product.descricao || 'Produto sem nome',
        price: parseFloat(product.preco || product.precoVenda || 0),
        description: product.descricao || product.descricaoCurta || product.nome || '',
        fullDescription: product.descricao || '',
        image: getImageUrl(),
        images: getAllImages(),
        sku: product.codigo || '',
        stock: product.estoque?.saldoVirtualTotal || product.estoqueAtual || 0,
        rating: 4.5,
        reviews: 0,
      };
    }
    
    return null;
  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    throw error;
  }
};

/**
 * Verifica se o usuário está autenticado
 */
export const isAuthenticated = () => {
  if (BACKEND_ENABLED) {
    return true;
  }
  // Se tiver API Key, está sempre "autenticado"
  if (API_KEY) {
    return true;
  }
  
  // Caso contrário, verifica token OAuth
  const token = getAccessToken();
  return token && !isTokenExpired();
};

/**
 * Verifica se as credenciais estão configuradas
 */
export const hasCredentials = () => {
  return !!(BACKEND_ENABLED || API_KEY || (CLIENT_ID && CLIENT_SECRET));
};

