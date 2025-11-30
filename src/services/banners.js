/**
 * Serviço para gerenciar banners do carrossel
 */

const BACKEND_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';

/**
 * Busca todos os banners ativos
 */
export const getBanners = async () => {
  try {
    const url = `${BACKEND_BASE_URL}/api/banners`;
    const response = await fetch(url);

    if (!response.ok) {
      // Se der erro, retorna banners padrão
      return getDefaultBanners();
    }

    const data = await response.json();
    return data.banners || getDefaultBanners();
  } catch (error) {
    console.error('Erro ao buscar banners:', error);
    return getDefaultBanners();
  }
};

/**
 * Salva/atualiza banners (apenas admin)
 */
export const saveBanners = async (banners, token) => {
  try {
    const url = `${BACKEND_BASE_URL}/api/banners`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ banners }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Erro ao salvar banners: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao salvar banners:', error);
    throw error;
  }
};

/**
 * Banners padrão (fallback)
 */
const getDefaultBanners = () => {
  return [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&h=600&fit=crop',
      title: 'Promoções Especiais',
      subtitle: 'Aproveite nossas ofertas imperdíveis!',
      link: '/',
      active: true,
      order: 1,
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=600&fit=crop',
      title: 'Novos Produtos',
      subtitle: 'Confira nossa linha completa',
      link: '/',
      active: true,
      order: 2,
    },
  ];
};

