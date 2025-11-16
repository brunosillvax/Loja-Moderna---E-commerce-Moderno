"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Edit, Trash2, ArrowLeft, Folder } from "lucide-react";
import { categories } from "@/data/categories";
import ConfirmModal from "@/components/ConfirmModal";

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

export default function GerenciarCategorias() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [categoriasList, setCategoriasList] = useState(categories);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    categoryId: string | null;
  }>({ isOpen: false, categoryId: null });

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    if (auth !== "true") {
      router.push("/admin/login");
    } else {
      setIsAuthenticated(true);
      // Carregar categorias do localStorage também
      const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
      const deletedCategories = JSON.parse(localStorage.getItem("deletedCategories") || "[]");

      // Filtrar categorias iniciais que já foram editadas (estão no localStorage) ou deletadas
      const initialCategoryIds = new Set(adminCategories.map((c: any) => c.id));
      const deletedCategoryIds = new Set(deletedCategories);
      const filteredInitialCategories = categories.filter(
        c => !initialCategoryIds.has(c.id) && !deletedCategoryIds.has(c.id)
      );

      // Combinar: categorias iniciais não editadas/deletadas + categorias do localStorage
      setCategoriasList([...filteredInitialCategories, ...adminCategories]);
    }
  }, [router]);

  const handleDeleteClick = (id: string) => {
    setConfirmModal({ isOpen: true, categoryId: id });
  };

  const handleDeleteConfirm = () => {
    if (!confirmModal.categoryId) return;

    const id = confirmModal.categoryId;
    // Verificar se é categoria do localStorage ou dos dados iniciais
    const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
    const isAdminCategory = adminCategories.some((c: any) => c.id === id);

    if (isAdminCategory) {
      // Remover do localStorage se for categoria do admin
      const updated = adminCategories.filter((c: any) => c.id !== id);
      localStorage.setItem("adminCategories", JSON.stringify(updated));
    } else {
      // Se for categoria inicial, adicionar à lista de deletadas
      const deletedCategories = JSON.parse(localStorage.getItem("deletedCategories") || "[]");
      if (!deletedCategories.includes(id)) {
        deletedCategories.push(id);
        localStorage.setItem("deletedCategories", JSON.stringify(deletedCategories));
      }
    }

    // Atualizar lista local
    setCategoriasList(categoriasList.filter((c) => c.id !== id));
    setConfirmModal({ isOpen: false, categoryId: null });

    // Forçar atualização em outras abas
    window.dispatchEvent(new Event("storage"));
  };

  const handleDeleteCancel = () => {
    setConfirmModal({ isOpen: false, categoryId: null });
  };

  if (!isAuthenticated) return null;

  return (
    <>
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Excluir Categoria"
        message="Tem certeza que deseja excluir esta categoria? Esta ação não pode ser desfeita."
        confirmText="Excluir"
        cancelText="Cancelar"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        type="danger"
      />
      <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/admin/dashboard"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-800"
          >
            <ArrowLeft className="h-5 w-5" />
            Voltar
          </Link>
          <Link
            href="/admin/categorias/nova"
            className="gradient-premium text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Nova Categoria
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <Folder className="h-8 w-8" />
            Gerenciar Categorias
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoriasList.map((categoria) => (
              <div
                key={categoria.id}
                className="border-2 border-gray-200 rounded-xl p-6 hover:border-primary-300 transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-5xl">
                    {(categoria as any).iconImage && (categoria as any).iconImage.trim() !== "" ? (
                      <img
                        src={(categoria as any).iconImage}
                        alt={categoria.name}
                        className="w-16 h-16 object-cover rounded-lg border-2 border-gray-200 shadow-md"
                        onError={(e) => {
                          // Se a imagem falhar ao carregar, mostrar emoji
                          e.currentTarget.style.display = 'none';
                          const parent = e.currentTarget.parentElement;
                          if (parent) {
                            parent.textContent = iconMap[categoria.icon as string] || "📦";
                          }
                        }}
                      />
                    ) : (
                      iconMap[categoria.icon as string] || "📦"
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/categorias/editar/${categoria.id}`}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    >
                      <Edit className="h-5 w-5" />
                    </Link>
                    <button
                      onClick={() => handleDeleteClick(categoria.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">{categoria.name}</h3>
                <p className="text-sm text-gray-500">Slug: {categoria.slug}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
