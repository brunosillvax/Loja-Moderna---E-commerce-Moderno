import { Shield, CheckCircle, Clock } from "lucide-react";

export default function GarantiaPage() {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container-custom max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Termo de Garantia</h1>

        <div className="bg-white rounded-xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="h-8 w-8 text-primary-600" />
            <h2 className="text-2xl font-bold">Garantia de 90 Dias</h2>
          </div>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">1. Cobertura da Garantia</h3>
            <p className="text-gray-700">
              Todas as contas vendidas possuem garantia de 90 dias contra recuperação de conta,
              banimento injusto ou problemas técnicos que impeçam o acesso à conta.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">2. O que está coberto</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Recuperação de conta pelo vendedor original</li>
              <li>Banimento injusto (não relacionado a uso de cheats/hacks)</li>
              <li>Problemas técnicos que impeçam o acesso</li>
              <li>Conta bloqueada sem motivo justo</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">3. O que NÃO está coberto</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Uso de cheats, hacks ou modificações não autorizadas</li>
              <li>Compartilhamento de conta com terceiros</li>
              <li>Violação dos termos de serviço do jogo</li>
              <li>Perda de progresso por decisão do jogador</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">4. Como acionar a garantia</h3>
            <p className="text-gray-700">
              Entre em contato conosco através do WhatsApp ou e-mail dentro do prazo de 90 dias
              após a compra. Forneça comprovante de compra e detalhes do problema.
            </p>
          </section>

          <div className="bg-primary-50 border-l-4 border-primary-600 p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>Importante:</strong> A garantia é válida apenas para o comprador original
              e não pode ser transferida.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

