import { Shield, DollarSign, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";

export default function MediacaoPage() {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">🔱 Mediação de Contas 🔱</h1>
          <p className="text-xl text-gray-700">
            Estamos aqui para proporcionar segurança as suas vendas, compras e trocas 🤝✅
          </p>
          <p className="mt-4 text-red-600 font-semibold">
            ⚠️ Sempre compre usando ADM do grupo para evitar golpes
          </p>
        </div>

        {/* ADM Info */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8 border-2 border-primary-500">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary-600" />
            ADM do Grupo
          </h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔱</span>
              <div>
                <p className="font-bold text-lg">Maicon</p>
                <p className="text-sm text-gray-600">Administrador Oficial</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <a
                href="https://wa.me/5567998512034"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition text-center"
              >
                WhatsApp ADM
              </a>
              <a
                href="https://chat.whatsapp.com/GBBmsf6XZReBIdrsIE3qS4"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 gradient-premium hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition text-center shadow-md"
              >
                Link do Grupo
              </a>
            </div>
            <div className="mt-4">
              <a
                href="https://wa.me/c/556798512034"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold transition text-center"
              >
                📱 Estoque de Contas do ADM - Ver Catálogo
              </a>
            </div>
          </div>
        </div>

        {/* Tabela de Preços */}
        <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <DollarSign className="h-6 w-6 text-primary-600" />
            Tabela de Preços de Mediação (MED)
          </h2>

          <div className="space-y-4">
            <div className="border-l-4 border-primary-600 pl-4 py-2 bg-slate-100 rounded">
              <p className="font-semibold">Contas de R$ 0 a R$ 95</p>
              <p className="text-gray-700">MED: R$ 10,00</p>
            </div>
            <div className="border-l-4 border-primary-600 pl-4 py-2 bg-slate-100 rounded">
              <p className="font-semibold">Contas de R$ 100 a R$ 195</p>
              <p className="text-gray-700">MED: R$ 20,00</p>
            </div>
            <div className="border-l-4 border-primary-600 pl-4 py-2 bg-slate-100 rounded">
              <p className="font-semibold">Contas de R$ 200 a R$ 295</p>
              <p className="text-gray-700">MED: R$ 30,00</p>
            </div>
            <div className="border-l-4 border-primary-600 pl-4 py-2 bg-slate-100 rounded">
              <p className="font-semibold">Contas de R$ 300 a R$ 395</p>
              <p className="text-gray-700">MED: R$ 40,00</p>
            </div>
            <div className="border-l-4 border-primary-600 pl-4 py-2 bg-slate-100 rounded">
              <p className="font-semibold">Contas de R$ 400 a R$ 495</p>
              <p className="text-gray-700">MED: R$ 50,00</p>
            </div>
            <div className="border-l-4 border-accent-600 pl-4 py-2 bg-purple-50 rounded">
              <p className="font-semibold">Contas de R$ 500+</p>
              <p className="text-gray-700">MED: 10% do valor da compra</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Método 20:</strong> Opcional (consulte o ADM)
            </p>
          </div>
        </div>

        {/* Trocas */}
        <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
          <h2 className="text-2xl font-bold mb-6">Trocas</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-green-600 pl-4 py-2 bg-green-50 rounded">
              <p className="font-semibold">Troca Simples</p>
              <p className="text-gray-700">MED: R$ 35,00</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4 py-2 bg-blue-50 rounded">
              <p className="font-semibold">Troca com Volta</p>
              <p className="text-gray-700">MED: R$ 40,00</p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>⚠️ Importante:</strong> O valor da MED será cobrado a partir da criação do grupo.
              Em caso de desistência não haverá reembolso.
            </p>
          </div>
        </div>

        {/* Regras */}
        <div className="bg-white rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Regras do Grupo</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Permitido */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-green-600">
                <CheckCircle className="h-6 w-6" />
                Permitido ✅
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Divulgar no máximo 5 prints</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Vendas de Contas | Clash | Trocas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>MED com ADM do GP</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Recrutamento</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Anúncio de jogos</span>
                </li>
              </ul>
            </div>

            {/* Proibido */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-red-600">
                <XCircle className="h-6 w-6" />
                Proibido ❌ (Sujeito a ban)
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Free Fire</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Jogos com login Facebook</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Links de outros GP</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Referências de pessoas que não seja ADM</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Dar palpite no valor de conta alheia</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Anúncio e venda de Ouro da Capital</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Recusar MED ou fazer sem</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Vendas de HACKS, CC, MODS</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Rifas / Sorteios</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Denúncias/Provas no PV</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>Conversas paralelas (só anúncios no chat)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Instagram */}
        <div className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white text-center">
          <h3 className="text-xl font-bold mb-2">🌎 Instagram Oficial</h3>
          <p className="mb-4">@maiconvendas_coc_</p>
          <a
            href="https://www.instagram.com/maiconvendas_coc_?igsh=bjBwNWhzcTN4ZnY2&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Seguir no Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
