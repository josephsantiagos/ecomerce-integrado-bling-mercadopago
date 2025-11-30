import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { navigate } from '../utils/navigation';
import { ArrowLeftIcon, PlusIcon, TrashIcon } from '../components/Icons';
import { getBanners, saveBanners } from '../services/banners';

const AdminBanners = () => {
  const { user } = useAuth();
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadBanners();
  }, []);

  const loadBanners = async () => {
    setLoading(true);
    try {
      const data = await getBanners();
      setBanners(data);
    } catch (error) {
      console.error('Erro ao carregar banners:', error);
      setMessage({ type: 'error', text: 'Erro ao carregar banners' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddBanner = () => {
    const newBanner = {
      id: Date.now(),
      image: '',
      title: '',
      subtitle: '',
      link: '',
      active: true,
      order: banners.length + 1,
    };
    setBanners([...banners, newBanner]);
  };

  const handleRemoveBanner = (index) => {
    const newBanners = banners.filter((_, i) => i !== index);
    // Reordena
    newBanners.forEach((banner, i) => {
      banner.order = i + 1;
    });
    setBanners(newBanners);
  };

  const handleBannerChange = (index, field, value) => {
    const newBanners = [...banners];
    newBanners[index][field] = value;
    setBanners(newBanners);
  };

  const handleMoveUp = (index) => {
    if (index === 0) return;
    const newBanners = [...banners];
    [newBanners[index - 1], newBanners[index]] = [newBanners[index], newBanners[index - 1]];
    newBanners.forEach((banner, i) => {
      banner.order = i + 1;
    });
    setBanners(newBanners);
  };

  const handleMoveDown = (index) => {
    if (index === banners.length - 1) return;
    const newBanners = [...banners];
    [newBanners[index], newBanners[index + 1]] = [newBanners[index + 1], newBanners[index]];
    newBanners.forEach((banner, i) => {
      banner.order = i + 1;
    });
    setBanners(newBanners);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage({ type: '', text: '' });

    // Validação básica
    const invalidBanners = banners.filter(b => !b.image || !b.image.trim());
    if (invalidBanners.length > 0) {
      setMessage({ type: 'error', text: 'Todos os banners devem ter uma URL de imagem' });
      setSaving(false);
      return;
    }

    try {
      // Por enquanto, usa um token simples (você pode melhorar isso depois)
      const token = localStorage.getItem('user') ? 'admin-token' : '';
      await saveBanners(banners, token);
      setMessage({ type: 'success', text: 'Banners salvos com sucesso!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Erro ao salvar banners:', error);
      setMessage({ type: 'error', text: 'Erro ao salvar banners. Tente novamente.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando banners...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Voltar
          </button>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Gerenciar Banners do Carrossel</h1>
          <p className="text-gray-600">Gerencie as imagens promocionais exibidas no carrossel da página inicial</p>
        </div>

        {/* Mensagem */}
        {message.text && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === 'success'
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Lista de Banners */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">Banners</h2>
            <button
              onClick={handleAddBanner}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <PlusIcon className="h-5 w-5" />
              Adicionar Banner
            </button>
          </div>

          <div className="space-y-6">
            {banners.map((banner, index) => (
              <div key={banner.id || index} className="border border-gray-200 rounded-lg p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Preview */}
                  <div className="lg:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preview</label>
                    <div className="relative h-48 bg-gray-100 rounded-lg overflow-hidden">
                      {banner.image ? (
                        <img
                          src={banner.image}
                          alt={banner.title || 'Banner'}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          Sem imagem
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Campos */}
                  <div className="lg:col-span-2 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        URL da Imagem *
                      </label>
                      <input
                        type="url"
                        value={banner.image}
                        onChange={(e) => handleBannerChange(index, 'image', e.target.value)}
                        placeholder="https://exemplo.com/imagem.jpg"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Título (opcional)
                      </label>
                      <input
                        type="text"
                        value={banner.title}
                        onChange={(e) => handleBannerChange(index, 'title', e.target.value)}
                        placeholder="Ex: Promoção Especial"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subtítulo (opcional)
                      </label>
                      <input
                        type="text"
                        value={banner.subtitle}
                        onChange={(e) => handleBannerChange(index, 'subtitle', e.target.value)}
                        placeholder="Ex: Aproveite nossas ofertas!"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Link (opcional)
                      </label>
                      <input
                        type="url"
                        value={banner.link}
                        onChange={(e) => handleBannerChange(index, 'link', e.target.value)}
                        placeholder="https://exemplo.com ou /categoria"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={banner.active !== false}
                          onChange={(e) => handleBannerChange(index, 'active', e.target.checked)}
                          className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700">Banner ativo</span>
                      </label>
                    </div>

                    {/* Controles */}
                    <div className="flex items-center gap-2 pt-2">
                      <button
                        onClick={() => handleMoveUp(index)}
                        disabled={index === 0}
                        className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        ↑ Subir
                      </button>
                      <button
                        onClick={() => handleMoveDown(index)}
                        disabled={index === banners.length - 1}
                        className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        ↓ Descer
                      </button>
                      <button
                        onClick={() => handleRemoveBanner(index)}
                        className="ml-auto px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 flex items-center gap-1"
                      >
                        <TrashIcon className="h-4 w-4" />
                        Remover
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {banners.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p>Nenhum banner cadastrado. Clique em "Adicionar Banner" para começar.</p>
              </div>
            )}
          </div>
        </div>

        {/* Botão Salvar */}
        {banners.length > 0 && (
          <div className="flex justify-end gap-4">
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Salvando...' : 'Salvar Banners'}
            </button>
          </div>
        )}

        {/* Dicas */}
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">💡 Dicas</h3>
          <ul className="list-disc pl-6 text-blue-800 space-y-2 text-sm">
            <li>Use imagens com resolução recomendada: 1200x600px ou proporção 2:1</li>
            <li>Mantenha o tamanho do arquivo otimizado para carregamento rápido</li>
            <li>O link pode ser uma URL externa ou uma rota interna (ex: /categoria/123)</li>
            <li>Banners inativos não serão exibidos no carrossel</li>
            <li>Use a ordem para controlar a sequência de exibição</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminBanners;

