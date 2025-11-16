"use client";

import { useState, useEffect } from "react";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import ProductCard from "@/components/ProductCard";
import { notFound } from "next/navigation";
import { Product } from "@/types";

export const dynamicParams = true;

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const [category, setCategory] = useState(categories.find((cat) => cat.slug === params.slug));
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Carregar categorias e produtos do localStorage
    const loadData = () => {
      const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
      const adminProducts = JSON.parse(localStorage.getItem("adminProducts") || "[]");
      const deletedCategories = JSON.parse(localStorage.getItem("deletedCategories") || "[]");
      const deletedProducts = JSON.parse(localStorage.getItem("deletedProducts") || "[]");

      // Filtrar categorias iniciais que já foram editadas (estão no localStorage) ou deletadas
      const initialCategoryIds = new Set(adminCategories.map((c: any) => c.id));
      const deletedCategoryIds = new Set(deletedCategories);
      const filteredInitialCategories = categories.filter(
        c => !initialCategoryIds.has(c.id) && !deletedCategoryIds.has(c.id)
      );

      const allCategories = [...filteredInitialCategories, ...adminCategories];

      // Filtrar produtos deletados
      const deletedProductIds = new Set(deletedProducts);
      const filteredProducts = products.filter(p => !deletedProductIds.has(p.id));
      const allProducts = [...filteredProducts, ...adminProducts];

      const foundCategory = allCategories.find((cat) => cat.slug === params.slug);
      if (foundCategory) {
        setCategory(foundCategory);
        setCategoryProducts(allProducts.filter((p) => p.category === foundCategory.id));
      }
    };

    loadData();

    // Atualizar quando o localStorage mudar
    const handleStorageChange = () => {
      loadData();
    };

    window.addEventListener("storage", handleStorageChange);
    const interval = setInterval(loadData, 500);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, [params.slug]);

  if (!category) {
    notFound();
  }

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="container-custom">
        <h1 className="text-4xl font-bold mb-8">{category.name}</h1>
        {categoryProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Nenhum produto encontrado nesta categoria.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
