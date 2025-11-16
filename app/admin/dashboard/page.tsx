"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Package,
  Folder,
  Plus,
  Edit,
  Trash2,
  LogOut,
  ShoppingBag,
  TrendingUp,
  Users
} from "lucide-react";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [productsCount, setProductsCount] = useState(0);
  const [categoriesCount, setCategoriesCount] = useState(0);

  useEffect(() => {
    // Verificar autenticação
    const auth = localStorage.getItem("adminAuth");
    if (auth !== "true") {
      router.push("/admin/login");
    } else {
      setIsAuthenticated(true);
      // Carregar contadores
      setProductsCount(products.length);
      setCategoriesCount(categories.length);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    router.push("/admin/login");
  };

  const handleClearDeleted = () => {
    if (confirm("Tem certeza que deseja limpar as listas de categorias e produtos deletados? Isso permitirá que você delete novamente os itens que foram removidos antes da correção.")) {
      localStorage.removeItem("deletedCategories");
      localStorage.removeItem("deletedProducts");
      window.dispatchEvent(new Event("storage"));
      alert("Listas de deletados limpas com sucesso! Agora você pode deletar novamente as categorias/produtos que deseja remover.");
      window.location.reload();
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Painel Administrativo</h1>
              <p className="text-sm text-gray-600">Gerenciamento do site</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut className="h-5 w-5" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <div className="container-custom py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total de Produtos</p>
                <p className="text-3xl font-bold text-primary-800">{productsCount}</p>
              </div>
              <div className="gradient-premium p-4 rounded-full">
                <Package className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Categorias</p>
                <p className="text-3xl font-bold text-primary-800">{categoriesCount}</p>
              </div>
              <div className="gradient-premium p-4 rounded-full">
                <Folder className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Vendas</p>
                <p className="text-3xl font-bold text-primary-800">-</p>
              </div>
              <div className="gradient-premium p-4 rounded-full">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Gerenciar Produtos */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="gradient-premium p-3 rounded-lg">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Produtos</h2>
            </div>
            <p className="text-gray-600 mb-4">
              Gerencie todos os produtos do site. Adicione, edite ou remova produtos.
            </p>
            <div className="flex gap-3">
              <Link
                href="/admin/produtos/novo"
                className="flex-1 gradient-premium text-white px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition text-center flex items-center justify-center gap-2"
              >
                <Plus className="h-5 w-5" />
                Novo Produto
              </Link>
              <Link
                href="/admin/produtos"
                className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition text-center flex items-center justify-center gap-2"
              >
                <Edit className="h-5 w-5" />
                Gerenciar
              </Link>
            </div>
          </div>

          {/* Gerenciar Categorias */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="gradient-premium p-3 rounded-lg">
                <Folder className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Categorias</h2>
            </div>
            <p className="text-gray-600 mb-4">
              Gerencie as categorias de produtos. Adicione novas categorias com ícones.
            </p>
            <div className="flex gap-3">
              <Link
                href="/admin/categorias/nova"
                className="flex-1 gradient-premium text-white px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition text-center flex items-center justify-center gap-2"
              >
                <Plus className="h-5 w-5" />
                Nova Categoria
              </Link>
              <Link
                href="/admin/categorias"
                className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition text-center flex items-center justify-center gap-2"
              >
                <Edit className="h-5 w-5" />
                Gerenciar
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Ações Rápidas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/admin/produtos/novo"
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition text-center"
            >
              <Plus className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="font-semibold text-gray-700">Adicionar Produto</p>
            </Link>
            <Link
              href="/admin/categorias/nova"
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition text-center"
            >
              <Plus className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="font-semibold text-gray-700">Adicionar Categoria</p>
            </Link>
            <Link
              href="/"
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition text-center"
            >
              <Package className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="font-semibold text-gray-700">Ver Site</p>
            </Link>
          </div>
        </div>

        {/* Ferramentas de Manutenção */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mt-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Ferramentas de Manutenção</h2>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-yellow-800">
              <strong>⚠️ Importante:</strong> Se você deletou categorias ou produtos antes da correção do sistema,
              eles ainda podem aparecer no site. Use o botão abaixo para limpar as listas de deletados e depois
              delete novamente os itens que deseja remover.
            </p>
          </div>
          <button
            onClick={handleClearDeleted}
            className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg font-semibold hover:bg-yellow-700 transition"
          >
            <Trash2 className="h-5 w-5" />
            Limpar Listas de Deletados
          </button>
        </div>
      </div>
    </div>
  );
}
