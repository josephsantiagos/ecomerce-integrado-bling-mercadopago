import React from 'react';
import { navigate } from '../utils/navigation';
import { ArrowLeftIcon } from '../components/Icons';

const ShippingPolicy = () => {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Política de Entrega</h1>
          <p className="text-gray-600 mb-8">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Áreas de Entrega</h2>
              <p className="text-gray-700 mb-4">
                Realizamos entregas em todo o território nacional. O prazo e valor do frete variam conforme a localidade 
                e modalidade escolhida.
              </p>
              <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
                <p className="text-green-900">
                  <strong>✓ Entregas Disponíveis:</strong> Todo o Brasil (Capitais, Regiões Metropolitanas e Interior)
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Modalidades de Entrega</h2>
              
              <div className="space-y-6">
                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">📦 PAC (Correios)</h3>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li><strong>Prazo:</strong> 5 a 10 dias úteis</li>
                    <li><strong>Ideal para:</strong> Produtos não urgentes e de menor valor</li>
                    <li><strong>Cobertura:</strong> Todo o Brasil</li>
                    <li><strong>Rastreamento:</strong> Disponível</li>
                  </ul>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">🚚 SEDEX (Correios)</h3>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li><strong>Prazo:</strong> 1 a 3 dias úteis</li>
                    <li><strong>Ideal para:</strong> Produtos urgentes</li>
                    <li><strong>Cobertura:</strong> Todo o Brasil</li>
                    <li><strong>Rastreamento:</strong> Disponível</li>
                  </ul>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">🚛 Transportadora</h3>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li><strong>Prazo:</strong> 3 a 7 dias úteis</li>
                    <li><strong>Ideal para:</strong> Produtos grandes e pesados</li>
                    <li><strong>Cobertura:</strong> Principais cidades</li>
                    <li><strong>Rastreamento:</strong> Disponível</li>
                  </ul>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 bg-green-50">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">🏪 Retirada na Loja</h3>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li><strong>Prazo:</strong> Pronto para retirada em até 2 dias úteis</li>
                    <li><strong>Ideal para:</strong> Clientes próximos à loja física</li>
                    <li><strong>Vantagem:</strong> Sem custo de frete</li>
                    <li><strong>Documento:</strong> Apresentar CPF e número do pedido</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Cálculo do Frete</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">3.1. Como é Calculado</h3>
              <p className="text-gray-700 mb-4">
                O valor do frete é calculado com base em:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Peso e dimensões do produto</li>
                <li>Distância entre origem e destino</li>
                <li>Modalidade de entrega escolhida</li>
                <li>Valor declarado do produto</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">3.2. Frete Grátis</h3>
              <p className="text-gray-700 mb-4">
                Oferecemos <strong className="text-green-600">frete grátis</strong> para compras acima de R$ 299,00 
                em todo o Brasil (exceto modalidade SEDEX).
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Prazos de Entrega</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">4.1. Processamento do Pedido</h3>
              <p className="text-gray-700 mb-4">
                Após a confirmação do pagamento, o pedido é processado e enviado em até <strong>2 dias úteis</strong>. 
                Pedidos aprovados até 14h são processados no mesmo dia.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">4.2. Prazos por Região</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Região</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">PAC</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">SEDEX</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-700">Capitais e Regiões Metropolitanas</td>
                      <td className="px-4 py-3 text-sm text-gray-700">5-7 dias úteis</td>
                      <td className="px-4 py-3 text-sm text-gray-700">1-2 dias úteis</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-700">Interior - Mesma Região</td>
                      <td className="px-4 py-3 text-sm text-gray-700">7-10 dias úteis</td>
                      <td className="px-4 py-3 text-sm text-gray-700">2-3 dias úteis</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-700">Outras Regiões</td>
                      <td className="px-4 py-3 text-sm text-gray-700">8-12 dias úteis</td>
                      <td className="px-4 py-3 text-sm text-gray-700">3-5 dias úteis</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Rastreamento</h2>
              <p className="text-gray-700 mb-4">
                Todos os pedidos são enviados com código de rastreamento. Você receberá por e-mail:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Código de rastreamento assim que o pedido for postado</li>
                <li>Atualizações sobre o status da entrega</li>
                <li>Notificação quando o produto sair para entrega</li>
                <li>Confirmação de entrega</li>
              </ul>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                <p className="text-blue-900">
                  <strong>💡 Dica:</strong> Acompanhe seu pedido em tempo real através do código de rastreamento no site 
                  dos Correios ou transportadora.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Recebimento do Pedido</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">6.1. Verificação na Entrega</h3>
              <p className="text-gray-700 mb-4">
                Ao receber o produto, verifique imediatamente:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Se a embalagem está íntegra</li>
                <li>Se o produto corresponde ao pedido</li>
                <li>Se não há avarias ou defeitos</li>
                <li>Se todos os itens estão presentes</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">6.2. Em Caso de Problema</h3>
              <p className="text-gray-700 mb-4">
                Se identificar qualquer problema, <strong>não aceite o produto</strong> e entre em contato conosco 
                imediatamente (até 3 dias úteis após a entrega).
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Ausência no Endereço</h2>
              <p className="text-gray-700 mb-4">
                Se você não estiver presente no momento da entrega:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>O entregador tentará realizar até 3 tentativas de entrega</li>
                <li>Será deixado um aviso de recebimento</li>
                <li>O produto ficará disponível para retirada na agência por até 7 dias</li>
                <li>Após esse prazo, o produto retornará para nós e será necessário pagar novo frete</li>
              </ul>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
                <p className="text-yellow-900">
                  <strong>⚠️ Importante:</strong> Mantenha seu telefone atualizado para receber avisos de entrega.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Endereço de Entrega</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">8.1. Cadastro do Endereço</h3>
              <p className="text-gray-700 mb-4">
                É fundamental que o endereço de entrega esteja completo e correto. Verifique:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>CEP correto e atualizado</li>
                <li>Logradouro completo (rua, avenida, etc.)</li>
                <li>Número do endereço</li>
                <li>Complemento (apartamento, bloco, etc.)</li>
                <li>Bairro, cidade e estado</li>
                <li>Ponto de referência (opcional, mas recomendado)</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">8.2. Alteração de Endereço</h3>
              <p className="text-gray-700 mb-4">
                Alterações de endereço podem ser solicitadas apenas antes do envio do pedido. Após o envio, 
                não é possível alterar o endereço de entrega.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Produtos Especiais</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">9.1. Produtos Grandes/Pesados</h3>
              <p className="text-gray-700 mb-4">
                Produtos de grande porte ou peso podem ter:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Frete diferenciado (consulte no carrinho)</li>
                <li>Prazo de entrega estendido</li>
                <li>Entrega apenas em endereços com acesso adequado</li>
                <li>Necessidade de agendamento prévio</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">9.2. Produtos Frágeis</h3>
              <p className="text-gray-700 mb-4">
                Produtos frágeis são embalados com cuidado especial e podem ter seguro adicional. 
                Verifique na descrição do produto.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Atrasos na Entrega</h2>
              <p className="text-gray-700 mb-4">
                Em caso de atraso na entrega:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Verifique o código de rastreamento para localizar o produto</li>
                <li>Entre em contato conosco se o prazo ultrapassar 5 dias úteis do estimado</li>
                <li>Investigaremos junto à transportadora o motivo do atraso</li>
                <li>Em caso de extravio, iniciaremos processo de busca e, se necessário, reenvio</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Horários de Entrega</h2>
              <p className="text-gray-700 mb-4">
                As entregas são realizadas nos seguintes horários:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Segunda a Sexta:</strong> 8h às 18h</li>
                <li><strong>Sábados:</strong> 8h às 12h (dependendo da região)</li>
                <li><strong>Domingos e Feriados:</strong> Não há entregas</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Contato</h2>
              <p className="text-gray-700 mb-4">
                Para questões sobre entregas, entre em contato:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Agro + Construção</strong></p>
                <p className="text-gray-700 mb-2">E-mail: entrega@agroconstrucao.com.br</p>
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

export default ShippingPolicy;

