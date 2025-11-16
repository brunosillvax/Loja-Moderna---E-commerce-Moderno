"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Upload, X, Video, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { categories } from "@/data/categories";
import { useToast } from "@/hooks/useToast";
import Toast from "@/components/Toast";
import { createProduct } from "@/lib/adminService";
import { isFirebaseConfigured } from "@/lib/firebase";

export default function NovoProduto() {
  const router = useRouter();
  const { showToast, toast, closeToast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [allCategories, setAllCategories] = useState(categories);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [videoPreviews, setVideoPreviews] = useState<string[]>([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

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
    const auth = localStorage.getItem("adminAuth");
    if (auth !== "true") {
      router.push("/admin/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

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

    // Verificar tamanho (1GB por arquivo - Firebase aguenta muito!)
    const maxSize = 1024 * 1024 * 1024; // 1GB
    const tooLarge = imageFiles.filter(f => f.size > maxSize);
    if (tooLarge.length > 0) {
      showToast(`Algumas imagens são muito grandes (máximo 1GB por arquivo).`, "error");
      return;
    }

    try {
      // Criar previews sem compressão (Firebase aguenta arquivos grandes!)
      const previews: string[] = [];
      for (const file of imageFiles) {
        const reader = new FileReader();
        const preview = await new Promise<string>((resolve, reject) => {
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        previews.push(preview);
      }

      if (previews.length > 0) {
        setFormData({
          ...formData,
          imageFiles: [...formData.imageFiles, ...imageFiles],
          image: ""
        });
        setImagePreviews([...imagePreviews, ...previews]);
        showToast(`${previews.length} imagem(ns) adicionada(s) com sucesso!`, "success");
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

      // Verificar tamanho dos vídeos (máximo 1GB cada - Firebase aguenta muito!)
      const maxSize = 1024 * 1024 * 1024; // 1GB
      const tooLarge = videoFiles.some(f => f.size > maxSize);
      if (tooLarge) {
        showToast("Cada vídeo deve ter no máximo 1GB. Firebase aguenta arquivos grandes!", "error");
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

    // Verificar se Firebase está configurado
    if (!isFirebaseConfigured()) {
      showToast("⚠️ Firebase não configurado! Configure o Firebase primeiro. Veja CONFIGURAR_FIREBASE.md", "error");
      return;
    }

    if (!formData.image && formData.imageFiles.length === 0 && imagePreviews.length === 0) {
      showToast("Por favor, forneça pelo menos uma imagem (upload ou URL).", "error");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Preparar dados do produto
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

      const productData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
        discount: formData.discount ? parseInt(formData.discount) : undefined,
        image: formData.image || "",
        category: formData.category,
        inStock: formData.inStock,
        featured: formData.featured,
        gameDetails: Object.keys(gameDetails).length > 0 ? gameDetails : undefined,
      } as any;

      // Preparar arquivos para upload (SEM compressão - Firebase aguenta arquivos grandes!)
      const imageFiles = formData.imageFiles.length > 0 ? formData.imageFiles : [];
      const videoFiles = formData.videoFiles.length > 0 ? formData.videoFiles : [];

      // Criar produto no Firebase (faz upload automático dos arquivos)
      await createProduct(
        productData,
        imageFiles.length > 0 ? imageFiles : undefined,
        videoFiles.length > 0 ? videoFiles : undefined,
        (progress) => setUploadProgress(progress)
      );

      showToast("Produto adicionado com sucesso! 🎉", "success");
      setTimeout(() => {
        router.push("/admin/produtos");
      }, 1500);
    } catch (error: any) {
      console.error("Erro ao salvar produto:", error);
      showToast(error.message || "Erro ao salvar produto. Tente novamente.", "error");
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const saveProduct = (image: string, images?: string[], videos?: string[]) => {
    // Criar objeto do produto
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

    const newProduct = {
      id: Date.now().toString(),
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

    // Esta função não é mais usada - mantida para compatibilidade
    // Todo salvamento agora é feito via Firebase no handleSubmit
    console.warn("saveProduct antigo chamado - use handleSubmit");
  };

  if (!isAuthenticated) return null;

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
          href="/admin/dashboard"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-800 mb-6"
        >
          <ArrowLeft className="h-5 w-5" />
          Voltar ao Dashboard
        </Link>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Adicionar Novo Produto</h1>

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
                    placeholder="Ex: ⚡CV 17 93% Full*(M+60)"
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
                    placeholder="Descrição detalhada do produto..."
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      placeholder="0.00"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      placeholder="0.00"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      placeholder="0"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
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
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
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
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                          placeholder="https://exemplo.com/imagem.jpg"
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
                        id="video-upload"
                      />
                      <label
                        htmlFor="video-upload"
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
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                          placeholder="https://youtube.com/watch?v=... ou https://exemplo.com/video.mp4"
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
                Salvar Produto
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
