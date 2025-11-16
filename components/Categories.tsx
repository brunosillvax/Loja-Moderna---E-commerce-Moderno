"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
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

export default function Categories() {
  const [allCategories, setAllCategories] = useState(categories);

  useEffect(() => {
    // Carregar categorias do localStorage também
    const loadCategories = () => {
      try {
        const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
        const deletedCategories = JSON.parse(localStorage.getItem("deletedCategories") || "[]");

        // Filtrar categorias iniciais que já foram editadas (estão no localStorage) ou deletadas
        const initialCategoryIds = new Set(adminCategories.map((c: any) => c.id));
        const deletedCategoryIds = new Set(deletedCategories);
        const filteredInitialCategories = categories.filter(
          c => !initialCategoryIds.has(c.id) && !deletedCategoryIds.has(c.id)
        );

        // Combinar: categorias iniciais não editadas/deletadas + categorias do localStorage
        const merged = [...filteredInitialCategories, ...adminCategories];
        setAllCategories(merged);
        console.log("📦 Categorias carregadas:", merged.length);
        console.log("📦 Categorias do localStorage:", adminCategories);
        merged.forEach((cat) => {
          if ((cat as any).iconImage) {
            console.log(`✅ ${cat.name} tem iconImage:`, (cat as any).iconImage.substring(0, 50) + "...");
          } else {
            console.log(`❌ ${cat.name} NÃO tem iconImage`);
          }
        });
      } catch (error) {
        console.error("❌ Erro ao carregar categorias:", error);
      }
    };

    loadCategories();

    // Atualizar quando o localStorage mudar
    const handleStorageChange = () => {
      loadCategories();
    };

    window.addEventListener("storage", handleStorageChange);

    // Verificar mudanças periodicamente (para mesma aba)
    const interval = setInterval(loadCategories, 500);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <h2 className="text-3xl font-bold text-center mb-12 text-primary-900">CATEGORIAS</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {allCategories.map((category, index) => (
            <Link
              key={category.id}
              href={`/categoria/${category.slug}`}
              className="card-hover flex flex-col items-center p-6 bg-gray-50 rounded-xl border-2 border-transparent hover:border-primary-300 hover:bg-white shadow-modern hover:shadow-modern-lg group animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {(() => {
                const iconImg = (category as any).iconImage;
                const hasIconImage = iconImg && typeof iconImg === 'string' && iconImg.trim() !== "";

                if (hasIconImage) {
                  return (
                    <div className="w-16 h-16 mb-3 rounded-full overflow-hidden border-2 border-gray-200 shadow-modern group-hover:border-primary-400 group-hover:shadow-modern-lg transition-all duration-300 group-hover:scale-110">
                      <img
                        src={iconImg}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        onError={(e) => {
                          console.error(`❌ Erro ao carregar imagem de ${category.name}`);
                          // Se a imagem falhar ao carregar, esconder e mostrar emoji
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = `<span class="text-6xl mb-3 transition-transform duration-300 group-hover:scale-110">${iconMap[category.icon] || "🎮"}</span>`;
                        }}
                        onLoad={() => {
                          console.log(`✅ Imagem carregada: ${category.name}`);
                        }}
                      />
                    </div>
                  );
                }
                return <span className="text-6xl mb-3 transition-transform duration-300 group-hover:scale-110 block">{iconMap[category.icon] || "🎮"}</span>;
              })()}
              <span className="text-center font-semibold text-gray-800 text-sm group-hover:text-primary-700 transition-colors duration-300">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
