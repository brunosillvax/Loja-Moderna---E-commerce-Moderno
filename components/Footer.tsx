import Link from "next/link";
import { Facebook, Instagram, Mail, Phone, MapPin, Shield, CheckCircle, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Security Badges Section */}
      <div className="bg-gray-50 py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
            {/* Segurança e Qualidade */}
            <div className="animate-fade-in-up">
              <h3 className="font-bold text-gray-900 mb-5 text-center md:text-left text-lg">
                Segurança e Qualidade
              </h3>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-lg border border-gray-200 shadow-modern hover:shadow-modern-md transition-all duration-300 hover:-translate-y-0.5">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-semibold">Norton SECURED</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-lg border border-gray-200 shadow-modern hover:shadow-modern-md transition-all duration-300 hover:-translate-y-0.5">
                  <span className="text-sm font-semibold">Reclame AQUI</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-lg border border-gray-200 shadow-modern hover:shadow-modern-md transition-all duration-300 hover:-translate-y-0.5">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-semibold">Google Site Seguro</span>
                </div>
              </div>
            </div>

            {/* Formas de Pagamento */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <h3 className="font-bold text-gray-900 mb-5 text-center md:text-left text-lg">
                Nós aceitamos
              </h3>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <div className="bg-white px-4 py-2.5 rounded-lg border border-gray-200 text-xs font-semibold text-red-600 shadow-modern hover:shadow-modern-md transition-all duration-300 hover:-translate-y-0.5">
                  Mastercard
                </div>
                <div className="bg-white px-4 py-2.5 rounded-lg border border-gray-200 text-xs font-semibold text-blue-600 shadow-modern hover:shadow-modern-md transition-all duration-300 hover:-translate-y-0.5">
                  Visa
                </div>
                <div className="bg-white px-4 py-2.5 rounded-lg border border-gray-200 text-xs font-semibold shadow-modern hover:shadow-modern-md transition-all duration-300 hover:-translate-y-0.5">
                  Elo
                </div>
                <div className="bg-white px-4 py-2.5 rounded-lg border border-gray-200 text-xs font-semibold text-red-600 shadow-modern hover:shadow-modern-md transition-all duration-300 hover:-translate-y-0.5">
                  Hipercard
                </div>
                <div className="bg-white px-4 py-2.5 rounded-lg border border-gray-200 text-xs font-semibold text-blue-600 shadow-modern hover:shadow-modern-md transition-all duration-300 hover:-translate-y-0.5">
                  AMEX
                </div>
                <div className="bg-white px-4 py-2.5 rounded-lg border border-gray-200 text-xs font-semibold text-blue-600 shadow-modern hover:shadow-modern-md transition-all duration-300 hover:-translate-y-0.5">
                  Diners
                </div>
              </div>
            </div>

            {/* Precisa de ajuda? */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <h3 className="font-bold text-gray-900 mb-5 text-center md:text-left text-lg">
                Precisa de ajuda?
              </h3>
              <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-5 space-y-4 border border-primary-100 shadow-modern">
                <div className="flex items-center gap-3">
                  <div className="bg-primary-600 text-white rounded-full p-2">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">ADM:</p>
                    <a
                      href="https://wa.me/5567998512034"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-700 hover:text-primary-800 font-bold text-base hover:underline flex items-center gap-1"
                    >
                      🔱Maicon🔱
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-green-500 text-white rounded-full p-2">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">📲</p>
                    <a
                      href="https://chat.whatsapp.com/GBBmsf6XZReBIdrsIE3qS4"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-700 hover:text-primary-800 font-semibold text-sm hover:underline"
                    >
                      Link do Grupo
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-pink-500 text-white rounded-full p-2">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">📱</p>
                    <a
                      href="https://www.instagram.com/maiconvendas_coc_?igsh=bjBwNWhzcTN4ZnY2&utm_source=qr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-700 hover:text-primary-800 font-semibold text-sm hover:underline"
                    >
                      @maiconvendas_coc_
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-gray-900 text-gray-300 py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Sobre */}
            <div className="animate-fade-in-up">
              <h3 className="text-white font-bold text-lg mb-5">Sobre Nós</h3>
              <p className="text-sm mb-5 leading-relaxed text-gray-400">
                Loja especializada em compra, venda e intermediação de contas de jogos.
                Compra 100% segura com garantia.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-primary-400 transition-all duration-300 hover:scale-110 p-2 rounded-lg hover:bg-white/10">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="hover:text-primary-400 transition-all duration-300 hover:scale-110 p-2 rounded-lg hover:bg-white/10">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Links Rápidos */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <h3 className="text-white font-bold text-lg mb-5">Links Rápidos</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/" className="hover:text-primary-400 transition-all duration-300 inline-block hover:translate-x-1 text-gray-400">
                    INICIO
                  </Link>
                </li>
                <li>
                  <Link href="/produtos" className="hover:text-primary-400 transition-all duration-300 inline-block hover:translate-x-1 text-gray-400">
                    Produtos
                  </Link>
                </li>
                <li>
                  <Link href="/grupos-whatsapp" className="hover:text-primary-400 transition-all duration-300 inline-block hover:translate-x-1 text-gray-400">
                    Grupos WhatsApp
                  </Link>
                </li>
              </ul>
            </div>

            {/* Termos */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <h3 className="text-white font-bold text-lg mb-5">Termos</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/termos/garantia" className="hover:text-primary-400 transition-all duration-300 inline-block hover:translate-x-1 text-gray-400">
                    Termo - Garantia
                  </Link>
                </li>
                <li>
                  <Link href="/termos/parcelamento" className="hover:text-primary-400 transition-all duration-300 inline-block hover:translate-x-1 text-gray-400">
                    Termo Parcelamento (PIX)
                  </Link>
                </li>
                <li>
                  <Link href="/termos/intermediacao" className="hover:text-primary-400 transition-all duration-300 inline-block hover:translate-x-1 text-gray-400">
                    Termo Intermediação
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contato */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <h3 className="text-white font-bold text-lg mb-5">Contato</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2 text-gray-400 hover:text-primary-400 transition-colors duration-300">
                  <Phone className="h-4 w-4" />
                  <span>(61) 9999-9999</span>
                </li>
                <li className="flex items-center gap-2 text-gray-400 hover:text-primary-400 transition-colors duration-300">
                  <Mail className="h-4 w-4" />
                  <span>contato@lojadecontas.com</span>
                </li>
                <li className="flex items-start gap-2 text-gray-400 hover:text-primary-400 transition-colors duration-300">
                  <MapPin className="h-4 w-4 mt-1" />
                  <span>Brasília, DF - Brasil</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-10 text-center text-sm animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <p className="text-white font-semibold">© 2024 🔱 VIP 🔱Vendas | Mediações | Trocas 🔱</p>
            <p className="mt-3 text-gray-400">
              Estamos aqui para proporcionar segurança as suas vendas, compras e trocas 🤝✅
            </p>
            <p className="mt-3 text-gray-400">ADM: 🔱Maicon🔱</p>
            <p className="mt-3 text-xs text-gray-500">
              ⚠️ Sempre compre usando ADM do grupo para evitar golpes
            </p>
            <Link
              href="/admin/login"
              className="mt-5 inline-block text-xs text-gray-500 hover:text-primary-400 transition-all duration-300 hover:underline"
            >
              Área Administrativa
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
