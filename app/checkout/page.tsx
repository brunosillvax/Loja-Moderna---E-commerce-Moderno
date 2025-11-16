"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { paymentMethods } from "@/data/paymentMethods";
import { CreditCard, Smartphone, Wallet, FileText, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const iconMap: Record<string, typeof CreditCard> = {
  CreditCard: CreditCard,
  Smartphone: Smartphone,
  Wallet: Wallet,
  FileText: FileText,
};

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore();
  const [selectedPayment, setSelectedPayment] = useState<string>("");
  const total = getTotal();

  const handlePaymentSelect = (methodId: string) => {
    setSelectedPayment(methodId);
  };

  const handleFinish = () => {
    // Criar mensagem para WhatsApp com informações do pedido
    const whatsappNumber = "5567998512034";

    // Construir mensagem de forma mais simples e direta
    let message = "PEDIDO - VIP Vendas\n\n";
    message += "Ola! Gostaria de finalizar a compra:\n\n";

    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      message += `Quantidade: ${item.quantity}\n`;
      message += `Preco unitario: R$ ${item.price.toFixed(2)}\n`;
      message += `Subtotal: R$ ${(item.price * item.quantity).toFixed(2)}\n\n`;
    });

    message += `TOTAL: R$ ${total.toFixed(2)}\n\n`;
    const paymentName = paymentMethods.find(m => m.id === selectedPayment)?.name || 'Nao selecionada';
    message += `Forma de pagamento: ${paymentName}\n\n`;
    message += "Aguardo confirmacao!";

    // Codificar a mensagem corretamente
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Abrir WhatsApp
    window.location.href = url;

    // Limpar carrinho após um pequeno delay para garantir que o redirecionamento aconteceu
    setTimeout(() => {
      clearCart();
    }, 500);
  };

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="container-custom">
          <h2 className="text-2xl font-bold mb-4">Seu carrinho está vazio</h2>
          <Link
            href="/produtos"
            className="inline-block gradient-premium text-white px-6 py-3 rounded-lg font-semibold shadow-md"
          >
            Ver Produtos
          </Link>
        </div>
      </div>
    );
  }


  return (
    <div className="py-10 bg-gray-50 min-h-screen">
      <div className="container-custom max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-8 transition-all duration-300 hover:translate-x-1 group animate-fade-in-up"
        >
          <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
          Continuar Comprando
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-8 shadow-modern-lg animate-fade-in-up">
              <h2 className="text-2xl font-bold mb-8 text-primary-900">Resumo do Pedido</h2>
              <div className="space-y-5">
                {items.map((item, index) => (
                  <div key={item.id} className="flex gap-5 pb-5 border-b border-gray-200 last:border-b-0 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="relative h-24 w-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shadow-modern">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2 truncate text-lg">{item.name}</h3>
                        <p className="text-sm text-gray-600 mb-3">Quantidade: {item.quantity}</p>
                      </div>
                      <div className="flex justify-end items-baseline mt-auto">
                        <p className="text-primary-800 font-bold text-xl tabular-nums">
                          R$ {(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t-2 border-gray-300">
                <div className="flex justify-between items-baseline text-2xl font-bold">
                  <span className="flex-1 text-gray-700">Total:</span>
                  <span className="text-primary-800 text-right tabular-nums">R$ {total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-xl p-8 shadow-modern-lg animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <h2 className="text-2xl font-bold mb-8 text-primary-900">Forma de Pagamento</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {paymentMethods.map((method, index) => {
                    const Icon = iconMap[method.icon] || CreditCard;
                    return (
                      <button
                        key={method.id}
                        onClick={() => handlePaymentSelect(method.id)}
                        className={`p-5 border-2 rounded-xl text-left transition-all duration-300 hover:-translate-y-1 ${
                          selectedPayment === method.id
                            ? "border-primary-600 bg-primary-50 shadow-modern-lg scale-105"
                            : "border-gray-200 hover:border-primary-300 hover:shadow-modern"
                        } animate-fade-in-up`}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <Icon className={`h-6 w-6 ${selectedPayment === method.id ? "text-primary-700" : "text-gray-600"}`} />
                          <span className="font-semibold text-gray-900">{method.name}</span>
                        </div>
                        <p className="text-sm text-gray-600">{method.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
          </div>

          {/* Checkout Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-8 shadow-modern-lg sticky top-24 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <h3 className="text-xl font-bold mb-6 text-primary-900">Resumo</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-baseline text-gray-600 pb-3 border-b border-gray-200">
                  <span className="flex-1">Subtotal</span>
                  <span className="font-semibold text-right tabular-nums">R$ {total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-baseline text-gray-600 pb-3 border-b border-gray-200">
                  <span className="flex-1">Frete</span>
                  <span className="text-green-600 font-semibold text-right tabular-nums">Gratis</span>
                </div>
                <div className="pt-3 flex justify-between items-baseline text-2xl font-bold bg-primary-50 p-4 rounded-xl">
                  <span className="flex-1 text-gray-700">Total</span>
                  <span className="text-primary-800 text-right tabular-nums">R$ {total.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={handleFinish}
                disabled={!selectedPayment}
                className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
                  selectedPayment
                    ? "gradient-premium text-white hover:opacity-90 shadow-modern-lg hover:shadow-modern-xl hover:-translate-y-1"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Finalizar Compra
              </button>
              <p className="text-xs text-gray-500 text-center mt-5 flex items-center justify-center gap-2">
                <span>🔒</span>
                <span>Compra 100% segura e protegida</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
