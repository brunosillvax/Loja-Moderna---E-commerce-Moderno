"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart, Search, User, ChevronDown } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import Cart from "./Cart";
import { categories } from "@/data/categories";

const iconMap: Record<string, string> = {
  ClashOfClans: "⚔️",
  BrawlStars: "💥",
  ClashRoyale: "👑",
  EFootball: "⚽",
  CallOfDuty: "🔫",
  Wartune: "🏹",
  Game: "🎮",
  Star: "⭐",
  Crown: "👑",
  Zap: "⚡",
};

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [allCategories, setAllCategories] = useState(categories);
  const { toggleCart, getItemCount } = useCartStore();
  const itemCount = getItemCount();

  useEffect(() => {
    // Carregar categorias do localStorage também
    const loadCategories = () => {
      const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
      const deletedCategories = JSON.parse(localStorage.getItem("deletedCategories") || "[]");

      // Filtrar categorias iniciais que já foram editadas (estão no localStorage) ou deletadas
      const initialCategoryIds = new Set(adminCategories.map((c: any) => c.id));
      const deletedCategoryIds = new Set(deletedCategories);
      const filteredInitialCategories = categories.filter(
        c => !initialCategoryIds.has(c.id) && !deletedCategoryIds.has(c.id)
      );

      // Combinar: categorias iniciais não editadas/deletadas + categorias do localStorage
      setAllCategories([...filteredInitialCategories, ...adminCategories]);
    };

    loadCategories();

    // Atualizar quando o localStorage mudar
    const handleStorageChange = () => {
      loadCategories();
    };

    window.addEventListener("storage", handleStorageChange);

    // Verificar mudanças periodicamente (para mesma aba)
    const interval = setInterval(loadCategories, 1000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-modern-lg backdrop-blur-sm bg-white/95">
        {/* Top Bar */}
        <div className="gradient-primary text-white py-2.5 shadow-colored">
          <div className="container-custom">
            <div className="flex items-center justify-between text-sm animate-fade-in">
              <div className="flex items-center gap-4">
                <span className="font-semibold">💯 COMPRA 100% SEGURA 💯</span>
                <span className="hidden md:inline">🔱 VENDAS | MEDIAÇÕES | TROCAS 🔱</span>
                <span className="hidden lg:inline">🤝✅ Segurança nas suas transações</span>
              </div>
              <div className="hidden md:flex items-center gap-4">
                <span className="font-semibold">ADM: 🔱Maicon🔱</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="container-custom">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group hover-scale">
              <div className="gradient-premium flex h-10 w-10 items-center justify-center rounded-lg shadow-modern hover:shadow-modern-lg transition-all duration-300 group-hover:scale-110">
                <span className="text-xl font-bold text-white">🔱</span>
              </div>
              <span className="text-xl font-bold text-primary-800 group-hover:text-primary-900 transition-colors">
                VIP Vendas
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-gray-700 hover:text-primary-800 transition-all duration-300 font-semibold hover-lift">
                INICIO
              </Link>

              {/* Produtos Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown("produtos")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-gray-700 hover:text-primary-800 transition-all duration-300 font-semibold hover-lift">
                  PRODUTOS
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${openDropdown === "produtos" ? "rotate-180" : ""}`} />
                </button>
                {openDropdown === "produtos" && (
                  <div className="absolute top-full left-0 mt-2 w-64 rounded-xl bg-white shadow-modern-xl border border-gray-200/50 py-2 animate-scale-in-center backdrop-blur-sm">
                    {allCategories.map((category, index) => (
                      <Link
                        key={category.id}
                        href={`/categoria/${category.slug}`}
                        className="flex items-center space-x-3 px-4 py-3 hover:bg-primary-50 transition-all duration-200 rounded-lg mx-2 group"
                        style={{ animationDelay: `${index * 30}ms` }}
                      >
                        {(category as any).iconImage && (category as any).iconImage.trim() !== "" ? (
                          <img
                            src={(category as any).iconImage}
                            alt={category.name}
                            className="w-8 h-8 object-cover rounded border border-gray-200"
                            onError={(e) => {
                              // Se a imagem falhar ao carregar, esconder e mostrar emoji
                              e.currentTarget.style.display = 'none';
                              const parent = e.currentTarget.parentElement;
                              if (parent) {
                                const emoji = document.createElement('span');
                                emoji.className = 'text-2xl';
                                emoji.textContent = iconMap[category.icon] || "🎮";
                                parent.insertBefore(emoji, e.currentTarget);
                              }
                            }}
                          />
                        ) : (
                          <span className="text-2xl">
                            {iconMap[category.icon] || "🎮"}
                          </span>
                        )}
                        <span className="text-gray-700">{category.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/grupos-whatsapp" className="text-gray-700 hover:text-primary-800 transition-all duration-300 font-semibold hover-lift">
                GRUPOS WHATSAPP
              </Link>

              {/* Termos Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown("termos")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-gray-700 hover:text-primary-800 transition-all duration-300 font-semibold hover-lift">
                  TERMOS
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${openDropdown === "termos" ? "rotate-180" : ""}`} />
                </button>
                {openDropdown === "termos" && (
                  <div className="absolute top-full left-0 mt-2 w-48 rounded-xl bg-white shadow-modern-xl border border-gray-200/50 py-2 animate-scale-in-center backdrop-blur-sm">
                    <Link
                      href="/termos/garantia"
                      className="block px-4 py-3 hover:bg-primary-50 transition-all duration-200 rounded-lg mx-2 text-gray-700 hover:text-primary-800"
                    >
                      Termo - Garantia
                    </Link>
                    <Link
                      href="/termos/parcelamento"
                      className="block px-4 py-3 hover:bg-primary-50 transition-all duration-200 rounded-lg mx-2 text-gray-700 hover:text-primary-800"
                    >
                      Termo Parcelamento (PIX)
                    </Link>
                    <Link
                      href="/termos/intermediacao"
                      className="block px-4 py-3 hover:bg-primary-50 transition-all duration-200 rounded-lg mx-2 text-gray-700 hover:text-primary-800"
                    >
                      Termo Intermediação
                    </Link>
                  </div>
                )}
              </div>

              <Link href="/mediacao" className="text-gray-700 hover:text-primary-800 transition-all duration-300 font-semibold hover-lift">
                MEDIAÇÃO
              </Link>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-3">
              <button className="hidden sm:flex p-2.5 text-gray-700 hover:text-primary-800 transition-all duration-300 rounded-lg hover:bg-gray-100 hover-scale">
                <Search className="h-5 w-5" />
              </button>
              <button className="hidden sm:flex p-2.5 text-gray-700 hover:text-primary-800 transition-all duration-300 rounded-lg hover:bg-gray-100 hover-scale">
                <User className="h-5 w-5" />
              </button>
              <button
                onClick={toggleCart}
                className="relative p-2.5 text-gray-700 hover:text-primary-800 transition-all duration-300 rounded-lg hover:bg-gray-100 hover-scale"
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent-600 text-xs font-bold text-white shadow-modern animate-scale-in-center">
                    {itemCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2.5 text-gray-700 rounded-lg hover:bg-gray-100 transition-all duration-300"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="border-t border-gray-200 py-4 md:hidden animate-slide-down">
              <nav className="flex flex-col space-y-2">
                <Link
                  href="/"
                  className="px-4 py-3 text-gray-700 hover:bg-primary-50 rounded-lg transition-all duration-200 font-semibold hover:text-primary-800"
                  onClick={() => setIsMenuOpen(false)}
                >
                  INICIO
                </Link>
                <Link
                  href="/produtos"
                  className="px-4 py-3 text-gray-700 hover:bg-primary-50 rounded-lg transition-all duration-200 font-semibold hover:text-primary-800"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Produtos
                </Link>
                <Link
                  href="/mediacao"
                  className="px-4 py-3 text-gray-700 hover:bg-primary-50 rounded-lg transition-all duration-200 font-semibold hover:text-primary-800"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Mediação
                </Link>
                <Link
                  href="/grupos-whatsapp"
                  className="px-4 py-3 text-gray-700 hover:bg-primary-50 rounded-lg transition-all duration-200 font-semibold hover:text-primary-800"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Grupos WhatsApp
                </Link>
                <Link
                  href="/termos/garantia"
                  className="px-4 py-3 text-gray-700 hover:bg-primary-50 rounded-lg transition-all duration-200 font-semibold hover:text-primary-800"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Termos
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>
      <Cart />
    </>
  );
}
