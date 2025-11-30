import express from 'express';
import axios from 'axios';
import crypto from 'crypto';
import dotenv from 'dotenv';

// Tenta carregar variáveis tanto de .env.server (backend) quanto do .env da raiz (React)
dotenv.config({ path: '.env.server' });
dotenv.config({ path: '../.env' });

const router = express.Router();

const BLING_API_BASE_URL = process.env.BLING_API_BASE_URL || 'https://api.bling.com.br/Api/v3';
// Prioriza variáveis específicas do backend e, se não existirem, usa as REACT_APP_ da raiz
const CLIENT_ID = process.env.BLING_CLIENT_ID || process.env.REACT_APP_BLING_CLIENT_ID;
const CLIENT_SECRET = process.env.BLING_CLIENT_SECRET || process.env.REACT_APP_BLING_CLIENT_SECRET;
const REDIRECT_URI =
  process.env.BLING_REDIRECT_URI || process.env.REACT_APP_BLING_REDIRECT_URI || 'http://localhost:4000/auth/bling/callback';

// Armazenamento simples em memória (um tenant)
let accessToken = null;
let refreshToken = null;
let tokenExpiresAt = null;

const hasValidToken = () => {
  if (!accessToken || !tokenExpiresAt) return false;
  return Date.now() < tokenExpiresAt - 60 * 1000; // 1 minuto de folga
};

/**
 * Valida a assinatura HMAC enviada pelo Bling no header X-Bling-Signature-256
 * Documentação: https://developer.bling.com.br/webhooks#introdu%C3%A7%C3%A3o
 */
const isValidWebhookSignature = (rawBody, signatureHeader) => {
  if (!CLIENT_SECRET) return false;
  if (!signatureHeader || !signatureHeader.startsWith('sha256=')) return false;

  const receivedHash = signatureHeader.replace('sha256=', '').trim();

  const hmac = crypto.createHmac('sha256', CLIENT_SECRET);
  hmac.update(rawBody, 'utf8');
  const expectedHash = hmac.digest('hex');

  // Comparação em tempo constante para evitar timing attacks
  return crypto.timingSafeEqual(Buffer.from(receivedHash), Buffer.from(expectedHash));
};

// 1) Iniciar fluxo OAuth: redireciona o usuário para o Bling
router.get('/login', (req, res) => {
  if (!CLIENT_ID || !CLIENT_SECRET) {
    return res.status(500).json({
      error: 'Credenciais do Bling não configuradas no backend',
      detail: 'Defina BLING_CLIENT_ID e BLING_CLIENT_SECRET em server/.env.server',
    });
  }

  const state = Math.random().toString(36).substring(2, 15);

  // Conforme a documentação de aplicativos do Bling, redirect_uri e scope são opcionais
  // e o Bling usa sempre os valores cadastrados no app.
  // Para evitar erros de redirect_uri_mismatch, NÃO enviamos redirect_uri aqui.
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: CLIENT_ID,
    state,
  });

  const authUrl = `https://www.bling.com.br/Api/v3/oauth/authorize?${params.toString()}`;
  return res.redirect(authUrl);
});

// 2) Callback do OAuth: Bling redireciona para cá com ?code=...
router.get('/callback', async (req, res) => {
  const { code, error } = req.query;

  if (error) {
    console.error('Erro na autorização do Bling:', error);
    return res.status(400).send(`Erro na autorização do Bling: ${error}`);
  }

  if (!code) {
    return res.status(400).send('Código de autorização não fornecido');
  }

  try {
    const basicAuth = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');

    // A doc informa que redirect_uri também é opcional na troca de token
    // e sempre será usado o valor cadastrado no app.
    const params = new URLSearchParams({
      grant_type: 'authorization_code',
      code,
    });

    const response = await axios.post(
      'https://api.bling.com.br/Api/v3/oauth/token',
      params.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Basic ${basicAuth}`,
        },
      }
    );

    const data = response.data;
    accessToken = data.access_token;
    refreshToken = data.refresh_token || null;
    tokenExpiresAt = Date.now() + (data.expires_in || 3600) * 1000;

    console.log('Token do Bling obtido com sucesso');

    // Redireciona de volta para o frontend
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    return res.redirect(frontendUrl);
  } catch (err) {
    console.error('Erro ao obter token do Bling:', err.response?.data || err.message);
    return res
      .status(500)
      .send(`Erro ao obter token do Bling: ${JSON.stringify(err.response?.data || err.message)}`);
  }
});

// 3) Endpoint para buscar informações da empresa do Bling
router.get('/empresa', async (req, res) => {
  try {
    if (!hasValidToken()) {
      return res.status(401).json({
        error: 'TOKEN_INVALIDO',
        message:
          'Token do Bling ausente ou expirado. Acesse /auth/bling/login no navegador para autorizar o aplicativo.',
      });
    }

    // Tenta buscar informações da empresa via API v3
    // A API v3 pode ter dados da empresa em diferentes endpoints
    try {
      // Tenta buscar contatos do tipo empresa (E = Empresa)
      const response = await axios.get(`${BLING_API_BASE_URL}/contatos?tipo=E&limite=1`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      // Se encontrar dados, processa
      if (response.data && response.data.data && response.data.data.length > 0) {
        const empresa = response.data.data[0];
        
        // Processa endereço
        const enderecos = empresa.enderecos || [];
        const enderecoPrincipal = enderecos.find(e => e.tipo === 'C') || enderecos[0] || {};
        
        // Processa telefones
        const telefones = empresa.telefones || [];
        const telefonePrincipal = telefones.find(t => t.tipo === 'C') || telefones[0] || {};
        
        // Processa emails
        const emails = empresa.emails || [];
        const emailPrincipal = emails.find(e => e.tipo === 'C') || emails[0] || {};

        // Formata CNPJ se existir
        let cnpjFormatado = '';
        const cnpjRaw = empresa.numeroDocumento || empresa.cpfCnpj || '';
        if (cnpjRaw) {
          // Remove caracteres não numéricos
          const cnpjLimpo = cnpjRaw.replace(/\D/g, '');
          // Formata: XX.XXX.XXX/XXXX-XX
          if (cnpjLimpo.length === 14) {
            cnpjFormatado = cnpjLimpo.replace(
              /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
              '$1.$2.$3/$4-$5'
            );
          } else {
            cnpjFormatado = cnpjRaw;
          }
        }

        // Formata telefone se existir
        let telefoneFormatado = telefonePrincipal.numero || telefonePrincipal.telefone || '';
        if (telefoneFormatado) {
          const telLimpo = telefoneFormatado.replace(/\D/g, '');
          if (telLimpo.length === 10) {
            telefoneFormatado = telLimpo.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
          } else if (telLimpo.length === 11) {
            telefoneFormatado = telLimpo.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
          }
        }

        // Formata CEP se existir
        let cepFormatado = enderecoPrincipal.cep || '';
        if (cepFormatado) {
          const cepLimpo = cepFormatado.replace(/\D/g, '');
          if (cepLimpo.length === 8) {
            cepFormatado = cepLimpo.replace(/^(\d{5})(\d{3})$/, '$1-$2');
          }
        }

        return res.json({
          empresa: {
            nome: empresa.nome || 'Agro + Construção',
            nomeFantasia: empresa.nomeFantasia || empresa.nome || 'Agro + Construção',
            cnpj: cnpjFormatado,
            telefone: telefoneFormatado,
            email: emailPrincipal.email || empresa.email || '',
            endereco: enderecoPrincipal.logradouro || enderecoPrincipal.endereco || '',
            numero: enderecoPrincipal.numero || '',
            complemento: enderecoPrincipal.complemento || '',
            bairro: enderecoPrincipal.bairro || '',
            cidade: enderecoPrincipal.cidade || '',
            uf: enderecoPrincipal.uf || enderecoPrincipal.estado || '',
            cep: cepFormatado,
          },
        });
      }
    } catch (v3Error) {
      console.log('Erro ao buscar empresa via API v3:', v3Error.response?.data || v3Error.message);
    }

    // Se não encontrou, retorna dados padrão
    return res.json({
      empresa: {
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
      },
    });
  } catch (err) {
    console.error('Erro ao buscar dados da empresa no Bling:', err.response?.data || err.message);
    
    // Retorna dados padrão em caso de erro
    return res.json({
      empresa: {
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
      },
    });
  }
});

// 4) Endpoint para listar categorias do Bling
router.get('/categorias', async (req, res) => {
  try {
    if (!hasValidToken()) {
      return res.status(401).json({
        error: 'TOKEN_INVALIDO',
        message:
          'Token do Bling ausente ou expirado. Acesse /auth/bling/login no navegador para autorizar o aplicativo.',
      });
    }

    const url = `${BLING_API_BASE_URL}/categorias/produtos`;

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const apiData = response.data;
    const categorias = Array.isArray(apiData.data) ? apiData.data : [];

    // Mapeia as categorias para um formato mais simples
    const mapped = categorias.map((categoria) => ({
      id: categoria.id,
      nome: categoria.nome || categoria.descricao || 'Sem nome',
      descricao: categoria.descricao || '',
    }));

    return res.json({ categorias: mapped });
  } catch (err) {
    console.error('Erro ao buscar categorias no Bling:', err.response?.data || err.message);
    return res.status(500).json({
      error: 'ERRO_API_BLING',
      detail: err.response?.data || err.message,
    });
  }
});

// 5) Endpoint para listar produtos via API v3 usando Bearer token
router.get('/produtos', async (req, res) => {
  try {
    if (!hasValidToken()) {
      return res.status(401).json({
        error: 'TOKEN_INVALIDO',
        message:
          'Token do Bling ausente ou expirado. Acesse /auth/bling/login no navegador para autorizar o aplicativo.',
      });
    }

    const page = req.query.page || 1;
    const limit = req.query.limit || 100;

    const url = `${BLING_API_BASE_URL}/produtos?pagina=${page}&limite=${limit}`;

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const apiData = response.data;
    const produtos = Array.isArray(apiData.data) ? apiData.data : [];

    // Log temporário para debug (remover depois se não precisar)
    if (produtos.length > 0) {
      console.log('Exemplo de produto da API Bling:', JSON.stringify(produtos[0], null, 2));
    }

    const mapped = produtos.map((product) => {
      // Função auxiliar para extrair a URL da imagem
      const getImageUrl = () => {
        // Prioridade 1: imagemURL (campo usado pela API v3 do Bling)
        if (product.imagemURL) {
          return product.imagemURL;
        }
        
        // Prioridade 2: campo imagem (string direta)
        if (product.imagem) {
          return product.imagem;
        }
        
        // Prioridade 3: array de imagens
        if (product.imagens && Array.isArray(product.imagens) && product.imagens.length > 0) {
          const primeiraImagem = product.imagens[0];
          // Tenta diferentes propriedades possíveis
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
        
        // Fallback: sem imagem (retorna null para usar placeholder no frontend)
        return null;
      };

      return {
        id: product.id,
        name: product.nome || product.descricao || 'Produto sem nome',
        price: parseFloat(product.preco || product.precoVenda || 0),
        description: product.descricao || product.descricaoCurta || product.nome || '',
        image: getImageUrl(),
        sku: product.codigo || '',
        stock: product.estoque?.saldoVirtualTotal || product.estoqueAtual || 0,
        rating: 4.5,
        reviews: 0,
        category: product.categoria?.nome || product.categoria || 'Sem categoria',
      };
    });

    return res.json({ produtos: mapped });
  } catch (err) {
    console.error('Erro ao buscar produtos no Bling:', err.response?.data || err.message);
    return res.status(500).json({
      error: 'ERRO_API_BLING',
      detail: err.response?.data || err.message,
    });
  }
});

// 6) Endpoint para buscar produtos por categoria
router.get('/produtos/categoria/:categoriaId', async (req, res) => {
  try {
    if (!hasValidToken()) {
      return res.status(401).json({
        error: 'TOKEN_INVALIDO',
        message:
          'Token do Bling ausente ou expirado. Acesse /auth/bling/login no navegador para autorizar o aplicativo.',
      });
    }

    const categoriaId = req.params.categoriaId;
    const page = req.query.page || 1;
    const limit = req.query.limit || 100;

    // Busca produtos filtrando por categoria
    const url = `${BLING_API_BASE_URL}/produtos?pagina=${page}&limite=${limit}&idCategoria=${categoriaId}`;

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const apiData = response.data;
    const produtos = Array.isArray(apiData.data) ? apiData.data : [];

    const mapped = produtos.map((product) => {
      const getImageUrl = () => {
        if (product.imagemURL) return product.imagemURL;
        if (product.imagem) return product.imagem;
        if (product.imagens && Array.isArray(product.imagens) && product.imagens.length > 0) {
          const primeiraImagem = product.imagens[0];
          if (primeiraImagem.link) return primeiraImagem.link;
          if (primeiraImagem.url) return primeiraImagem.url;
          if (primeiraImagem.src) return primeiraImagem.src;
          if (typeof primeiraImagem === 'string') return primeiraImagem;
        }
        if (product.imagemPrincipal) {
          if (typeof product.imagemPrincipal === 'string') return product.imagemPrincipal;
          if (product.imagemPrincipal.link) return product.imagemPrincipal.link;
          if (product.imagemPrincipal.url) return product.imagemPrincipal.url;
        }
        return null;
      };

      return {
        id: product.id,
        name: product.nome || product.descricao || 'Produto sem nome',
        price: parseFloat(product.preco || product.precoVenda || 0),
        description: product.descricao || product.descricaoCurta || product.nome || '',
        image: getImageUrl(),
        sku: product.codigo || '',
        stock: product.estoque?.saldoVirtualTotal || product.estoqueAtual || 0,
        rating: 4.5,
        reviews: 0,
        category: product.categoria?.nome || product.categoria || 'Sem categoria',
        categoryId: product.categoria?.id || null,
      };
    });

    return res.json({ produtos: mapped });
  } catch (err) {
    console.error('Erro ao buscar produtos por categoria no Bling:', err.response?.data || err.message);
    return res.status(500).json({
      error: 'ERRO_API_BLING',
      detail: err.response?.data || err.message,
    });
  }
});

// 7) Endpoint para buscar produto específico por ID
router.get('/produtos/:id', async (req, res) => {
  try {
    if (!hasValidToken()) {
      return res.status(401).json({
        error: 'TOKEN_INVALIDO',
        message:
          'Token do Bling ausente ou expirado. Acesse /auth/bling/login no navegador para autorizar o aplicativo.',
      });
    }

    const productId = req.params.id;
    const url = `${BLING_API_BASE_URL}/produtos/${productId}`;

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const apiData = response.data;
    const product = apiData.data;

    if (!product) {
      return res.status(404).json({
        error: 'PRODUTO_NAO_ENCONTRADO',
        message: 'Produto não encontrado',
      });
    }

    // Função auxiliar para extrair a URL da imagem
    const getImageUrl = () => {
      if (product.imagemURL) return product.imagemURL;
      if (product.imagem) return product.imagem;
      if (product.imagens && Array.isArray(product.imagens) && product.imagens.length > 0) {
        const primeiraImagem = product.imagens[0];
        if (primeiraImagem.link) return primeiraImagem.link;
        if (primeiraImagem.url) return primeiraImagem.url;
        if (primeiraImagem.src) return primeiraImagem.src;
        if (typeof primeiraImagem === 'string') return primeiraImagem;
      }
      if (product.imagemPrincipal) {
        if (typeof product.imagemPrincipal === 'string') return product.imagemPrincipal;
        if (product.imagemPrincipal.link) return product.imagemPrincipal.link;
        if (product.imagemPrincipal.url) return product.imagemPrincipal.url;
      }
      return null;
    };

    // Extrai todas as imagens (se houver múltiplas)
    const getAllImages = () => {
      const images = [];
      
      // Prioridade 1: imagemURL (campo principal da API v3)
      if (product.imagemURL) {
        images.push(product.imagemURL);
      }
      
      // Prioridade 2: campo imagem (string direta)
      if (product.imagem && typeof product.imagem === 'string') {
        images.push(product.imagem);
      }
      
      // Prioridade 3: array de imagens
      if (product.imagens && Array.isArray(product.imagens)) {
        product.imagens.forEach(img => {
          if (typeof img === 'string') {
            images.push(img);
          } else if (img && typeof img === 'object') {
            if (img.link) images.push(img.link);
            else if (img.url) images.push(img.url);
            else if (img.src) images.push(img.src);
            else if (img.imagemURL) images.push(img.imagemURL);
          }
        });
      }
      
      // Prioridade 4: imagemPrincipal
      if (product.imagemPrincipal) {
        if (typeof product.imagemPrincipal === 'string') {
          images.push(product.imagemPrincipal);
        } else if (product.imagemPrincipal.link) {
          images.push(product.imagemPrincipal.link);
        } else if (product.imagemPrincipal.url) {
          images.push(product.imagemPrincipal.url);
        }
      }
      
      // Remove duplicatas e valores vazios
      return [...new Set(images.filter(img => img && img.trim() !== ''))];
    };

    // Log temporário para debug
    console.log('Produto recebido do Bling:', JSON.stringify({
      id: product.id,
      nome: product.nome,
      estoque: product.estoque,
      imagemURL: product.imagemURL,
      imagens: product.imagens,
    }, null, 2));

    // Mapeia estoque - tenta vários campos possíveis
    let stock = 0;
    if (product.estoque) {
      stock = product.estoque.saldoVirtualTotal ?? 
              product.estoque.saldoFisicoTotal ?? 
              product.estoque.saldo ?? 
              product.estoque.quantidade ?? 
              0;
    } else if (product.estoqueAtual !== undefined && product.estoqueAtual !== null) {
      stock = product.estoqueAtual;
    }

    // Se não encontrou estoque, assume que tem (para permitir venda)
    if (stock === 0 && !product.estoque && product.estoqueAtual === undefined) {
      stock = 999; // Assume estoque ilimitado se não houver informação
    }

    const allImages = getAllImages();
    const mainImage = getImageUrl();

    const mapped = {
      id: product.id,
      name: product.nome || product.descricao || 'Produto sem nome',
      price: parseFloat(product.preco || product.precoVenda || 0),
      description: product.descricao || product.descricaoCurta || product.nome || '',
      fullDescription: product.descricao || '',
      image: mainImage,
      images: allImages.length > 0 ? allImages : (mainImage ? [mainImage] : []),
      sku: product.codigo || '',
      stock: stock,
      rating: 4.5,
      reviews: 0,
      // Campos adicionais
      brand: product.marca || '',
      category: product.categoria?.nome || '',
      weight: product.peso || 0,
      dimensions: product.dimensoes || {},
    };

    console.log('Produto mapeado:', JSON.stringify({
      id: mapped.id,
      name: mapped.name,
      stock: mapped.stock,
      image: mapped.image,
      imagesCount: mapped.images.length,
    }, null, 2));

    return res.json({ produto: mapped });
  } catch (err) {
    console.error('Erro ao buscar produto no Bling:', err.response?.data || err.message);
    if (err.response?.status === 404) {
      return res.status(404).json({
        error: 'PRODUTO_NAO_ENCONTRADO',
        message: 'Produto não encontrado',
      });
    }
    return res.status(500).json({
      error: 'ERRO_API_BLING',
      detail: err.response?.data || err.message,
    });
  }
});

/**
 * 5) Endpoint para receber Webhooks do Bling
 * Configure no painel do Bling um webhook apontando para:
 *   POST http://SEU_SERVIDOR/webhooks/bling
 */
router.post('/webhooks', express.raw({ type: 'application/json' }), (req, res) => {
  try {
    const signature = req.header('X-Bling-Signature-256');
    const rawBody = req.body.toString('utf8');

    if (!isValidWebhookSignature(rawBody, signature)) {
      console.warn('Assinatura de webhook inválida do Bling');
      return res.status(401).send('Invalid signature');
    }

    const event = JSON.parse(rawBody);

    // Log básico do evento recebido
    console.log('Webhook do Bling recebido:', {
      eventId: event.eventId,
      date: event.date,
      event: event.event,
      companyId: event.companyId,
    });

    // Aqui você poderia:
    // - Atualizar cache/banco de produtos
    // - Enfileirar processamento (RabbitMQ, etc.)

    // Bling exige resposta 2xx em até 5s
    return res.status(200).send('OK');
  } catch (err) {
    console.error('Erro ao processar webhook do Bling:', err.message);
    // Ainda assim retornar 2xx para evitar desabilitar o webhook prematuramente
    return res.status(200).send('OK');
  }
});

export default router;


