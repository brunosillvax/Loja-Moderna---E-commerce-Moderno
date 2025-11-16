"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Edit, Trash2, ArrowLeft, Package, ExternalLink } from "lucide-react";
import { products } from "@/data/products";
import ConfirmModal from "@/components/ConfirmModal";

export default function GerenciarProdutos() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [produtosList, setProdutosList] = useState(products);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    productId: string | null;
  }>({ isOpen: false, productId: null });

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    if (auth !== "true") {
      router.push("/admin/login");
    } else {
      setIsAuthenticated(true);
      // Carregar produtos do localStorage também
      const adminProducts = JSON.parse(localStorage.getItem("adminProducts") || "[]");
      const deletedProducts = JSON.parse(localStorage.getItem("deletedProducts") || "[]");

      // Filtrar produtos deletados
      const deletedProductIds = new Set(deletedProducts);
      const filteredProducts = products.filter(p => !deletedProductIds.has(p.id));

      setProdutosList([...filteredProducts, ...adminProducts]);
    }
  }, [router]);

  const handleDeleteClick = (id: string) => {
    setConfirmModal({ isOpen: true, productId: id });
  };

  const handleDeleteConfirm = () => {
    if (!confirmModal.productId) return;

    const id = confirmModal.productId;
    // Verificar se é produto do localStorage ou dos dados iniciais
    const adminProducts = JSON.parse(localStorage.getItem("adminProducts") || "[]");
    const isAdminProduct = adminProducts.some((p: any) => p.id === id);

    if (isAdminProduct) {
      // Remover do localStorage se for produto do admin
      const updated = adminProducts.filter((p: any) => p.id !== id);
      localStorage.setItem("adminProducts", JSON.stringify(updated));
    } else {
      // Se for produto inicial, adicionar à lista de deletados
      const deletedProducts = JSON.parse(localStorage.getItem("deletedProducts") || "[]");
      if (!deletedProducts.includes(id)) {
        deletedProducts.push(id);
        localStorage.setItem("deletedProducts", JSON.stringify(deletedProducts));
      }
    }

    // Atualizar lista local
    setProdutosList(produtosList.filter((p) => p.id !== id));
    setConfirmModal({ isOpen: false, productId: null });

    // Forçar atualização em outras abas
    window.dispatchEvent(new Event("storage"));
  };

  const handleDeleteCancel = () => {
    setConfirmModal({ isOpen: false, productId: null });
  };

  if (!isAuthenticated) return null;

  return (
    <>
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Excluir Produto"
        message="Tem certeza que deseja excluir este produto? Esta ação não pode ser desfeita."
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
            href="/admin/produtos/novo"
            className="gradient-premium text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Novo Produto
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <Package className="h-8 w-8" />
            Gerenciar Produtos
          </h1>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Produto</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Preço</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Categoria</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Ações</th>
                </tr>
              </thead>
              <tbody>
                {produtosList.map((produto) => (
                  <tr key={produto.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="font-semibold text-gray-900">{produto.name}</div>
                      <div className="text-sm text-gray-500 line-clamp-1">{produto.description}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-semibold text-primary-800">
                        R$ {produto.price.toFixed(2)}
                      </div>
                      {produto.originalPrice && (
                        <div className="text-sm text-gray-400 line-through">
                          R$ {produto.originalPrice.toFixed(2)}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4 text-gray-600">{produto.category}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        produto.inStock
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {produto.inStock ? "Em Estoque" : "Sem Estoque"}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/produto/${produto.id}`}
                          target="_blank"
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                          title="Ver anúncio do produto"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </Link>
                        <Link
                          href={`/admin/produtos/editar/${produto.id}`}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        >
                          <Edit className="h-5 w-5" />
                        </Link>
                    <button
                      onClick={() => handleDeleteClick(produto.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
