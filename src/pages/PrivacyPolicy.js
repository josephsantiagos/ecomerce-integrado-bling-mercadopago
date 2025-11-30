import React from 'react';
import { navigate } from '../utils/navigation';
import { ArrowLeftIcon } from '../components/Icons';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Botão Voltar */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Voltar
        </button>

        {/* Conteúdo */}
        <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Política de Privacidade</h1>
          <p className="text-gray-600 mb-8">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introdução</h2>
              <p className="text-gray-700 mb-4">
                A Agro + Construção ("nós", "nosso" ou "empresa") está comprometida em proteger a privacidade e a segurança 
                dos dados pessoais de nossos clientes e visitantes. Esta Política de Privacidade descreve como coletamos, 
                usamos, armazenamos e protegemos suas informações pessoais quando você utiliza nosso site e serviços.
              </p>
              <p className="text-gray-700">
                Ao utilizar nosso site, você concorda com as práticas descritas nesta política. Recomendamos que você leia 
                esta política cuidadosamente para entender nossas práticas de privacidade.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Informações que Coletamos</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.1. Informações Fornecidas por Você</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Dados de Cadastro:</strong> Nome completo, CPF, e-mail, telefone, data de nascimento</li>
                <li><strong>Dados de Endereço:</strong> CEP, endereço completo, número, complemento, bairro, cidade, estado</li>
                <li><strong>Dados de Pagamento:</strong> Informações de cartão de crédito (processadas por processadores seguros de pagamento)</li>
                <li><strong>Dados de Conta:</strong> Nome de usuário, senha (criptografada), preferências de conta</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.2. Informações Coletadas Automaticamente</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Dados de Navegação:</strong> Endereço IP, tipo de navegador, páginas visitadas, tempo de permanência</li>
                <li><strong>Cookies e Tecnologias Similares:</strong> Utilizamos cookies para melhorar sua experiência</li>
                <li><strong>Dados de Dispositivo:</strong> Tipo de dispositivo, sistema operacional, identificadores únicos</li>
                <li><strong>Dados de Localização:</strong> Quando permitido, coletamos dados de localização aproximada</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Como Utilizamos suas Informações</h2>
              <p className="text-gray-700 mb-4">Utilizamos suas informações pessoais para:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Processar e gerenciar seus pedidos e entregas</li>
                <li>Comunicar-nos com você sobre pedidos, produtos, serviços e promoções</li>
                <li>Melhorar nossos produtos, serviços e experiência do usuário</li>
                <li>Personalizar conteúdo e recomendações</li>
                <li>Prevenir fraudes e garantir a segurança de transações</li>
                <li>Cumprir obrigações legais e regulatórias</li>
                <li>Enviar newsletters e comunicações de marketing (com seu consentimento)</li>
                <li>Realizar análises e pesquisas de mercado</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Compartilhamento de Informações</h2>
              <p className="text-gray-700 mb-4">
                Não vendemos suas informações pessoais. Podemos compartilhar suas informações apenas nas seguintes situações:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Prestadores de Serviços:</strong> Empresas que nos auxiliam (processamento de pagamentos, entregas, hospedagem)</li>
                <li><strong>Parceiros de Negócios:</strong> Quando necessário para cumprir serviços solicitados</li>
                <li><strong>Obrigações Legais:</strong> Quando exigido por lei ou ordem judicial</li>
                <li><strong>Proteção de Direitos:</strong> Para proteger nossos direitos, propriedade ou segurança</li>
                <li><strong>Com seu Consentimento:</strong> Em outras situações, quando você autorizar explicitamente</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Segurança dos Dados</h2>
              <p className="text-gray-700 mb-4">
                Implementamos medidas de segurança técnicas e organizacionais adequadas para proteger suas informações pessoais 
                contra acesso não autorizado, alteração, divulgação ou destruição. Isso inclui:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Criptografia SSL/TLS para transmissão de dados</li>
                <li>Armazenamento seguro em servidores protegidos</li>
                <li>Controles de acesso restritos</li>
                <li>Monitoramento regular de segurança</li>
                <li>Backup regular dos dados</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Seus Direitos (LGPD)</h2>
              <p className="text-gray-700 mb-4">De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Confirmação e Acesso:</strong> Saber se tratamos seus dados e acessá-los</li>
                <li><strong>Correção:</strong> Solicitar correção de dados incompletos ou desatualizados</li>
                <li><strong>Anonimização, Bloqueio ou Eliminação:</strong> Solicitar remoção de dados desnecessários</li>
                <li><strong>Portabilidade:</strong> Solicitar portabilidade dos dados para outro fornecedor</li>
                <li><strong>Eliminação:</strong> Solicitar exclusão de dados tratados com consentimento</li>
                <li><strong>Revogação de Consentimento:</strong> Retirar seu consentimento a qualquer momento</li>
                <li><strong>Informação:</strong> Obter informações sobre compartilhamento de dados</li>
              </ul>
              <p className="text-gray-700">
                Para exercer seus direitos, entre em contato conosco através do e-mail: <strong>privacidade@agroconstrucao.com.br</strong>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Cookies</h2>
              <p className="text-gray-700 mb-4">
                Utilizamos cookies e tecnologias similares para melhorar sua experiência, analisar o tráfego do site e 
                personalizar conteúdo. Você pode gerenciar suas preferências de cookies nas configurações do navegador.
              </p>
              <p className="text-gray-700">
                Tipos de cookies que utilizamos:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Essenciais:</strong> Necessários para o funcionamento do site</li>
                <li><strong>Analíticos:</strong> Para entender como os visitantes usam o site</li>
                <li><strong>Funcionais:</strong> Para lembrar suas preferências</li>
                <li><strong>Marketing:</strong> Para exibir anúncios relevantes (com seu consentimento)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Retenção de Dados</h2>
              <p className="text-gray-700 mb-4">
                Mantemos suas informações pessoais apenas pelo tempo necessário para cumprir os propósitos descritos nesta 
                política, a menos que um período de retenção mais longo seja exigido ou permitido por lei.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Alterações nesta Política</h2>
              <p className="text-gray-700 mb-4">
                Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos você sobre mudanças significativas 
                publicando a nova política nesta página e atualizando a data de "Última atualização".
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Contato</h2>
              <p className="text-gray-700 mb-4">
                Se você tiver dúvidas, preocupações ou solicitações relacionadas a esta Política de Privacidade ou ao 
                tratamento de seus dados pessoais, entre em contato conosco:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Agro + Construção</strong></p>
                <p className="text-gray-700 mb-2">E-mail: privacidade@agroconstrucao.com.br</p>
                <p className="text-gray-700 mb-2">Telefone: (00) 0000-0000</p>
                <p className="text-gray-700">
                  Encarregado de Proteção de Dados (DPO): dpo@agroconstrucao.com.br
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

