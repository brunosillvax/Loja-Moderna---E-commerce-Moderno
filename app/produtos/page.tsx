"use client";

import { useState, useEffect } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Filter, Grid, List } from "lucide-react";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [allProducts, setAllProducts] = useState(products);

  useEffect(() => {
    // Carregar produtos do localStorage também
    const loadProducts = () => {
      const adminProducts = JSON.parse(localStorage.getItem("adminProducts") || "[]");
      const deletedProducts = JSON.parse(localStorage.getItem("deletedProducts") || "[]");

      // Filtrar produtos deletados
      const deletedProductIds = new Set(deletedProducts);
      const filteredProducts = products.filter(p => !deletedProductIds.has(p.id));

      setAllProducts([...filteredProducts, ...adminProducts]);
    };

    loadProducts();

    // Atualizar quando o localStorage mudar
    const handleStorageChange = () => {
      loadProducts();
    };

    window.addEventListener("storage", handleStorageChange);
    const interval = setInterval(loadProducts, 500);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const filteredProducts =
    selectedCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  const categories = Array.from(new Set(allProducts.map((p) => p.category)));

  return (
    <div className="py-10 bg-gray-50 min-h-screen">
      <div className="container-custom">
        <h1 className="text-4xl font-bold mb-10 text-primary-900 animate-fade-in-up">Todos os Produtos</h1>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-5 mb-10 items-center justify-between animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3 flex-wrap">
            <Filter className="h-5 w-5 text-gray-600" />
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
                selectedCategory === "all"
                  ? "gradient-premium text-white shadow-modern-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-100 shadow-modern hover:shadow-modern-md hover:-translate-y-0.5"
              }`}
            >
              Todos
            </button>
            {categories.map((cat, index) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 animate-fade-in-up ${
                  selectedCategory === cat
                    ? "gradient-premium text-white shadow-modern-lg scale-105"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow-modern hover:shadow-modern-md hover:-translate-y-0.5"
                }`}
                style={{ animationDelay: `${(index + 1) * 50}ms` }}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 bg-white p-2 rounded-xl shadow-modern">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2.5 rounded-lg transition-all duration-300 ${
                viewMode === "grid" ? "bg-primary-100 text-primary-600 shadow-modern" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Grid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2.5 rounded-lg transition-all duration-300 ${
                viewMode === "list" ? "bg-primary-100 text-primary-600 shadow-modern" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch"
              : "space-y-4"
          }
        >
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 animate-fade-in-up">
            <p className="text-gray-500 text-lg font-semibold">Nenhum produto encontrado nesta categoria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
