"use client";

import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import Image from "next/image";
import Link from "next/link";

export default function Cart() {
  const { isOpen, toggleCart, items, removeItem, updateQuantity, getTotal, clearCart } =
    useCartStore();
  const total = getTotal();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm animate-fade-in"
        onClick={toggleCart}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-modern-xl z-50 flex flex-col animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-gray-200 p-5 bg-gradient-to-r from-primary-50 to-accent-50">
          <h2 className="text-xl font-bold flex items-center gap-2 text-primary-900">
            <ShoppingBag className="h-6 w-6" />
            Carrinho
          </h2>
          <button
            onClick={toggleCart}
            className="p-2 hover:bg-white/80 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-90"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 animate-fade-in-up">
              <ShoppingBag className="h-16 w-16 mb-4 opacity-50" />
              <p className="text-lg font-semibold">Seu carrinho está vazio</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 border border-gray-200 rounded-xl bg-white shadow-modern hover:shadow-modern-md transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="relative h-20 w-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm mb-1 truncate">{item.name}</h3>
                    <p className="text-primary-800 font-bold tabular-nums text-base">
                      R$ {item.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-gray-100 rounded-lg transition-all duration-300 hover:scale-110 border border-gray-200"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-gray-100 rounded-lg transition-all duration-300 hover:scale-110 border border-gray-200"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300 hover:scale-110 border border-red-200"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-200 p-5 space-y-4 bg-gray-50">
            <div className="flex justify-between items-baseline text-xl font-bold bg-white p-4 rounded-xl shadow-modern">
              <span className="flex-1 text-gray-700">Total:</span>
              <span className="text-primary-800 text-right tabular-nums">R$ {total.toFixed(2)}</span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={clearCart}
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-100 transition-all duration-300 font-semibold hover:border-gray-400 hover:scale-105"
              >
                Limpar
              </button>
              <Link
                href="/checkout"
                onClick={toggleCart}
                className="flex-1 gradient-premium text-white px-4 py-3 rounded-xl hover:opacity-90 transition-all duration-300 font-semibold text-center shadow-modern-lg hover:shadow-modern-xl hover:-translate-y-0.5"
              >
                Finalizar Compra
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
