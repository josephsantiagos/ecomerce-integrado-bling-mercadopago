import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { navigate } from '../utils/navigation';
import { ShoppingCartIcon, StarIcon, StarOutlineIcon } from '../components/Icons';
import BlingAuth from '../components/BlingAuth';
import Carousel from '../components/Carousel';
import { getProducts, getCategories, getProductsByCategory, isAuthenticated, hasCredentials, isBackendEnabled } from '../services/bling';
import { getBanners } from '../services/banners';

const Products = () => {
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null); // null = todas, ou ID da categoria
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [error, setError] = useState(null);
  const [authenticated, setAuthenticated] = useState(false);

  const backendEnabled = isBackendEnabled;

  // Carrega categorias do Bling
  const loadCategories = async () => {
    if (!backendEnabled) {
      setLoadingCategories(false);
      return;
    }

    setLoadingCategories(true);
    try {
      const blingCategories = await getCategories();
      setCategories(blingCategories);
    } catch (err) {
      console.error('Erro ao carregar categorias:', err);
      // Não bloqueia a aplicação se falhar ao carregar categorias
    } finally {
      setLoadingCategories(false);
    }
  };

  // Carrega banners do carrossel
  const loadBanners = async () => {
    try {
      const carouselBanners = await getBanners();
      // Filtra apenas banners ativos e ordena
      const activeBanners = carouselBanners
        .filter(b => b.active !== false)
        .sort((a, b) => (a.order || 0) - (b.order || 0));
      setBanners(activeBanners);
    } catch (err) {
      console.error('Erro ao carregar banners:', err);
    }
  };

  // Carrega produtos automaticamente ao montar o componente
  useEffect(() => {
    const loadProductsOnMount = async () => {
      // Se tiver backend habilitado, sempre tenta carregar (o erro 401 será tratado)
      if (backendEnabled) {
        await Promise.all([loadProducts(), loadCategories(), loadBanners()]);
        return;
      }

      // Verifica se tem credenciais configuradas (modo sem backend)
      if (!hasCredentials()) {
        setError('Credenciais do Bling não configuradas. Configure REACT_APP_BLING_API_KEY no arquivo .env');
        setLoading(false);
        return;
      }

      // Se tiver API Key, está sempre autenticado e carrega direto
      const isAuth = isAuthenticated();
      setAuthenticated(isAuth);

      if (isAuth) {
        await loadProducts();
      } else {
        // Se não estiver autenticado e não tiver API Key, mostra componente de auth
        setLoading(false);
      }
    };

    loadProductsOnMount();
  }, []);

  // Carrega produtos quando a categoria mudar (apenas se já estiver autenticado)
  useEffect(() => {
    if (!authenticated || !backendEnabled) return;
    
    if (selectedCategory !== null) {
      loadProductsByCategory(selectedCategory);
    } else {
      loadProducts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  const loadProducts = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const blingProducts = await getProducts(1, 100);
      setProducts(blingProducts);
      setAuthenticated(true);
    } catch (err) {
      console.error('Erro ao carregar produtos:', err);
      
      // Detecta erro 401 (token ausente/expirado)
      if (err.message.includes('401') || err.message.includes('TOKEN_INVALIDO') || err.message.includes('Token do Bling ausente')) {
        setError('AUTORIZACAO_NECESSARIA');
        setAuthenticated(false);
      } else {
        setError(err.message || 'Erro ao carregar produtos do Bling');
        if (err.message.includes('autenticar') || err.message.includes('Token')) {
          setAuthenticated(false);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const loadProductsByCategory = async (categoriaId) => {
    setLoading(true);
    setError(null);
    
    try {
      const blingProducts = await getProductsByCategory(categoriaId, 1, 100);
      setProducts(blingProducts);
      setAuthenticated(true);
    } catch (err) {
      console.error('Erro ao carregar produtos por categoria:', err);
      
      // Detecta erro 401 (token ausente/expirado)
      if (err.message.includes('401') || err.message.includes('TOKEN_INVALIDO') || err.message.includes('Token do Bling ausente')) {
        setError('AUTORIZACAO_NECESSARIA');
        setAuthenticated(false);
      } else {
        setError(err.message || 'Erro ao carregar produtos do Bling');
        if (err.message.includes('autenticar') || err.message.includes('Token')) {
          setAuthenticated(false);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSuccess = () => {
    setAuthenticated(true);
    loadProducts();
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarIcon key={i} className="h-4 w-4 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<StarIcon key="half" className="h-4 w-4 text-yellow-400" />);
    }

    for (let i = stars.length; i < 5; i++) {
      stars.push(<StarOutlineIcon key={i} className="h-4 w-4 text-gray-300" />);
    }

    return stars;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Carrossel de Banners - Ocupa 100% da largura, fora do container */}
      <div className="w-full overflow-hidden">
        <Carousel banners={banners} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Menu Lateral - Filtros */}
          {authenticated && !loading && (
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Filtros</h2>
                
                {/* Filtro por Categoria */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Categorias</h3>
                  {loadingCategories ? (
                    <div className="text-center py-4">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600 mx-auto"></div>
                      <p className="text-xs text-gray-500 mt-2">Carregando...</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedCategory(null)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedCategory === null
                            ? 'bg-green-100 text-green-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        Todas as categorias
                      </button>
                      {categories.length > 0 ? (
                        categories.map((category) => (
                          <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                              selectedCategory === category.id
                                ? 'bg-green-100 text-green-700 font-medium'
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                          >
                            {category.nome}
                          </button>
                        ))
                      ) : (
                        <p className="text-xs text-gray-500 px-3 py-2">
                          Nenhuma categoria encontrada
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Contador de produtos */}
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">{filteredProducts.length}</span> produto(s) encontrado(s)
                  </p>
                </div>
              </div>
            </aside>
          )}
          
          {/* Conteúdo Principal */}
          <div className="flex-1">

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Nossos Produtos</h1>
          
              {/* Bling Authentication - só mostra quando não há backend */}
              {!backendEnabled && !authenticated && hasCredentials() && (
                <BlingAuth onAuthSuccess={handleAuthSuccess} />
              )}

              {/* Erro de configuração */}
              {!backendEnabled && !hasCredentials() && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-red-900 mb-2">
                ⚠️ Configuração Necessária
              </h3>
              <p className="text-red-800 mb-4">
                Para exibir os produtos do Bling, você precisa configurar as credenciais.
              </p>
              <div className="bg-white rounded p-4 mb-4">
                <p className="text-sm text-gray-700 mb-2 font-semibold">Opção 1: API Key (Recomendado - mais simples)</p>
                <p className="text-xs text-gray-600 mb-4">
                  Crie um arquivo <code className="bg-gray-100 px-2 py-1 rounded">.env</code> na raiz do projeto com:
                </p>
                <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
{`REACT_APP_BLING_API_KEY=sua_api_key_aqui`}
                </pre>
                <p className="text-xs text-gray-600 mt-4 mb-2">
                  Para gerar a API Key: Bling → Preferências → Sistema → Usuários e usuário API → Criar usuário API
                </p>
              </div>
              <div className="bg-white rounded p-4">
                <p className="text-sm text-gray-700 mb-2 font-semibold">Opção 2: OAuth (Client ID + Secret)</p>
                <p className="text-xs text-gray-600 mb-4">
                  Crie um arquivo <code className="bg-gray-100 px-2 py-1 rounded">.env</code> na raiz do projeto com:
                </p>
                <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
{`REACT_APP_BLING_CLIENT_ID=seu_client_id
REACT_APP_BLING_CLIENT_SECRET=seu_client_secret
REACT_APP_BLING_REDIRECT_URI=http://localhost:3000/auth/bling/callback`}
                </pre>
              </div>
                <p className="text-xs text-gray-600 mt-4">
                  ⚠️ Após criar o arquivo .env, reinicie o servidor (Ctrl+C e depois npm start)
                </p>
              </div>
              )}

              {/* Error Message - Autorização Necessária */}
              {error === 'AUTORIZACAO_NECESSARIA' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                🔐 Autorização Necessária
              </h3>
              <p className="text-yellow-800 mb-4">
                Para exibir os produtos do Bling, é necessário autorizar o aplicativo uma vez.
              </p>
              <div className="bg-white rounded p-4 mb-4">
                <p className="text-sm text-gray-700 mb-3">
                  <strong>Passo a passo:</strong>
                </p>
                <ol className="list-decimal list-inside text-sm text-gray-600 space-y-2">
                  <li>Clique no botão abaixo para autorizar o aplicativo no Bling</li>
                  <li>Faça login na sua conta Bling (se necessário)</li>
                  <li>Autorize o acesso aos seus dados</li>
                  <li>Você será redirecionado de volta e os produtos aparecerão automaticamente</li>
                </ol>
              </div>
              <a
                href="http://localhost:4000/auth/bling/login"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Autorizar Acesso ao Bling
              </a>
              <button
                onClick={loadProducts}
                className="ml-3 text-green-600 hover:text-green-800 underline text-sm"
              >
                  Já autorizei, atualizar produtos
                </button>
              </div>
              )}

              {/* Error Message - Outros erros */}
              {error && error !== 'AUTORIZACAO_NECESSARIA' && authenticated && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <p className="text-red-800">{error}</p>
              <button
                onClick={loadProducts}
                className="mt-2 text-red-600 hover:text-red-800 underline text-sm"
              >
                  Tentar novamente
                </button>
              </div>
              )}

              {/* Loading State */}
              {loading && (
            <div className="flex items-center justify-center py-8">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Carregando produtos do Bling...</p>
                </div>
              </div>
              )}
          
              {/* Search Bar */}
              {authenticated && !loading && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Buscar produtos..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              )}
            </div>

            {/* Products Grid */}
            {authenticated && !loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <div className="relative h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
                {product.image && product.image.startsWith('http') ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-2"
                    onError={(e) => {
                      // Se a imagem falhar, esconde a tag img e mostra placeholder
                      e.target.style.display = 'none';
                      const placeholder = e.target.nextElementSibling;
                      if (placeholder) placeholder.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div 
                  className={`absolute inset-0 flex items-center justify-center bg-gray-300 text-gray-500 text-sm ${product.image && product.image.startsWith('http') ? 'hidden' : ''}`}
                >
                  Sem imagem
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </p>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {renderStars(product.rating)}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-2xl font-bold text-green-600">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Impede que o clique no botão navegue para a página de detalhes
                    addToCart(product);
                  }}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCartIcon className="h-5 w-5" />
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>
              ))}
              </div>
            )}

            {authenticated && !loading && filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  {searchTerm || selectedCategory !== null
                    ? 'Nenhum produto encontrado para sua busca.' 
                    : 'Nenhum produto cadastrado no Bling.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;

