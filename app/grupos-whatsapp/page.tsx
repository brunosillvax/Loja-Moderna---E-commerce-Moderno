import { MessageCircle } from "lucide-react";

export default function WhatsAppGroupsPage() {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Grupo WhatsApp VIP Vendas</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Participe do nosso grupo exclusivo no WhatsApp e receba ofertas especiais,
            novidades e dicas sobre seus jogos favoritos!
          </p>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">💬</div>
            <h2 className="text-2xl font-bold mb-2">Grupo VIP Vendas</h2>
            <p className="text-gray-600">
              Entre no grupo e receba ofertas exclusivas, dicas e novidades sobre todos os jogos!
            </p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6 mb-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <MessageCircle className="h-8 w-8 text-green-600" />
              <h3 className="text-xl font-bold text-gray-900">Benefícios do Grupo</h3>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Ofertas exclusivas e promoções</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Novidades sobre contas e jogos</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Dicas e tutoriais</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Suporte direto com o ADM</span>
              </li>
            </ul>
          </div>

          <a
            href="https://chat.whatsapp.com/GBBmsf6XZReBIdrsIE3qS4"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
          >
            <MessageCircle className="h-6 w-6" />
            Entrar no Grupo WhatsApp
          </a>

          <p className="text-center text-sm text-gray-500 mt-4">
            🔒 Grupo seguro e moderado | ADM: 🔱Maicon🔱
          </p>
        </div>
      </div>
    </div>
  );
}
