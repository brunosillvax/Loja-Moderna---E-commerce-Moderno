"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Heart, MessageCircle } from "lucide-react";
import { Product } from "@/types";
import { useCartStore } from "@/store/cartStore";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, toggleCart } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    // Abre o carrinho automaticamente após adicionar
    toggleCart();
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const whatsappNumber = "5567998512034"; // ADM Maicon
    const message = `Olá! Tenho interesse na conta: ${product.name} - R$ ${product.price.toFixed(2)}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="card-hover group relative bg-white rounded-xl overflow-hidden border border-gray-200 flex flex-col h-full shadow-modern hover:shadow-modern-xl animate-fade-in-up">
      <Link href={`/produto/${product.id}`} className="block flex-1 flex flex-col">
        {product.discount && (
          <div className="absolute top-4 left-4 z-10 bg-accent-600 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-modern-lg animate-scale-in-center">
            -{product.discount}%
          </div>
        )}
        <button className="absolute top-4 right-4 z-10 p-2.5 bg-white/90 backdrop-blur-md rounded-full hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 shadow-modern">
          <Heart className="h-5 w-5 text-gray-600 hover:text-red-500 transition-colors" />
        </button>
        <div className="relative h-64 bg-gray-100 cursor-pointer flex-shrink-0 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary-800 transition-colors duration-300 min-h-[3.5rem] group-hover:text-primary-700">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 min-h-[2.5rem]">{product.description}</p>

          {/* Game Details */}
          {product.gameDetails && (
            <div className="mb-4 p-3 bg-gray-50 rounded-lg text-xs space-y-1 border border-gray-100">
              {product.gameDetails.cvLevel && (
                <div className="flex justify-between items-baseline">
                  <span className="text-gray-600">CV Level:</span>
                  <span className="font-semibold tabular-nums">{product.gameDetails.cvLevel}</span>
                </div>
              )}
              {product.gameDetails.completion && (
                <div className="flex justify-between items-baseline">
                  <span className="text-gray-600">Completo:</span>
                  <span className="font-semibold tabular-nums">{product.gameDetails.completion}%</span>
                </div>
              )}
              {product.gameDetails.skins !== undefined && (
                <div className="flex justify-between items-baseline">
                  <span className="text-gray-600">Skins:</span>
                  <span className="font-semibold tabular-nums">{product.gameDetails.skins}</span>
                </div>
              )}
              {product.gameDetails.trophies && (
                <div className="flex justify-between items-baseline">
                  <span className="text-gray-600">Troféus:</span>
                  <span className="font-semibold tabular-nums">{product.gameDetails.trophies.toLocaleString()}</span>
                </div>
              )}
            </div>
          )}

          <div className="mb-4">
            <div className="flex flex-col gap-1 min-h-[3.5rem] justify-end">
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through tabular-nums">
                  R$ {product.originalPrice.toFixed(2)}
                </span>
              )}
              <span className="text-2xl font-bold text-primary-800 tabular-nums">
                R$ {product.price.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Guarantee Badge */}
          <div className="mb-4 flex items-center gap-2 text-xs text-green-600 flex-shrink-0 bg-green-50 px-3 py-2 rounded-lg border border-green-200">
            <span className="font-semibold text-base">✓</span>
            <span className="font-medium">Compra garantida: Você tem até 90 dias de Garantia</span>
          </div>
        </div>
      </Link>

      <div className="px-5 pb-5 space-y-2.5 flex-shrink-0 mt-auto">
        <button
          onClick={handleAddToCart}
          className="w-full gradient-premium text-white py-3.5 rounded-xl font-semibold hover:opacity-90 transition-all duration-300 shadow-modern hover:shadow-modern-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
        >
          <ShoppingCart className="h-5 w-5 transition-transform group-hover:scale-110" />
          Comprar Agora
        </button>
        <button
          onClick={handleWhatsApp}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-3.5 rounded-xl font-semibold transition-all duration-300 shadow-modern hover:shadow-modern-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
        >
          <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />
          Comprar pelo WhatsApp
        </button>
      </div>
    </div>
  );
}
