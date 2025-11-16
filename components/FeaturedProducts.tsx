"use client";

import { useState, useEffect } from "react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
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

  const featuredProducts = allProducts.filter((p) => p.featured);

  return (
    <section className="py-12 bg-gray-50">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Produtos em Destaque</h2>
          <a
            href="/produtos"
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            Ver todos →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
