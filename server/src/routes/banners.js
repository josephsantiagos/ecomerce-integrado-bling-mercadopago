import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Caminho para o arquivo JSON que armazena os banners
const BANNERS_FILE = path.join(__dirname, '../../data/banners.json');

// Função para garantir que o diretório existe
const ensureDataDirectory = () => {
  const dataDir = path.dirname(BANNERS_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
};

// Função para ler banners do arquivo
const readBanners = () => {
  try {
    ensureDataDirectory();
    if (fs.existsSync(BANNERS_FILE)) {
      const data = fs.readFileSync(BANNERS_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Erro ao ler banners:', error);
  }
  // Retorna banners padrão se não existir arquivo
  return {
    banners: [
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
    ],
  };
};

// Função para salvar banners no arquivo
const saveBanners = (bannersData) => {
  try {
    ensureDataDirectory();
    fs.writeFileSync(BANNERS_FILE, JSON.stringify(bannersData, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Erro ao salvar banners:', error);
    return false;
  }
};

// Middleware simples para verificar se é admin (você pode melhorar isso depois)
const isAdmin = (req, res, next) => {
  // Por enquanto, aceita qualquer requisição autenticada
  // Você pode adicionar verificação de role/token depois
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Não autorizado' });
  }
  next();
};

// GET /api/banners - Busca todos os banners
router.get('/', (req, res) => {
  try {
    const data = readBanners();
    res.json(data);
  } catch (error) {
    console.error('Erro ao buscar banners:', error);
    res.status(500).json({ error: 'Erro ao buscar banners' });
  }
});

// POST /api/banners - Salva/atualiza banners (admin)
router.post('/', isAdmin, (req, res) => {
  try {
    const { banners } = req.body;

    if (!Array.isArray(banners)) {
      return res.status(400).json({ error: 'Banners deve ser um array' });
    }

    // Valida cada banner
    const validBanners = banners.map((banner, index) => ({
      id: banner.id || Date.now() + index,
      image: banner.image || '',
      title: banner.title || '',
      subtitle: banner.subtitle || '',
      link: banner.link || '',
      active: banner.active !== false, // default true
      order: banner.order || index + 1,
    }));

    const bannersData = { banners: validBanners };

    if (saveBanners(bannersData)) {
      res.json({ success: true, banners: validBanners });
    } else {
      res.status(500).json({ error: 'Erro ao salvar banners' });
    }
  } catch (error) {
    console.error('Erro ao salvar banners:', error);
    res.status(500).json({ error: 'Erro ao salvar banners' });
  }
});

export default router;

