import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ⚠️ IMPORTANTE: Carregar variáveis de ambiente ANTES de importar os routers
// Isso garante que as variáveis estejam disponíveis quando os módulos são inicializados

// Carrega primeiro variáveis específicas do backend (se existirem)
const envServerPath = path.join(__dirname, '../.env.server');
console.log('🔍 Procurando .env.server em:', envServerPath);
console.log('Arquivo existe?', fs.existsSync(envServerPath));

if (fs.existsSync(envServerPath)) {
  const result = dotenv.config({ path: envServerPath });
  if (result.error) {
    console.error('❌ Erro ao carregar .env.server:', result.error);
  } else {
    console.log('✅ Arquivo .env.server carregado com sucesso');
    
    // Se o token não foi carregado pelo dotenv, tentar ler manualmente
    if (!process.env.MERCADOPAGO_ACCESS_TOKEN) {
      console.warn('⚠️ Token não carregado pelo dotenv, tentando ler manualmente...');
      try {
        const fileContent = fs.readFileSync(envServerPath, 'utf8');
        const lines = fileContent.split(/\r?\n/);
        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('MERCADOPAGO_ACCESS_TOKEN=') && !trimmed.startsWith('#')) {
            const token = trimmed.split('=')[1]?.trim();
            if (token) {
              process.env.MERCADOPAGO_ACCESS_TOKEN = token;
              console.log('✅ Token carregado manualmente!');
              break;
            }
          }
        }
      } catch (e) {
        console.error('Erro ao ler arquivo manualmente:', e);
      }
    }
    
    console.log('MERCADOPAGO_ACCESS_TOKEN carregado?', !!process.env.MERCADOPAGO_ACCESS_TOKEN);
    if (process.env.MERCADOPAGO_ACCESS_TOKEN) {
      console.log('✅ MERCADOPAGO_ACCESS_TOKEN:', process.env.MERCADOPAGO_ACCESS_TOKEN.substring(0, 20) + '...');
    } else {
      console.error('❌ MERCADOPAGO_ACCESS_TOKEN ainda não encontrado!');
    }
  }
} else {
  console.error('❌ Arquivo .env.server não encontrado em:', envServerPath);
  console.error('Crie o arquivo server/.env.server com as credenciais do Mercado Pago');
}

// Depois tenta carregar também as da raiz do projeto (onde já existe o .env do React)
dotenv.config({ path: '../.env' });

// Agora importar os routers DEPOIS de carregar as variáveis de ambiente
import blingRouter from './routes/bling.js';
import bannersRouter from './routes/banners.js';
import paymentsRouter from './routes/payments.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Bling routes
app.use('/auth/bling', blingRouter);
app.use('/api/bling', blingRouter);

// Banners routes
app.use('/api/banners', bannersRouter);

// Payments routes
app.use('/api/payments', paymentsRouter);

app.listen(PORT, () => {
  console.log(`Bling backend rodando na porta ${PORT}`);
});


