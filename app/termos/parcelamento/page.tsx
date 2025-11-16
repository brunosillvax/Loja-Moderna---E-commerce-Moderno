import { CreditCard, DollarSign, Calendar } from "lucide-react";

export default function ParcelamentoPage() {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container-custom max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Termo de Parcelamento (PIX)</h1>

        <div className="bg-white rounded-xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <CreditCard className="h-8 w-8 text-primary-600" />
            <h2 className="text-2xl font-bold">Parcelamento no PIX</h2>
          </div>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">1. Como funciona</h3>
            <p className="text-gray-700">
              Oferecemos a opção de parcelamento no PIX, permitindo que você divida o valor
              da compra em até 12x sem juros, através de transferências PIX mensais.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">2. Condições</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Parcelamento disponível para compras acima de R$ 200,00</li>
              <li>Até 12x sem juros</li>
              <li>Primeira parcela deve ser paga no ato da compra</li>
              <li>Demais parcelas com vencimento mensal</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">3. Processo</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Selecione o produto desejado</li>
              <li>Escolha a opção "Parcelamento no PIX"</li>
              <li>Defina o número de parcelas (até 12x)</li>
              <li>Efetue o pagamento da primeira parcela</li>
              <li>Receba a conta após confirmação do pagamento</li>
              <li>Pague as demais parcelas mensalmente</li>
            </ol>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">4. Atraso no pagamento</h3>
            <p className="text-gray-700">
              Em caso de atraso no pagamento de parcelas, a conta poderá ser bloqueada até
              a regularização. Após 30 dias de atraso, a garantia pode ser cancelada.
            </p>
          </section>

          <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>Vantagem:</strong> Parcele sem juros e aproveite sua conta enquanto paga!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

