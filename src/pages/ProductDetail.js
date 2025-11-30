import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { navigate } from '../utils/navigation';
import { ShoppingCartIcon, StarIcon, StarOutlineIcon, ArrowLeftIcon } from '../components/Icons';
import { getProductById } from '../services/bling';

// Função para atualizar meta tags para SEO/Google Ads
const updateMetaTags = (product) => {
  if (!product) return;

  // Título
  document.title = `${product.name} - Agro + Construção | Compre Agora`;

  // Meta description
  let metaDescription = document.querySelector('meta[name="description"]');
  if (!metaDescription) {
    metaDescription = document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    document.head.appendChild(metaDescription);
  }
  metaDescription.setAttribute('content', product.description || `${product.name} - Compre agora na Agro + Construção com os melhores preços e entrega rápida!`);

  // Open Graph (Facebook, LinkedIn, etc)
  const ogTags = {
    'og:title': product.name,
    'og:description': product.description || `${product.name} - Compre agora na Agro + Construção!`,
    'og:image': product.image || '',
    'og:type': 'product',
    'og:url': window.location.href,
  };

  Object.entries(ogTags).forEach(([property, content]) => {
    if (!content) return;
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('property', property);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  });

  // Twitter Card
  const twitterTags = {
    'twitter:card': 'summary_large_image',
    'twitter:title': product.name,
    'twitter:description': product.description || `${product.name} - Compre agora!`,
    'twitter:image': product.image || '',
  };

  Object.entries(twitterTags).forEach(([name, content]) => {
    if (!content) return;
    let tag = document.querySelector(`meta[name="${name}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', name);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  });

  // Schema.org Product (para Google Shopping)
  const schemaScript = document.querySelector('#product-schema');
  if (schemaScript) schemaScript.remove();

  const script = document.createElement('script');
  script.id = 'product-schema';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : []),
    sku: product.sku,
    brand: {
      '@type': 'Brand',
      name: 'Agro + Construção',
    },
    offers: {
      '@type': 'Offer',
      url: window.location.href,
      priceCurrency: 'BRL',
      price: product.price,
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
  });
  document.head.appendChild(script);
};

const ProductDetail = ({ productId }) => {
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cep, setCep] = useState('');
  const [shipping, setShipping] = useState(null);
  const [calculatingShipping, setCalculatingShipping] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const productData = await getProductById(productId);
        if (productData) {
          setProduct(productData);
          setSelectedImage(0);
          // Atualiza meta tags para SEO/Google Ads
          updateMetaTags(productData);
        } else {
          setError('Produto não encontrado');
        }
      } catch (err) {
        console.error('Erro ao carregar produto:', err);
        setError(err.message || 'Erro ao carregar produto');
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      loadProduct();
    }

    // Limpa meta tags quando sair da página
    return () => {
      document.title = 'Agro + Construção - Produtos para Agricultura e Construção';
    };
  }, [productId]);

  const calculateShipping = async () => {
    if (!cep || cep.length !== 8) {
      alert('Por favor, informe um CEP válido (8 dígitos)');
      return;
    }

    setCalculatingShipping(true);
    // Simulação de cálculo de frete (você pode integrar com API real depois)
    setTimeout(() => {
      const shippingOptions = [
        { name: 'PAC', price: 15.90, days: '5 a 10 dias úteis' },
        { name: 'SEDEX', price: 25.90, days: '1 a 3 dias úteis' },
        { name: 'Transportadora', price: 18.50, days: '3 a 7 dias úteis' },
      ];
      setShipping(shippingOptions);
      setCalculatingShipping(false);
    }, 1000);
  };

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      alert(`${quantity} ${quantity === 1 ? 'produto adicionado' : 'produtos adicionados'} ao carrinho!`);
    }
  };

  const handleBuyNow = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      navigate('/checkout');
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarIcon key={i} className="h-5 w-5 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<StarIcon key="half" className="h-5 w-5 text-yellow-400" />);
    }

    for (let i = stars.length; i < 5; i++) {
      stars.push(<StarOutlineIcon key={i} className="h-5 w-5 text-gray-300" />);
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando produto...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg mb-4">{error || 'Produto não encontrado'}</p>
          <button
            onClick={() => navigate('/')}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
          >
            Voltar para produtos
          </button>
        </div>
      </div>
    );
  }

  // Prepara array de imagens
  const images = [];
  if (product) {
    // Adiciona imagens do array images
    if (product.images && Array.isArray(product.images) && product.images.length > 0) {
      product.images.forEach(img => {
        if (img && typeof img === 'string' && (img.startsWith('http') || img.startsWith('https'))) {
          if (!images.includes(img)) {
            images.push(img);
          }
        }
      });
    }
    
    // Adiciona imagem principal se existir
    if (product.image && typeof product.image === 'string' && (product.image.startsWith('http') || product.image.startsWith('https'))) {
      if (!images.includes(product.image)) {
        images.unshift(product.image); // Adiciona no início
      }
    }
  }
  
  // Se não tiver imagens válidas, mostra placeholder
  const hasValidImages = images.length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Botão Voltar */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Voltar para produtos
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-10">
            {/* Galeria de Imagens */}
            <div>
              {/* Imagem Principal */}
              <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
                {hasValidImages && images[selectedImage] ? (
                  <img
                    src={images[selectedImage]}
                    alt={product.name}
                    className="max-w-full max-h-full w-auto h-auto object-contain"
                    onError={(e) => {
                      console.error('Erro ao carregar imagem:', images[selectedImage]);
                      e.target.style.display = 'none';
                      const placeholder = e.target.nextElementSibling;
                      if (placeholder) placeholder.style.display = 'flex';
                    }}
                    onLoad={() => {
                      console.log('Imagem carregada com sucesso:', images[selectedImage]);
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-500">
                    Sem imagem disponível
                  </div>
                )}
              </div>

              {/* Miniaturas (se houver múltiplas imagens) */}
              {hasValidImages && images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 ${
                        selectedImage === index ? 'border-green-600' : 'border-gray-200'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          console.error('Erro ao carregar miniatura:', img);
                          e.target.style.display = 'none';
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Informações do Produto */}
            <div>
              {/* Nome e Avaliação */}
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center">
                  {renderStars(product.rating)}
                </div>
                <span className="text-gray-600">
                  {product.rating} ({product.reviews} avaliações)
                </span>
                {product.sku && (
                  <span className="text-sm text-gray-500">SKU: {product.sku}</span>
                )}
              </div>

              {/* Preço */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-green-600">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  {product.stock > 0 ? (
                    <span className="text-green-600 font-medium">
                      ✓ Em estoque {product.stock !== 999 ? `(${product.stock} unidades)` : ''}
                    </span>
                  ) : (
                    <span className="text-orange-600">⚠ Estoque limitado - Consulte disponibilidade</span>
                  )}
                </p>
              </div>

              {/* Descrição */}
              {product.description && (
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">Descrição</h2>
                  <p className="text-gray-700 whitespace-pre-line">{product.description}</p>
                </div>
              )}

              {/* Quantidade */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantidade</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock || 999, quantity + 1))}
                    className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Cálculo de Frete */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Calcular frete</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="00000-000"
                    value={cep}
                    onChange={(e) => setCep(e.target.value.replace(/\D/g, '').slice(0, 8))}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    maxLength={8}
                  />
                  <button
                    onClick={calculateShipping}
                    disabled={calculatingShipping}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                  >
                    {calculatingShipping ? 'Calculando...' : 'Calcular'}
                  </button>
                </div>

                {/* Opções de Frete */}
                {shipping && (
                  <div className="mt-4 space-y-2">
                    {shipping.map((option, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-white rounded border">
                        <div>
                          <span className="font-medium text-gray-900">{option.name}</span>
                          <span className="text-sm text-gray-600 ml-2">({option.days})</span>
                        </div>
                        <span className="font-semibold text-green-600">
                          R$ {option.price.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Botões de Ação */}
              <div className="space-y-3">
                <button
                  onClick={handleBuyNow}
                  className="w-full bg-green-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  Comprar Agora
                </button>
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-white border-2 border-green-600 text-green-600 py-4 px-6 rounded-lg font-semibold text-lg hover:bg-green-50 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCartIcon className="h-6 w-6" />
                  Adicionar ao Carrinho
                </button>
              </div>

              {/* Informações Adicionais */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="space-y-2 text-sm text-gray-600">
                  <p>✓ Compra 100% segura</p>
                  <p>✓ Entrega em todo o Brasil</p>
                  <p>✓ Troca e devolução garantidas</p>
                </div>
              </div>
            </div>
          </div>

          {/* Avaliações (Seção expandida) */}
          <div className="border-t border-gray-200 p-6 lg:p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Avaliações dos Clientes</h2>
            <div className="space-y-6">
              {/* Avaliação de exemplo (você pode integrar com sistema real depois) */}
              <div className="border-b border-gray-200 pb-6">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex items-center">
                    {renderStars(5)}
                  </div>
                  <span className="font-semibold text-gray-900">Cliente Verificado</span>
                  <span className="text-sm text-gray-500">há 2 dias</span>
                </div>
                <p className="text-gray-700 mt-2">
                  Produto excelente! Qualidade superior ao esperado. Entrega rápida e bem embalado. Recomendo!
                </p>
              </div>
              <div className="border-b border-gray-200 pb-6">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex items-center">
                    {renderStars(4)}
                  </div>
                  <span className="font-semibold text-gray-900">Cliente Verificado</span>
                  <span className="text-sm text-gray-500">há 1 semana</span>
                </div>
                <p className="text-gray-700 mt-2">
                  Muito bom produto, atendeu minhas expectativas. O único ponto negativo foi o prazo de entrega.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

