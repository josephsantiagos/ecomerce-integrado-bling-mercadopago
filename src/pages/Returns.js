import React from 'react';
import { navigate } from '../utils/navigation';
import { ArrowLeftIcon } from '../components/Icons';

const Returns = () => {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Política de Trocas e Devoluções</h1>
          <p className="text-gray-600 mb-8">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Direito de Arrependimento</h2>
              <p className="text-gray-700 mb-4">
                De acordo com o Código de Defesa do Consumidor (CDC), você tem o direito de se arrepender da compra em até 
                <strong className="text-green-600"> 7 (sete) dias corridos</strong>, contados a partir da data de recebimento 
                do produto, sem necessidade de justificativa.
              </p>
              <p className="text-gray-700">
                Este direito se aplica apenas quando o produto não foi utilizado, está em perfeito estado, com todas as 
                embalagens, manuais e acessórios originais.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Condições para Troca ou Devolução</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.1. Produtos Elegíveis</h3>
              <p className="text-gray-700 mb-4">Você pode solicitar troca ou devolução quando:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Recebeu produto diferente do pedido</li>
                <li>Recebeu produto com defeito de fabricação</li>
                <li>Recebeu produto avariado durante o transporte</li>
                <li>Produto não corresponde à descrição do site</li>
                <li>Dentro do prazo de 7 dias para arrependimento</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.2. Produtos Não Elegíveis</h3>
              <p className="text-gray-700 mb-4">Não aceitamos troca ou devolução de:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Produtos personalizados ou feitos sob medida</li>
                <li>Produtos íntimos ou de higiene pessoal (se violados)</li>
                <li>Produtos descartáveis ou perecíveis</li>
                <li>Produtos danificados por uso inadequado</li>
                <li>Produtos sem embalagem original ou com embalagem violada</li>
                <li>Produtos fora do prazo de garantia</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Como Solicitar Troca ou Devolução</h2>
              <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-4">
                <h3 className="text-lg font-semibold text-green-900 mb-3">Passo a Passo:</h3>
                <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                  <li>Acesse sua conta no site ou entre em contato conosco</li>
                  <li>Informe o número do pedido e o motivo da troca/devolução</li>
                  <li>Aguarde nossa análise e aprovação (até 2 dias úteis)</li>
                  <li>Receba instruções para envio do produto</li>
                  <li>Envie o produto conforme instruções</li>
                  <li>Aguarde o processamento (até 5 dias úteis após recebimento)</li>
                  <li>Receba o reembolso ou produto de troca</li>
                </ol>
              </div>
              <p className="text-gray-700">
                <strong>Contato para Trocas e Devoluções:</strong><br />
                E-mail: trocas@agroconstrucao.com.br<br />
                Telefone: (00) 0000-0000<br />
                WhatsApp: (00) 00000-0000
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Prazo para Solicitação</h2>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Arrependimento:</strong> Até 7 dias corridos após o recebimento</li>
                <li><strong>Defeito de Fabricação:</strong> Durante o prazo de garantia</li>
                <li><strong>Produto Errado/Avariado:</strong> Até 3 dias úteis após o recebimento</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Condições do Produto para Devolução</h2>
              <p className="text-gray-700 mb-4">O produto deve estar:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Em perfeito estado de conservação</li>
                <li>Com todas as embalagens originais</li>
                <li>Com todos os acessórios e manuais</li>
                <li>Com etiquetas e selos originais</li>
                <li>Sem sinais de uso ou danos</li>
                <li>Na embalagem original (se aplicável)</li>
              </ul>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
                <p className="text-yellow-900">
                  <strong>⚠️ Atenção:</strong> Produtos devolvidos em condições inadequadas podem ter o reembolso recusado 
                  ou ter descontos aplicados.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Custos de Envio</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">6.1. Devolução por Arrependimento</h3>
              <p className="text-gray-700 mb-4">
                Os custos de envio da devolução são de responsabilidade do cliente, exceto quando o produto apresentar defeito 
                ou for enviado incorretamente por nossa parte.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">6.2. Devolução por Defeito ou Erro</h3>
              <p className="text-gray-700 mb-4">
                Quando a devolução é por defeito de fabricação, produto errado ou avariado, todos os custos de envio são 
                por nossa conta.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Processamento e Reembolso</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">7.1. Análise do Produto</h3>
              <p className="text-gray-700 mb-4">
                Após recebermos o produto, realizaremos uma análise para verificar se atende às condições de devolução. 
                Esta análise leva até <strong>5 dias úteis</strong>.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">7.2. Formas de Reembolso</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Cartão de Crédito:</strong> Estorno na fatura (até 2 faturas)</li>
                <li><strong>PIX:</strong> Reembolso em até 2 dias úteis</li>
                <li><strong>Boleto:</strong> Reembolso em conta bancária (até 10 dias úteis)</li>
                <li><strong>Troca:</strong> Envio do novo produto em até 5 dias úteis</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">7.3. Valor do Reembolso</h3>
              <p className="text-gray-700 mb-4">
                O reembolso será feito no valor pago pelo produto, excluindo frete (exceto quando a devolução for por 
                defeito ou erro nosso).
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Troca de Produtos</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">8.1. Troca por Tamanho/Cor/Modelo</h3>
              <p className="text-gray-700 mb-4">
                Aceitamos troca por outro tamanho, cor ou modelo do mesmo produto, desde que:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>O produto esteja em perfeito estado</li>
                <li>A solicitação seja feita em até 7 dias após o recebimento</li>
                <li>O produto desejado esteja disponível em estoque</li>
                <li>Haja diferença de preço, será cobrada ou reembolsada</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">8.2. Prazo para Troca</h3>
              <p className="text-gray-700 mb-4">
                O novo produto será enviado em até <strong>5 dias úteis</strong> após a aprovação da troca e recebimento 
                do produto original.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Garantia</h2>
              <p className="text-gray-700 mb-4">
                Todos os produtos possuem garantia contra defeitos de fabricação conforme especificado em cada produto. 
                A garantia cobre apenas defeitos de fabricação e não cobre:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Desgaste natural do produto</li>
                <li>Danos causados por uso inadequado</li>
                <li>Danos causados por acidentes</li>
                <li>Modificações não autorizadas</li>
                <li>Uso fora das especificações do fabricante</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Produtos em Promoção</h2>
              <p className="text-gray-700 mb-4">
                Produtos adquiridos em promoção seguem as mesmas regras de troca e devolução. Em caso de reembolso, 
                será considerado o valor pago (valor promocional).
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Dúvidas Frequentes</h2>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Quanto tempo leva para receber o reembolso?</h3>
                  <p className="text-gray-700">
                    O reembolso é processado em até 5 dias úteis após a aprovação. O crédito no cartão pode levar até 
                    2 faturas para aparecer.
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Posso trocar um produto por outro diferente?</h3>
                  <p className="text-gray-700">
                    Sim, desde que o produto original esteja em perfeito estado e dentro do prazo. A diferença de preço 
                    será cobrada ou reembolsada.
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">E se o produto chegar danificado?</h3>
                  <p className="text-gray-700">
                    Entre em contato imediatamente (até 3 dias úteis) e envie fotos. Analisaremos e, se confirmado, 
                    arcaremos com todos os custos da troca/devolução.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Contato</h2>
              <p className="text-gray-700 mb-4">
                Para questões sobre trocas e devoluções, entre em contato:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Agro + Construção</strong></p>
                <p className="text-gray-700 mb-2">E-mail: trocas@agroconstrucao.com.br</p>
                <p className="text-gray-700 mb-2">Telefone: (00) 0000-0000</p>
                <p className="text-gray-700 mb-2">WhatsApp: (00) 00000-0000</p>
                <p className="text-gray-700">Horário de Atendimento: Segunda a Sexta, 8h às 18h</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Returns;

