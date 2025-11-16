import { Users, Shield, FileCheck } from "lucide-react";

export default function IntermediacaoPage() {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container-custom max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Termo de Intermediação</h1>

        <div className="bg-white rounded-xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <Users className="h-8 w-8 text-primary-600" />
            <h2 className="text-2xl font-bold">Serviço de Intermediação</h2>
          </div>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">1. O que é intermediação</h3>
            <p className="text-gray-700">
              Oferecemos serviço de intermediação para compra e venda de contas de jogos,
              garantindo segurança tanto para compradores quanto para vendedores.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">2. Como funciona</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Vendedor cadastra a conta em nossa plataforma</li>
              <li>Nossa equipe verifica a autenticidade da conta</li>
              <li>Comprador realiza a compra através de nosso sistema seguro</li>
              <li>Valor fica em garantia até confirmação da entrega</li>
              <li>Após confirmação, o pagamento é liberado ao vendedor</li>
            </ol>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">3. Taxa de intermediação</h3>
            <p className="text-gray-700">
              Cobramos uma taxa de intermediação de 10% sobre o valor da venda,
              que garante segurança e suporte durante todo o processo.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">4. Garantias</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Segurança na transação</li>
              <li>Verificação da conta antes da venda</li>
              <li>Suporte durante todo o processo</li>
              <li>Medição de conflitos se necessário</li>
            </ul>
          </section>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>Importante:</strong> A intermediação garante que você receba exatamente
              o que foi anunciado, com total segurança.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

