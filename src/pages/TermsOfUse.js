import React from 'react';
import { navigate } from '../utils/navigation';
import { ArrowLeftIcon } from '../components/Icons';

const TermsOfUse = () => {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Termos de Uso</h1>
          <p className="text-gray-600 mb-8">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Aceitação dos Termos</h2>
              <p className="text-gray-700 mb-4">
                Bem-vindo ao site da Agro + Construção. Ao acessar e utilizar este site, você concorda em cumprir e estar 
                vinculado aos seguintes termos e condições de uso. Se você não concorda com qualquer parte destes termos, 
                não deve utilizar nosso site.
              </p>
              <p className="text-gray-700">
                Estes Termos de Uso constituem um acordo legal entre você e a Agro + Construção. Recomendamos que você leia 
                cuidadosamente todos os termos antes de utilizar nossos serviços.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Definições</h2>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>"Site"</strong> refere-se ao website da Agro + Construção e todos os seus serviços online</li>
                <li><strong>"Usuário"</strong> refere-se a qualquer pessoa que acessa ou utiliza o site</li>
                <li><strong>"Cliente"</strong> refere-se a usuários que realizam compras através do site</li>
                <li><strong>"Produtos"</strong> refere-se a todos os itens disponíveis para compra no site</li>
                <li><strong>"Serviços"</strong> refere-se a todos os serviços oferecidos através do site</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Uso do Site</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">3.1. Uso Permitido</h3>
              <p className="text-gray-700 mb-4">Você concorda em utilizar o site apenas para fins legais e de acordo com estes termos. É permitido:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Navegar e visualizar produtos disponíveis</li>
                <li>Realizar compras de produtos legítimos</li>
                <li>Cadastrar-se e criar uma conta pessoal</li>
                <li>Avaliar produtos e serviços</li>
                <li>Compartilhar conteúdo do site através de links</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">3.2. Uso Proibido</h3>
              <p className="text-gray-700 mb-4">É expressamente proibido:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Utilizar o site para qualquer finalidade ilegal ou não autorizada</li>
                <li>Tentar acessar áreas restritas do site sem autorização</li>
                <li>Interferir ou interromper o funcionamento do site</li>
                <li>Transmitir vírus, malware ou código malicioso</li>
                <li>Copiar, reproduzir ou distribuir conteúdo sem autorização</li>
                <li>Realizar engenharia reversa ou tentar extrair código-fonte</li>
                <li>Utilizar bots, scripts automatizados ou scraping</li>
                <li>Falsificar informações pessoais ou de pagamento</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Cadastro e Conta de Usuário</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">4.1. Criação de Conta</h3>
              <p className="text-gray-700 mb-4">
                Para realizar compras, você precisará criar uma conta fornecendo informações precisas, completas e atualizadas. 
                Você é responsável por manter a confidencialidade de suas credenciais de acesso.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">4.2. Responsabilidades do Usuário</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Manter suas informações de conta atualizadas</li>
                <li>Proteger sua senha e não compartilhá-la com terceiros</li>
                <li>Notificar-nos imediatamente sobre uso não autorizado de sua conta</li>
                <li>Ser responsável por todas as atividades em sua conta</li>
                <li>Ter pelo menos 18 anos ou ter autorização de responsável legal</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Produtos e Preços</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">5.1. Disponibilidade</h3>
              <p className="text-gray-700 mb-4">
                Nos esforçamos para manter informações precisas sobre disponibilidade de produtos, mas não garantimos que todos 
                os produtos estarão sempre disponíveis. Reservamo-nos o direito de limitar quantidades e recusar pedidos.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">5.2. Preços</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Todos os preços são exibidos em Reais (R$) e incluem impostos quando aplicável</li>
                <li>Reservamo-nos o direito de alterar preços a qualquer momento sem aviso prévio</li>
                <li>O preço final será confirmado no momento da finalização da compra</li>
                <li>Erros de preço podem ser corrigidos mesmo após confirmação do pedido</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">5.3. Descrições de Produtos</h3>
              <p className="text-gray-700 mb-4">
                Fazemos o melhor para garantir que descrições, imagens e especificações sejam precisas, mas não garantimos 
                que sejam completamente livres de erros. As cores podem variar dependendo da tela do dispositivo.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Pedidos e Pagamento</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">6.1. Processamento de Pedidos</h3>
              <p className="text-gray-700 mb-4">
                Ao realizar um pedido, você faz uma oferta de compra. Reservamo-nos o direito de aceitar ou recusar qualquer 
                pedido. A confirmação do pedido será enviada por e-mail.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">6.2. Métodos de Pagamento</h3>
              <p className="text-gray-700 mb-4">Aceitamos os seguintes métodos de pagamento:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Cartões de crédito (Visa, Mastercard, Elo)</li>
                <li>Cartões de débito</li>
                <li>PIX</li>
                <li>Boleto bancário</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">6.3. Segurança de Pagamento</h3>
              <p className="text-gray-700 mb-4">
                Utilizamos processadores de pagamento seguros e certificados. Não armazenamos informações completas de cartão 
                de crédito em nossos servidores.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Propriedade Intelectual</h2>
              <p className="text-gray-700 mb-4">
                Todo o conteúdo do site, incluindo textos, gráficos, logotipos, ícones, imagens, clipes de áudio, downloads 
                digitais e compilações de dados, é propriedade da Agro + Construção ou de seus fornecedores de conteúdo e 
                está protegido por leis de direitos autorais.
              </p>
              <p className="text-gray-700">
                Você não pode reproduzir, distribuir, modificar, criar trabalhos derivados, exibir publicamente ou usar 
                comercialmente qualquer conteúdo sem nossa autorização prévia por escrito.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Limitação de Responsabilidade</h2>
              <p className="text-gray-700 mb-4">
                Na máxima extensão permitida por lei, a Agro + Construção não será responsável por:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Danos diretos, indiretos, incidentais ou consequenciais</li>
                <li>Perda de lucros, receita, dados ou oportunidades de negócio</li>
                <li>Interrupções ou falhas no serviço</li>
                <li>Erros ou omissões no conteúdo</li>
                <li>Ações de terceiros ou eventos fora de nosso controle</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Indenização</h2>
              <p className="text-gray-700 mb-4">
                Você concorda em indenizar e isentar a Agro + Construção, seus diretores, funcionários e agentes de qualquer 
                reclamação, dano, obrigação, perda, responsabilidade, custo ou dívida, incluindo honorários advocatícios, 
                decorrentes de:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Seu uso do site ou serviços</li>
                <li>Violação destes Termos de Uso</li>
                <li>Violação de direitos de terceiros</li>
                <li>Qualquer atividade relacionada à sua conta</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Modificações dos Termos</h2>
              <p className="text-gray-700 mb-4">
                Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. Alterações significativas serão 
                comunicadas através do site ou por e-mail. O uso continuado do site após as alterações constitui aceitação 
                dos novos termos.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Lei Aplicável e Jurisdição</h2>
              <p className="text-gray-700 mb-4">
                Estes Termos de Uso são regidos pelas leis brasileiras. Qualquer disputa será resolvida nos tribunais 
                competentes do Brasil, com exclusão de qualquer outro foro.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Contato</h2>
              <p className="text-gray-700 mb-4">
                Para questões relacionadas a estes Termos de Uso, entre em contato conosco:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Agro + Construção</strong></p>
                <p className="text-gray-700 mb-2">E-mail: juridico@agroconstrucao.com.br</p>
                <p className="text-gray-700 mb-2">Telefone: (00) 0000-0000</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;

