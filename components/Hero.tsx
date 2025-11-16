"use client";

import { ArrowRight, Sparkles, Shield, CreditCard } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden gradient-dark text-white">
      <div className="absolute inset-0 bg-black/10" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-transparent to-accent-900/20" />
      <div className="container-custom relative py-20 md:py-32">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4 animate-fade-in-up">
            <Sparkles className="h-6 w-6 animate-float" />
            <span className="text-sm font-semibold uppercase tracking-wide text-white/90">
              Loja Especializada em Contas de Jogos
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            🔱 VIP 🔱Vendas | Mediações | Trocas 🔱
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Estamos aqui para proporcionar segurança as suas vendas, compras e trocas 🤝✅
            <br />
            <span className="text-lg">⚠️ Sempre compre usando ADM do grupo para evitar golpes</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Link
              href="/produtos"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary-800 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-modern-lg hover:shadow-modern-xl hover:-translate-y-1 hover-scale"
            >
              Ver Contas Disponíveis
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/mediacao"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/80 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm shadow-modern hover:shadow-modern-lg hover:-translate-y-1"
            >
              Ver Mediação
            </Link>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/20 shadow-modern hover:bg-white/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-modern-lg animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <div className="p-2 bg-white/20 rounded-lg">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <div className="font-semibold text-lg">90 Dias</div>
                <div className="text-sm text-white/80">de Garantia</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/20 shadow-modern hover:bg-white/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-modern-lg animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              <div className="p-2 bg-white/20 rounded-lg">
                <CreditCard className="h-6 w-6" />
              </div>
              <div>
                <div className="font-semibold text-lg">Parcelamento</div>
                <div className="text-sm text-white/80">no PIX</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/20 shadow-modern hover:bg-white/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-modern-lg animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
              <div className="p-2 bg-white/20 rounded-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <div className="font-semibold text-lg">100% Seguro</div>
                <div className="text-sm text-white/80">Compra Protegida</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 to-transparent" />
    </section>
  );
}
