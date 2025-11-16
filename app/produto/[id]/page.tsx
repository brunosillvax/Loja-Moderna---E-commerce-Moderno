"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import { products } from "@/data/products";
import { ShoppingCart, MessageCircle, Share2, Facebook, Mail, CheckCircle, Flame, Video as VideoIcon } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const dynamicParams = true;

export default function ProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(-1); // -1 = mostrar imagem, >= 0 = mostrar vídeo
  const { addItem, toggleCart } = useCartStore();

  useEffect(() => {
    // Carregar produtos do localStorage também
    const loadProduct = () => {
      try {
        const adminProducts = JSON.parse(localStorage.getItem("adminProducts") || "[]");
        const deletedProducts = JSON.parse(localStorage.getItem("deletedProducts") || "[]");

        // Filtrar produtos deletados
        const deletedProductIds = new Set(deletedProducts);
        const filteredProducts = products.filter(p => !deletedProductIds.has(p.id));
        const allProducts = [...filteredProducts, ...adminProducts];

        const foundProduct = allProducts.find((p) => p.id === params.id);
        if (foundProduct) {
          setProduct(foundProduct);
        }
        setLoading(false);
      } catch (error) {
        console.error("Erro ao carregar produto:", error);
        setLoading(false);
      }
    };

    loadProduct();

    // Atualizar quando o localStorage mudar
    const handleStorageChange = () => {
      loadProduct();
    };

    window.addEventListener("storage", handleStorageChange);
    const interval = setInterval(loadProduct, 500);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, [params.id]);

  // Mostrar loading enquanto carrega
  if (loading) {
    return (
      <div className="py-8 bg-gray-50 min-h-screen">
        <div className="container-custom">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando produto...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Só chamar notFound depois de ter certeza que não existe
  if (!product) {
    notFound();
  }

  // Usar múltiplas imagens se disponível, senão usar apenas a imagem principal
  const images = (product as any).images && Array.isArray((product as any).images) && (product as any).images.length > 0
    ? (product as any).images
    : [product.image];

  // Usar múltiplos vídeos se disponível
  const videos = (product as any).videos && Array.isArray((product as any).videos) && (product as any).videos.length > 0
    ? (product as any).videos
    : (product.video ? [product.video] : []);

  const handleAddToCart = () => {
    addItem(product);
    toggleCart();
  };

  const handleWhatsApp = () => {
    const whatsappNumber = "5567998512034";
    const message = `Olá! Tenho interesse na conta: ${product.name} - R$ ${product.price.toFixed(2)}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `Confira esta conta: ${product.name} - R$ ${product.price.toFixed(2)}`;

    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + " " + url)}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank");
    } else if (platform === "email") {
      window.location.href = `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}`;
    }
  };

  return (
    <div className="py-10 bg-gray-50 min-h-screen">
      <div className="container-custom">
        <Link
          href="/produtos"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-800 mb-8 transition-all duration-300 hover:translate-x-1 group animate-fade-in-up"
        >
          <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
          Voltar para Produtos
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Side - Product Images */}
          <div className="space-y-5 animate-fade-in-up">
            {/* Main Image/Video */}
            <div className="relative h-[500px] bg-white rounded-xl overflow-hidden border border-gray-200 shadow-modern-lg">
              {videos.length > 0 && selectedVideo >= 0 ? (
                <div className="w-full h-full">
                  {videos[selectedVideo].includes("youtube.com") || videos[selectedVideo].includes("youtu.be") ? (
                    <iframe
                      src={
                        videos[selectedVideo].includes("youtube.com/watch?v=")
                          ? videos[selectedVideo].replace("youtube.com/watch?v=", "youtube.com/embed/")
                          : videos[selectedVideo].includes("youtu.be/")
                          ? videos[selectedVideo].replace("youtu.be/", "youtube.com/embed/")
                          : videos[selectedVideo]
                      }
                      className="w-full h-full"
                      allowFullScreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  ) : (
                    <video
                      src={videos[selectedVideo]}
                      controls
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                    <VideoIcon className="h-4 w-4" />
                    Vídeo {selectedVideo + 1}/{videos.length}
                  </div>
                </div>
              ) : (
                <Image
                  src={images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              )}
            </div>

            {/* Thumbnail Gallery - Imagens e Vídeos */}
            <div className="space-y-4">
              {/* Thumbnails de Imagens */}
              {images.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Imagens:</p>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {images.map((img: string, index: number) => (
                      <button
                        key={`img-${index}`}
                        onClick={() => {
                          setSelectedImage(index);
                          setSelectedVideo(-1);
                        }}
                        className={`relative h-20 w-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-300 hover:scale-110 ${
                          selectedImage === index && selectedVideo < 0
                            ? "border-primary-600 shadow-modern-lg scale-105"
                            : "border-gray-200 hover:border-primary-300 shadow-modern"
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${product.name} - Imagem ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Thumbnails de Vídeos */}
              {videos.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Vídeos:</p>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {videos.map((video: string, index: number) => (
                      <button
                        key={`video-${index}`}
                        onClick={() => {
                          setSelectedVideo(index);
                          setSelectedImage(0);
                        }}
                        className={`relative h-20 w-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-300 hover:scale-110 ${
                          selectedVideo === index && selectedVideo >= 0
                            ? "border-primary-600 shadow-modern-lg scale-105"
                            : "border-gray-200 hover:border-primary-300 shadow-modern"
                        }`}
                      >
                        {video.includes("youtube.com") || video.includes("youtu.be") ? (
                          <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                            <VideoIcon className="h-8 w-8 text-white" />
                          </div>
                        ) : (
                          <video
                            src={video}
                            className="w-full h-full object-cover"
                            muted
                          />
                        )}
                        <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                          {index + 1}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Promotional Banner */}
            <div className="bg-gradient-to-r from-primary-700 to-accent-700 text-white p-5 rounded-xl shadow-modern-lg hover:shadow-modern-xl transition-all duration-300 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🎮</span>
                <div>
                  <p className="font-bold text-lg">Contas com garantia</p>
                  <p className="text-sm opacity-90">Parcelo no PIX | Até 12x no cartão</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20 text-sm">
                <p>WhatsApp: (61) 9999-9999</p>
                <p>Instagram: @maiconvendas_coc_</p>
              </div>
            </div>
          </div>

          {/* Right Side - Product Details */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {/* Title and Seller */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
              </div>
              <p className="text-gray-600 mb-4">
                Vendido e entregue pela 🔱 VIP Vendas
              </p>

              {/* Stock Badge */}
              <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full font-semibold mb-4">
                <Flame className="h-5 w-5" />
                QUEIMA DE ESTOQUE!
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-modern-lg">
              <div className="flex items-end gap-4 mb-6 flex-wrap">
                <div className="flex flex-col gap-1">
                  {product.originalPrice && (
                    <span className="text-2xl text-gray-400 line-through tabular-nums">
                      R$ {product.originalPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-4xl font-bold text-primary-800 tabular-nums">
                    R$ {product.price.toFixed(2)}
                  </span>
                </div>
                {product.discount && (
                  <span className="bg-green-500 text-white px-4 py-2 rounded-full text-lg font-bold mb-1 shadow-modern-lg animate-scale-in-center">
                    -{product.discount}%
                  </span>
                )}
              </div>

              {/* Game Details */}
              {product.gameDetails && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg space-y-2">
                  <h3 className="font-bold text-gray-900 mb-3">Detalhes da Conta:</h3>
                  {product.gameDetails.cvLevel && (
                    <div className="flex justify-between items-baseline">
                      <span className="text-gray-600">CV Level:</span>
                      <span className="font-semibold text-gray-900 tabular-nums">{product.gameDetails.cvLevel}</span>
                    </div>
                  )}
                  {product.gameDetails.completion && (
                    <div className="flex justify-between items-baseline">
                      <span className="text-gray-600">Completo:</span>
                      <span className="font-semibold text-gray-900 tabular-nums">{product.gameDetails.completion}%</span>
                    </div>
                  )}
                  {product.gameDetails.magicItems && (
                    <div className="flex justify-between items-baseline">
                      <span className="text-gray-600">Magic Items:</span>
                      <span className="font-semibold text-gray-900 tabular-nums">M+{product.gameDetails.magicItems}</span>
                    </div>
                  )}
                  {product.gameDetails.skins !== undefined && (
                    <div className="flex justify-between items-baseline">
                      <span className="text-gray-600">Skins:</span>
                      <span className="font-semibold text-gray-900 tabular-nums">{product.gameDetails.skins}</span>
                    </div>
                  )}
                  {product.gameDetails.landscapes && (
                    <div className="flex justify-between items-baseline">
                      <span className="text-gray-600">Paisagens:</span>
                      <span className="font-semibold text-gray-900 tabular-nums">{product.gameDetails.landscapes}</span>
                    </div>
                  )}
                  {product.gameDetails.trophies && (
                    <div className="flex justify-between items-baseline">
                      <span className="text-gray-600">Troféus:</span>
                      <span className="font-semibold text-gray-900 tabular-nums">{product.gameDetails.trophies.toLocaleString()}</span>
                    </div>
                  )}
                  {product.gameDetails.level && (
                    <div className="flex justify-between items-baseline">
                      <span className="text-gray-600">Nível:</span>
                      <span className="font-semibold text-gray-900 tabular-nums">{product.gameDetails.level}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Guarantee */}
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-900">Compra garantida</p>
                    <p className="text-sm text-green-700">
                      Você tem até 90 dias de Garantia.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full gradient-premium text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all duration-300 shadow-modern-lg hover:shadow-modern-xl hover:-translate-y-1 flex items-center justify-center gap-3 group"
                >
                  <ShoppingCart className="h-6 w-6 transition-transform group-hover:scale-110" />
                  COMPRAR AGORA
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="w-full bg-white border-2 border-gray-300 text-gray-800 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 shadow-modern hover:shadow-modern-lg hover:-translate-y-1 flex items-center justify-center gap-3 group"
                >
                  <MessageCircle className="h-6 w-6 text-green-600 transition-transform group-hover:scale-110" />
                  Comprar pelo WhatsApp
                </button>
              </div>
            </div>

            {/* Share Section */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-modern-lg">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Share2 className="h-5 w-5" />
                COMPARTILHE ESSE PRODUTO
              </h3>
              <div className="flex gap-3">
                <button
                  onClick={() => handleShare("facebook")}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl font-semibold transition-all duration-300 shadow-modern hover:shadow-modern-lg hover:-translate-y-1 flex items-center justify-center gap-2 group"
                >
                  <Facebook className="h-5 w-5 transition-transform group-hover:scale-110" />
                  Facebook
                </button>
                <button
                  onClick={() => handleShare("whatsapp")}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-xl font-semibold transition-all duration-300 shadow-modern hover:shadow-modern-lg hover:-translate-y-1 flex items-center justify-center gap-2 group"
                >
                  <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />
                  WhatsApp
                </button>
                <button
                  onClick={() => handleShare("email")}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-xl font-semibold transition-all duration-300 shadow-modern hover:shadow-modern-lg hover:-translate-y-1 flex items-center justify-center gap-2 group"
                >
                  <Mail className="h-5 w-5 transition-transform group-hover:scale-110" />
                  Email
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-modern-lg">
              <h3 className="font-bold text-gray-900 mb-4">Descrição</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
