import React, { useState, useEffect } from 'react';
import { navigate } from '../utils/navigation';
import { EnvelopeIcon } from './Icons';
import { getCompanyInfo } from '../services/bling';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [companyInfo, setCompanyInfo] = useState({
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
  });

  useEffect(() => {
    const loadCompanyInfo = async () => {
      const info = await getCompanyInfo();
      setCompanyInfo(info);
    };
    loadCompanyInfo();
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Aqui você pode integrar com um serviço de email marketing
    alert('Obrigado por se inscrever! Em breve você receberá nossas novidades.');
    setEmail('');
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Grid Principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Sobre a Empresa */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img 
                src="/agro.png" 
                alt="Agro + Construção" 
                className="h-8 w-auto"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <h3 className="text-xl font-bold text-white">{companyInfo.nomeFantasia || companyInfo.nome}</h3>
            </div>
            <p className="text-sm mb-4">
              Sua loja especializada em produtos para agricultura e construção. 
              Qualidade, confiança e os melhores preços do mercado.
            </p>
            <div className="space-y-2 text-sm">
              {companyInfo.cnpj && (
                <p>
                  <span className="font-semibold text-white">CNPJ:</span><br />
                  {companyInfo.cnpj}
                </p>
              )}
              {(companyInfo.endereco || companyInfo.cidade) && (
                <p>
                  <span className="font-semibold text-white">Endereço:</span><br />
                  {companyInfo.endereco && `${companyInfo.endereco}${companyInfo.numero ? `, ${companyInfo.numero}` : ''}`}
                  {companyInfo.complemento && ` - ${companyInfo.complemento}`}
                  {companyInfo.bairro && <><br />{companyInfo.bairro}</>}
                  {companyInfo.cidade && (
                    <>
                      <br />
                      {companyInfo.cidade}
                      {companyInfo.uf && ` - ${companyInfo.uf}`}
                    </>
                  )}
                  {companyInfo.cep && <><br />CEP: {companyInfo.cep}</>}
                </p>
              )}
              {companyInfo.telefone && (
                <p>
                  <span className="font-semibold text-white">Telefone:</span><br />
                  {companyInfo.telefone}
                </p>
              )}
              {companyInfo.email && (
                <p>
                  <span className="font-semibold text-white">Email:</span><br />
                  {companyInfo.email}
                </p>
              )}
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => navigate('/')}
                  className="text-sm hover:text-green-400 transition-colors"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/')}
                  className="text-sm hover:text-green-400 transition-colors"
                >
                  Produtos
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/cart')}
                  className="text-sm hover:text-green-400 transition-colors"
                >
                  Carrinho
                </button>
              </li>
              <li>
                <a href="#sobre" className="text-sm hover:text-green-400 transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#contato" className="text-sm hover:text-green-400 transition-colors">
                  Contato
                </a>
              </li>
              <li>
                <a href="#faq" className="text-sm hover:text-green-400 transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Categorias */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Categorias</h4>
            <ul className="space-y-2">
              <li>
                <a href="#ferramentas" className="text-sm hover:text-green-400 transition-colors">
                  Ferramentas
                </a>
              </li>
              <li>
                <a href="#agricultura" className="text-sm hover:text-green-400 transition-colors">
                  Agricultura
                </a>
              </li>
              <li>
                <a href="#construcao" className="text-sm hover:text-green-400 transition-colors">
                  Construção
                </a>
              </li>
              <li>
                <a href="#jardinagem" className="text-sm hover:text-green-400 transition-colors">
                  Jardinagem
                </a>
              </li>
              <li>
                <a href="#piscicultura" className="text-sm hover:text-green-400 transition-colors">
                  Piscicultura
                </a>
              </li>
              <li>
                <a href="#pecas" className="text-sm hover:text-green-400 transition-colors">
                  Peças e Acessórios
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter e Redes Sociais */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Fique por Dentro</h4>
            <p className="text-sm mb-4">
              Receba ofertas exclusivas e novidades diretamente no seu email.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Seu melhor email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                  required
                />
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <EnvelopeIcon className="h-5 w-5" />
                </button>
              </div>
            </form>

            {/* Redes Sociais */}
            <div>
              <h5 className="text-white font-semibold text-sm mb-3">Siga-nos</h5>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.467.398.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                  </svg>
                </a>
                <a
                  href="https://whatsapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="WhatsApp"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="YouTube"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Linha Divisória */}
        <div className="border-t border-gray-800 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Formas de Pagamento */}
            <div>
              <h5 className="text-white font-semibold text-sm mb-3">Formas de Pagamento</h5>
              <div className="flex flex-wrap gap-2">
                <div className="bg-white rounded px-2 py-1 text-xs font-semibold text-gray-900">VISA</div>
                <div className="bg-white rounded px-2 py-1 text-xs font-semibold text-gray-900">MASTER</div>
                <div className="bg-white rounded px-2 py-1 text-xs font-semibold text-gray-900">ELO</div>
                <div className="bg-white rounded px-2 py-1 text-xs font-semibold text-gray-900">PIX</div>
                <div className="bg-white rounded px-2 py-1 text-xs font-semibold text-gray-900">BOLETO</div>
              </div>
            </div>

            {/* Certificados e Segurança */}
            <div>
              <h5 className="text-white font-semibold text-sm mb-3">Certificados e Segurança</h5>
              <div className="flex flex-wrap gap-2">
                <div className="bg-gray-800 rounded px-3 py-1 text-xs text-gray-300">SSL Seguro</div>
                <div className="bg-gray-800 rounded px-3 py-1 text-xs text-gray-300">Site Protegido</div>
              </div>
            </div>
          </div>

          {/* Links Legais e Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button
                onClick={() => navigate('/politica-privacidade')}
                className="hover:text-green-400 transition-colors"
              >
                Política de Privacidade
              </button>
              <button
                onClick={() => navigate('/termos-uso')}
                className="hover:text-green-400 transition-colors"
              >
                Termos de Uso
              </button>
              <button
                onClick={() => navigate('/trocas-devolucoes')}
                className="hover:text-green-400 transition-colors"
              >
                Trocas e Devoluções
              </button>
              <button
                onClick={() => navigate('/politica-entrega')}
                className="hover:text-green-400 transition-colors"
              >
                Política de Entrega
              </button>
            </div>
            <div className="text-center md:text-right">
              <p>
                © {currentYear} <span className="text-white font-semibold">{companyInfo.nomeFantasia || companyInfo.nome || 'Agro + Construção'}</span>. Todos os direitos reservados.
              </p>
              <p className="text-xs mt-1">
                Desenvolvido com ❤️ para você
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

