"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Upload, X } from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { Video, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/useToast";
import Toast from "@/components/Toast";
import { compressImage, getBase64Size, bytesToMB } from "@/utils/imageCompression";

export const dynamicParams = true;

export default function EditarProduto({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  const router = useRouter();
  const { showToast, toast, closeToast } = useToast();
  const [productId, setProductId] = useState<string>("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [allCategories, setAllCategories] = useState(categories);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [videoPreviews, setVideoPreviews] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    originalPrice: "",
    discount: "",
    image: "",
    imageFile: null as File | null,
    imageFiles: [] as File[],
    video: "",
    videoFile: null as File | null,
    videoFiles: [] as File[],
    category: "",
    inStock: true,
    featured: false,
    cvLevel: "",
    completion: "",
    magicItems: "",
    skins: "",
    landscapes: "",
    trophies: "",
    level: "",
    hypercharges: "",
    evolutions: "",
    elites: "",
    strength: "",
    clean: false,
    mythics: "",
    power: "",
    season: "",
    pet: "",
  });

  useEffect(() => {
    // Resolver params se for Promise
    const resolveParams = async () => {
      const resolvedParams = params instanceof Promise ? await params : params;
      setProductId(resolvedParams.id);
    };
    resolveParams();
  }, [params]);

  useEffect(() => {
    if (!productId) return;

    const auth = localStorage.getItem("adminAuth");
    if (auth !== "true") {
      router.push("/admin/login");
    } else {
      setIsAuthenticated(true);

      // Carregar produto
      const allProducts = [
        ...products,
        ...JSON.parse(localStorage.getItem("adminProducts") || "[]")
      ];
      const product = allProducts.find((p) => p.id === productId);

      if (product) {
        setFormData({
          name: product.name,
          description: product.description,
          price: product.price.toString(),
          originalPrice: product.originalPrice?.toString() || "",
          discount: product.discount?.toString() || "",
          image: product.image,
          imageFile: null,
          imageFiles: [] as File[],
          video: (product as any).video || "",
          videoFile: null,
          videoFiles: [] as File[],
          category: product.category,
          inStock: product.inStock,
          featured: product.featured || false,
          cvLevel: product.gameDetails?.cvLevel?.toString() || "",
          completion: product.gameDetails?.completion?.toString() || "",
          magicItems: product.gameDetails?.magicItems?.toString() || "",
          skins: product.gameDetails?.skins?.toString() || "",
          landscapes: product.gameDetails?.landscapes?.toString() || "",
          trophies: product.gameDetails?.trophies?.toString() || "",
          level: product.gameDetails?.level?.toString() || "",
          hypercharges: product.gameDetails?.hypercharges?.toString() || "",
          evolutions: product.gameDetails?.evolutions?.toString() || "",
          elites: product.gameDetails?.elites?.toString() || "",
          strength: product.gameDetails?.strength?.toString() || "",
          clean: product.gameDetails?.clean || false,
          mythics: product.gameDetails?.mythics?.toString() || "",
          power: product.gameDetails?.power?.toString() || "",
          season: product.gameDetails?.season?.toString() || "",
          pet: product.gameDetails?.pet || "",
        });

        // Carregar imagens múltiplas
        if ((product as any).images && Array.isArray((product as any).images)) {
          setImagePreviews((product as any).images);
          if ((product as any).images.length > 0) {
            setImagePreview((product as any).images[0]);
          }
        } else if (product.image && product.image.startsWith("data:image")) {
          setImagePreview(product.image);
          setImagePreviews([product.image]);
        } else if (product.image) {
          setImagePreview(product.image);
        }

        // Carregar vídeos múltiplos
        if ((product as any).videos && Array.isArray((product as any).videos)) {
          setVideoPreviews((product as any).videos);
          if ((product as any).videos.length > 0) {
            setVideoPreview((product as any).videos[0]);
          }
        } else if ((product as any).video && (product as any).video.startsWith("data:video")) {
          setVideoPreview((product as any).video);
          setVideoPreviews([(product as any).video]);
        } else if ((product as any).video) {
          setVideoPreview((product as any).video);
        }
      }
      setLoading(false);
    }
  }, [router, productId]);

  // Carregar categorias dinamicamente
  useEffect(() => {
    const loadCategories = () => {
      const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
      const deletedCategories = JSON.parse(localStorage.getItem("deletedCategories") || "[]");

      const initialCategoryIds = new Set(adminCategories.map((c: any) => c.id));
      const deletedCategoryIds = new Set(deletedCategories);
      const filteredInitialCategories = categories.filter(
        c => !initialCategoryIds.has(c.id) && !deletedCategoryIds.has(c.id)
      );

      setAllCategories([...filteredInitialCategories, ...adminCategories]);
    };

    loadCategories();

    const handleStorageChange = () => {
      loadCategories();
    };

    window.addEventListener("storage", handleStorageChange);
    const interval = setInterval(loadCategories, 500);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const imageFiles = files.filter(f => f.type.startsWith("image/"));
    if (imageFiles.length === 0) {
      showToast("Por favor, selecione apenas arquivos de imagem válidos.", "error");
      return;
    }

    // Limitar a 10 imagens
    if (imageFiles.length > 10) {
      showToast("Máximo de 10 imagens permitidas.", "error");
      return;
    }

    try {
      const compressedImages: string[] = [];
      for (const file of imageFiles) {
        // Compressão ainda mais agressiva: menor resolução e qualidade para reduzir tamanho
        const compressed = await compressImage(file, 1024, 768, 0.5);
        const size = getBase64Size(compressed);

        // Limite aumentado para 2MB por imagem
        if (size > 2 * 1024 * 1024) {
          showToast(`Imagem ${file.name} muito grande após compressão. Tente outra imagem.`, "error");
          continue;
        }

        compressedImages.push(compressed);
      }

      if (compressedImages.length > 0) {
        setFormData({
          ...formData,
          imageFiles: [...formData.imageFiles, ...imageFiles],
          image: ""
        });
        setImagePreviews([...imagePreviews, ...compressedImages]);
        showToast(`${compressedImages.length} imagem(ns) adicionada(s) com sucesso!`, "success");
      }
    } catch (error) {
      showToast("Erro ao processar imagens. Tente novamente.", "error");
    }
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const files = Array.from(e.target.files || []);
      if (files.length === 0) return;

      const videoFiles = files.filter(f => f.type.startsWith("video/"));
      if (videoFiles.length === 0) {
        showToast("Por favor, selecione apenas arquivos de vídeo válidos.", "error");
        return;
      }

      // Verificar se já temos muitos vídeos
      const currentVideoCount = (formData.videoFiles || []).length + (videoPreviews || []).length;
      if (currentVideoCount + videoFiles.length > 5) {
        showToast(`Máximo de 5 vídeos permitidos. Você já tem ${currentVideoCount} vídeo(s).`, "error");
        return;
      }

      // Verificar tamanho dos vídeos (máximo 30MB cada - suficiente para ~3 minutos)
      const tooLarge = videoFiles.some(f => f.size > 30 * 1024 * 1024);
      if (tooLarge) {
        showToast("Cada vídeo deve ter no máximo 30MB (até ~3 minutos). Use URLs para vídeos maiores.", "error");
        return;
      }

      // Verificar se algum vídeo está vazio ou corrompido
      const invalidFiles = videoFiles.filter(f => f.size === 0);
      if (invalidFiles.length > 0) {
        showToast("Um ou mais arquivos de vídeo estão vazios ou corrompidos.", "error");
        return;
      }

      const readers = videoFiles.map(file => {
        return new Promise<string>((resolve, reject) => {
          try {
            const reader = new FileReader();
            reader.onloadend = () => {
              if (reader.result && typeof reader.result === 'string') {
                resolve(reader.result);
              } else {
                reject(new Error("Erro ao ler arquivo de vídeo"));
              }
            };
            reader.onerror = (error) => {
              reject(error || new Error("Erro ao ler arquivo de vídeo"));
            };
            reader.onabort = () => {
              reject(new Error("Leitura do arquivo cancelada"));
            };
            reader.readAsDataURL(file);
          } catch (error) {
            reject(error);
          }
        });
      });

      Promise.all(readers)
        .then(base64Videos => {
          if (!base64Videos || base64Videos.length === 0) {
            showToast("Nenhum vídeo foi processado com sucesso.", "error");
            return;
          }

          setFormData({
            ...formData,
            videoFiles: [...(formData.videoFiles || []), ...videoFiles],
            video: ""
          });
          setVideoPreviews([...(videoPreviews || []), ...base64Videos]);
          showToast(`${base64Videos.length} vídeo(s) adicionado(s) com sucesso!`, "success");
        })
        .catch((error) => {
          console.error("Erro ao processar vídeos:", error);
          showToast(`Erro ao processar vídeos: ${error.message || "Tente novamente."}`, "error");
        });
    } catch (error: any) {
      console.error("Erro ao processar vídeos:", error);
      showToast(`Erro ao processar vídeos: ${error.message || "Tente novamente."}`, "error");
    } finally {
      // Limpar o input para permitir selecionar o mesmo arquivo novamente
      if (e.target) {
        e.target.value = '';
      }
    }
  };

  const removeImage = (index: number) => {
    if (!imagePreviews || !Array.isArray(imagePreviews)) return;
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    const newFiles = (formData.imageFiles || []).filter((_, i) => i !== index);
    setImagePreviews(newPreviews);
    setFormData({ ...formData, imageFiles: newFiles });
  };

  const removeVideo = (index: number) => {
    if (!videoPreviews || !Array.isArray(videoPreviews)) return;
    const newPreviews = videoPreviews.filter((_, i) => i !== index);
    const newFiles = (formData.videoFiles || []).filter((_, i) => i !== index);
    setVideoPreviews(newPreviews);
    setFormData({ ...formData, videoFiles: newFiles });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Processar imagens
    let finalImage = formData.image;
    let finalImages: string[] = [];

    if (formData.imageFiles && Array.isArray(formData.imageFiles) && formData.imageFiles.length > 0) {
      try {
        const compressedImages: string[] = [];
        for (const file of formData.imageFiles) {
          // Compressão ainda mais agressiva: menor resolução e qualidade para reduzir tamanho
          const compressed = await compressImage(file, 1024, 768, 0.5);
          compressedImages.push(compressed);
        }
        finalImages = compressedImages;
        finalImage = compressedImages[0];
      } catch (error) {
        showToast("Erro ao processar imagens. Tente novamente.", "error");
        return;
      }
    } else if (imagePreviews && Array.isArray(imagePreviews) && imagePreviews.length > 0) {
      finalImages = imagePreviews;
      finalImage = imagePreviews[0];
    } else if (formData.image) {
      finalImage = formData.image;
    }

    // Processar vídeos
    let finalVideos: string[] = [];
    if (formData.videoFiles && Array.isArray(formData.videoFiles) && formData.videoFiles.length > 0) {
      finalVideos = videoPreviews && Array.isArray(videoPreviews) ? videoPreviews : [];
    } else if (formData.video) {
      finalVideos = [formData.video];
    } else if (videoPreviews && Array.isArray(videoPreviews) && videoPreviews.length > 0) {
      finalVideos = videoPreviews;
    }

    if (!finalImage && finalImages.length === 0) {
      showToast("Por favor, forneça pelo menos uma imagem (upload ou URL).", "error");
      return;
    }

    // Sem limite de tamanho - permitir qualquer tamanho
    saveProduct(finalImage, finalImages.length > 0 ? finalImages : undefined, finalVideos.length > 0 ? finalVideos : undefined);
  };

  const saveProduct = (image: string, images?: string[], videos?: string[]) => {
    const gameDetails: any = {};
    if (formData.cvLevel) gameDetails.cvLevel = parseInt(formData.cvLevel);
    if (formData.completion) gameDetails.completion = parseInt(formData.completion);
    if (formData.magicItems) gameDetails.magicItems = parseInt(formData.magicItems);
    if (formData.skins) gameDetails.skins = parseInt(formData.skins);
    if (formData.landscapes) gameDetails.landscapes = parseInt(formData.landscapes);
    if (formData.trophies) gameDetails.trophies = parseInt(formData.trophies);
    if (formData.level) gameDetails.level = parseInt(formData.level);
    if (formData.hypercharges) gameDetails.hypercharges = parseInt(formData.hypercharges);
    if (formData.evolutions) gameDetails.evolutions = parseInt(formData.evolutions);
    if (formData.elites) gameDetails.elites = parseInt(formData.elites);
    if (formData.strength) gameDetails.strength = parseInt(formData.strength);
    if (formData.clean) gameDetails.clean = formData.clean;
    if (formData.mythics) gameDetails.mythics = parseInt(formData.mythics);
    if (formData.power) gameDetails.power = parseInt(formData.power);
    if (formData.season) gameDetails.season = parseInt(formData.season);
    if (formData.pet) gameDetails.pet = formData.pet;

    const updatedProduct = {
      id: productId,
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
      discount: formData.discount ? parseInt(formData.discount) : undefined,
      image: image,
      images: images && images.length > 0 ? images : undefined,
      video: videos && videos.length > 0 ? videos[0] : undefined,
      videos: videos && videos.length > 0 ? videos : undefined,
      category: formData.category,
      inStock: formData.inStock,
      featured: formData.featured,
      gameDetails: Object.keys(gameDetails).length > 0 ? gameDetails : undefined,
    };

    // Atualizar no localStorage
    try {
      const adminProducts = JSON.parse(localStorage.getItem("adminProducts") || "[]");
      const index = adminProducts.findIndex((p: any) => p.id === productId);

      if (index !== -1) {
        adminProducts[index] = updatedProduct;

        // Sem limite de tamanho - tentar salvar diretamente
        const jsonString = JSON.stringify(adminProducts);

        try {
          localStorage.setItem("adminProducts", jsonString);
        } catch (storageError: any) {
          if (storageError.name === 'QuotaExceededError') {
            const size = new Blob([jsonString]).size;
            const sizeMB = bytesToMB(size);
            showToast(`❌ localStorage cheio! (${sizeMB.toFixed(2)}MB). O navegador tem limite de ~5-10MB. Use URLs para imagens/vídeos grandes.`, "error");
            return;
          }
          throw storageError;
        }
        window.dispatchEvent(new Event("storage"));

        showToast("Produto atualizado com sucesso! 🎉", "success");
        setTimeout(() => {
          router.push("/admin/produtos");
        }, 1500);
      } else {
        showToast("Erro: Produto não encontrado!", "error");
      }
    } catch (error: any) {
      console.error("Erro ao salvar:", error);
      if (error.name === 'QuotaExceededError') {
        showToast("❌ localStorage cheio! Delete produtos antigos ou use URLs para imagens/vídeos grandes.", "error");
      } else {
        showToast("Erro ao salvar produto. Tente novamente.", "error");
      }
    }
  };

  if (!isAuthenticated || loading) return null;

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />
      )}
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom max-w-4xl">
        <Link
          href="/admin/produtos"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-800 mb-6"
        >
          <ArrowLeft className="h-5 w-5" />
          Voltar
        </Link>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Editar Produto</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Informações Básicas */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Informações Básicas</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nome do Produto *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Descrição *
                  </label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preço (R$) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preço Original (R$)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.originalPrice}
                      onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Desconto (%)
                    </label>
                    <input
                      type="number"
                      value={formData.discount}
                      onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Categoria *
                  </label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600"
                  >
                    <option value="">Selecione uma categoria</option>
                    {allCategories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Mídia */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Mídia</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Imagem *
                  </label>
                  <div className="space-y-3">
                    {/* Upload de arquivo */}
                    <div>
                      <label className="block text-xs text-gray-600 mb-2">
                        Ou escolha uma ou mais imagens do seu PC/celular (máx. 10):
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageFileChange}
                        className="hidden"
                        id="image-upload-edit"
                      />
                      <label
                        htmlFor="image-upload-edit"
                        className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary-600 hover:bg-primary-50 transition"
                      >
                        <Upload className="h-5 w-5 text-gray-400" />
                        <span className="text-sm text-gray-600">Escolher Imagens</span>
                      </label>
                      {imagePreviews.length > 0 && (
                        <p className="text-xs text-gray-500 mt-1">
                          {imagePreviews.length} imagem(ns) selecionada(s)
                        </p>
                      )}
                    </div>

                    {/* URL da imagem */}
                    <div>
                      <label className="block text-xs text-gray-600 mb-2">
                        Ou cole a URL da imagem:
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          value={formData.image}
                          onChange={(e) => {
                            setFormData({ ...formData, image: e.target.value, imageFile: null });
                            setImagePreview(null);
                          }}
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600"
                        />
                        <ImageIcon className="h-5 w-5 text-gray-400 mt-3" />
                      </div>
                    </div>

                    {/* Preview das imagens */}
                    {imagePreviews.length > 0 && (
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                        {imagePreviews.map((preview, index) => (
                          <div key={index} className="relative">
                            <img
                              src={preview}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-16 object-cover rounded-lg border-2 border-gray-200"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute top-0.5 right-0.5 p-0.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
                            >
                              <X className="h-2.5 w-2.5" />
                            </button>
                            <div className="absolute bottom-0.5 left-0.5 bg-black bg-opacity-50 text-white text-xs px-1 py-0.5 rounded">
                              {index + 1}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Vídeo (Opcional)
                  </label>
                  <div className="space-y-3">
                    {/* Upload de arquivo */}
                    <div>
                      <label className="block text-xs text-gray-600 mb-2">
                        Ou escolha um ou mais vídeos do seu PC/celular (máx. 5, 30MB cada - até ~3 minutos):
                      </label>
                      <input
                        type="file"
                        accept="video/*"
                        multiple
                        onChange={handleVideoFileChange}
                        className="hidden"
                        id="video-upload-edit"
                      />
                      <label
                        htmlFor="video-upload-edit"
                        className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary-600 hover:bg-primary-50 transition"
                      >
                        <Video className="h-5 w-5 text-gray-400" />
                        <span className="text-sm text-gray-600">Escolher Vídeos</span>
                      </label>
                      {videoPreviews.length > 0 && (
                        <p className="text-xs text-gray-500 mt-1">
                          {videoPreviews.length} vídeo(s) selecionado(s)
                        </p>
                      )}
                    </div>

                    {/* URL do vídeo */}
                    <div>
                      <label className="block text-xs text-gray-600 mb-2">
                        Ou cole a URL do vídeo (YouTube, Vimeo ou link direto):
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          value={formData.video}
                          onChange={(e) => {
                            setFormData({ ...formData, video: e.target.value, videoFile: null });
                            setVideoPreview(null);
                          }}
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600"
                          placeholder="https://youtube.com/watch?v=..."
                        />
                        <Video className="h-5 w-5 text-gray-400 mt-3" />
                      </div>
                    </div>

                    {/* Preview dos vídeos */}
                    {videoPreviews.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {videoPreviews.map((preview, index) => (
                          <div key={index} className="relative">
                            <video
                              src={preview}
                              controls
                              className="w-full h-24 object-cover rounded-lg border-2 border-gray-200"
                            />
                            <button
                              type="button"
                              onClick={() => removeVideo(index)}
                              className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
                            >
                              <X className="h-2.5 w-2.5" />
                            </button>
                            <div className="absolute bottom-1 left-1 bg-black bg-opacity-50 text-white text-xs px-1 py-0.5 rounded">
                              Vídeo {index + 1}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Opções */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="inStock"
                  checked={formData.inStock}
                  onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                  className="w-5 h-5 text-primary-600 rounded focus:ring-primary-600"
                />
                <label htmlFor="inStock" className="text-sm font-semibold text-gray-700">
                  Produto em estoque
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-5 h-5 text-primary-600 rounded focus:ring-primary-600"
                />
                <label htmlFor="featured" className="text-sm font-semibold text-gray-700">
                  Produto em destaque
                </label>
              </div>
            </div>

            {/* Botões */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                className="flex-1 gradient-premium text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg flex items-center justify-center gap-2"
              >
                <Save className="h-5 w-5" />
                Salvar Alterações
              </button>
              <Link
                href="/admin/produtos"
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Cancelar
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
    </>
  );
}
