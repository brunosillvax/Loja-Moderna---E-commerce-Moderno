"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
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

export default function CategoryMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [allCategories, setAllCategories] = useState(categories);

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
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition">
        <span>Categorias</span>
        <ChevronDown className="h-4 w-4" />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 rounded-lg bg-white shadow-xl border border-gray-200 py-2 animate-fade-in">
          {allCategories.map((category) => (
            <Link
              key={category.id}
              href={`/categoria/${category.slug}`}
              className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition"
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
                <span className="text-2xl">{iconMap[category.icon] || "🎮"}</span>
              )}
              <span className="text-gray-700">{category.name}</span>
            </Link>
          ))}
        </div>
        )}
    </div>
  );
}
