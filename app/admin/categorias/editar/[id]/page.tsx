"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Upload, Image as ImageIcon, X } from "lucide-react";
import Link from "next/link";
import { categories } from "@/data/categories";
import { useToast } from "@/hooks/useToast";
import Toast from "@/components/Toast";

export const dynamicParams = true;

const iconOptions = [
  { value: "ClashOfClans", label: "Clash of Clans", emoji: "⚔️" },
  { value: "BrawlStars", label: "Brawl Stars", emoji: "💥" },
  { value: "ClashRoyale", label: "Clash Royale", emoji: "👑" },
  { value: "EFootball", label: "eFootball", emoji: "⚽" },
  { value: "CallOfDuty", label: "Call of Duty", emoji: "🔫" },
  { value: "Wartune", label: "Wartune", emoji: "🏹" },
  { value: "Game", label: "Jogo Genérico", emoji: "🎮" },
  { value: "Star", label: "Estrela", emoji: "⭐" },
  { value: "Crown", label: "Coroa", emoji: "👑" },
  { value: "Zap", label: "Raio", emoji: "⚡" },
];

export default function EditarCategoria({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  const router = useRouter();
  const { showToast, toast, closeToast } = useToast();
  const [categoryId, setCategoryId] = useState<string>("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    icon: "",
    iconImage: "",
    iconFile: null as File | null,
    slug: "",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    // Resolver params se for Promise
    const resolveParams = async () => {
      const resolvedParams = params instanceof Promise ? await params : params;
      setCategoryId(resolvedParams.id);
    };
    resolveParams();
  }, [params]);

  useEffect(() => {
    if (!categoryId) return;

    const auth = localStorage.getItem("adminAuth");
    if (auth !== "true") {
      router.push("/admin/login");
    } else {
      setIsAuthenticated(true);

      // Carregar categoria - primeiro do localStorage, depois dos dados iniciais
      const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
      let category = adminCategories.find((c: any) => c.id === categoryId);

      // Se não encontrou no localStorage, buscar nos dados iniciais
      if (!category) {
        category = categories.find((c) => c.id === categoryId);
      }

      if (category) {
        const iconImg = (category as any).iconImage || "";
        setFormData({
          name: category.name,
          icon: category.icon,
          iconImage: iconImg,
          iconFile: null,
          slug: category.slug,
        });
        // Mostrar preview se houver imagem (base64 ou URL)
        if (iconImg) {
          setImagePreview(iconImg);
        }
      } else {
        console.error("❌ Categoria não encontrada com ID:", categoryId);
      }
      setLoading(false);
    }
  }, [router, categoryId]);

  const handleSlugChange = (name: string) => {
    const slug = name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setFormData({ ...formData, name, slug });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, iconFile: file, iconImage: "" });
      // Criar preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("🚀 handleSubmit chamado!");

    // Se houver arquivo, converter para base64
    if (formData.iconFile) {
      console.log("📁 Processando arquivo...");
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        console.log("📸 Base64 gerado, tamanho:", base64String.length);

        // Verificar tamanho do localStorage
        const currentSize = new Blob([localStorage.getItem("adminCategories") || ""]).size;
        const newSize = new Blob([JSON.stringify([{ iconImage: base64String }])]).size;
        console.log("💾 Tamanho atual localStorage:", currentSize, "bytes");
        console.log("💾 Tamanho novo:", newSize, "bytes");

        if (newSize > 5 * 1024 * 1024) { // 5MB
          showToast("Imagem muito grande! Reduza o tamanho da imagem.", "error");
          return;
        }

        const updatedCategory = {
          id: categoryId,
          name: formData.name,
          icon: formData.icon,
          iconImage: base64String,
          slug: formData.slug,
        };

        try {
          const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
          console.log("🔍 Antes de salvar - Categorias no localStorage:", adminCategories.length);

          let index = adminCategories.findIndex((c: any) => c.id === categoryId);

          // Se não encontrou no localStorage, verificar se é uma categoria inicial
          if (index === -1) {
            const isInitialCategory = categories.some((c) => c.id === categoryId);
            console.log("🔍 É categoria inicial?", isInitialCategory);
            if (isInitialCategory) {
              // Adicionar como nova categoria no localStorage (cópia da inicial)
              adminCategories.push(updatedCategory);
              console.log("➕ Adicionando categoria ao localStorage");
            } else {
              console.error("❌ Categoria não encontrada!");
              showToast("Erro: Categoria não encontrada!", "error");
              return;
            }
          } else {
            // Atualizar categoria existente
            console.log("🔄 Atualizando categoria existente no índice:", index);
            adminCategories[index] = updatedCategory;
          }

          // Salvar no localStorage
          const jsonString = JSON.stringify(adminCategories);
          console.log("💾 Salvando no localStorage, tamanho JSON:", jsonString.length);

          try {
            localStorage.setItem("adminCategories", jsonString);
            console.log("✅ localStorage.setItem executado com sucesso!");
          } catch (storageError: any) {
            if (storageError.name === 'QuotaExceededError') {
              console.error("❌ localStorage cheio! Tamanho excedido.");
              showToast("Erro: Imagem muito grande para salvar! Reduza o tamanho.", "error");
              return;
            }
            throw storageError;
          }

          // Verificar se foi salvo
          const verify = JSON.parse(localStorage.getItem("adminCategories") || "[]");
          console.log("✅ Verificação - Categorias salvas:", verify.length);
          console.log("✅ Categoria salva:", updatedCategory);
          console.log("✅ iconImage salvo:", updatedCategory.iconImage ? "SIM" : "NÃO");
          console.log("✅ Tamanho iconImage:", updatedCategory.iconImage?.length || 0);

          // Forçar atualização na página
          window.dispatchEvent(new Event("storage"));

          showToast("Categoria atualizada com sucesso! 🎉", "success");
          setTimeout(() => {
            router.push("/admin/categorias");
          }, 1500);
        } catch (error) {
          console.error("❌ Erro ao salvar no localStorage:", error);
          showToast("Erro ao salvar categoria. Verifique o console.", "error");
        }
      };
      reader.onerror = () => {
        console.error("❌ Erro ao ler arquivo");
        showToast("Erro ao processar a imagem. Tente novamente.", "error");
      };
      reader.readAsDataURL(formData.iconFile);
      return;
    }

    // Se não houver arquivo, usar URL ou manter existente
    // Se houver preview de imagem, usar o preview (pode ser base64 ou URL)
    const finalIconImage = imagePreview || formData.iconImage || undefined;
    console.log("🖼️ Usando imagem final:", finalIconImage ? "SIM" : "NÃO");

    const updatedCategory = {
      id: categoryId,
      name: formData.name,
      icon: formData.icon,
      iconImage: finalIconImage,
      slug: formData.slug,
    };

    try {
      const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
      console.log("🔍 Antes de salvar - Categorias no localStorage:", adminCategories.length);

      let index = adminCategories.findIndex((c: any) => c.id === categoryId);

      // Se não encontrou no localStorage, verificar se é uma categoria inicial
      if (index === -1) {
        const isInitialCategory = categories.some((c) => c.id === categoryId);
        console.log("🔍 É categoria inicial?", isInitialCategory);
        if (isInitialCategory) {
          // Adicionar como nova categoria no localStorage (cópia da inicial)
          adminCategories.push(updatedCategory);
          console.log("➕ Adicionando categoria ao localStorage");
        } else {
          console.error("❌ Categoria não encontrada!");
          showToast("Erro: Categoria não encontrada!", "error");
          return;
        }
      } else {
        // Atualizar categoria existente
        console.log("🔄 Atualizando categoria existente no índice:", index);
        adminCategories[index] = updatedCategory;
      }

      // Salvar no localStorage
      const jsonString = JSON.stringify(adminCategories);
      console.log("💾 Salvando no localStorage, tamanho JSON:", jsonString.length);

      try {
        localStorage.setItem("adminCategories", jsonString);
        console.log("✅ localStorage.setItem executado com sucesso!");
      } catch (storageError: any) {
        if (storageError.name === 'QuotaExceededError') {
          console.error("❌ localStorage cheio! Tamanho excedido.");
          showToast("Erro: Dados muito grandes para salvar!", "error");
          return;
        }
        throw storageError;
      }

      // Verificar se foi salvo
      const verify = JSON.parse(localStorage.getItem("adminCategories") || "[]");
      console.log("✅ Verificação - Categorias salvas:", verify.length);
      console.log("✅ Categoria atualizada:", updatedCategory);
      console.log("✅ iconImage salvo:", updatedCategory.iconImage ? "SIM" : "NÃO");
      console.log("✅ Tamanho iconImage:", updatedCategory.iconImage?.length || 0);

      // Forçar atualização na página
      window.dispatchEvent(new Event("storage"));

      showToast("Categoria atualizada com sucesso! 🎉", "success");
      setTimeout(() => {
        router.push("/admin/categorias");
      }, 1500);
    } catch (error) {
      console.error("❌ Erro ao salvar no localStorage:", error);
      showToast("Erro ao salvar categoria. Verifique o console.", "error");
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
      <div className="container-custom max-w-3xl">
        <Link
          href="/admin/categorias"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-800 mb-6"
        >
          <ArrowLeft className="h-5 w-5" />
          Voltar
        </Link>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Editar Categoria</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nome da Categoria *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleSlugChange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                placeholder="Ex: Clash of Clans"
              />
              <p className="mt-1 text-xs text-gray-500">
                Slug: <span className="font-mono">{formData.slug || "..."}</span>
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ícone (Emoji) *
              </label>
              <div className="grid grid-cols-5 gap-3 mb-3">
                {iconOptions.map((icon) => (
                  <button
                    key={icon.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, icon: icon.value })}
                    className={`p-4 border-2 rounded-lg text-center transition ${
                      formData.icon === icon.value
                        ? "border-primary-600 bg-primary-50"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <div className="text-3xl mb-1">{icon.emoji}</div>
                    <div className="text-xs text-gray-600">{icon.label}</div>
                  </button>
                ))}
              </div>
              {formData.icon && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">Ícone selecionado:</p>
                  <div className="text-4xl">
                    {iconOptions.find((i) => i.value === formData.icon)?.emoji}
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Imagem do Ícone (Opcional)
              </label>

              {/* Preview da Imagem Atual */}
              {imagePreview && (
                <div className="mb-6 p-4 bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl border-2 border-primary-200">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Preview da Imagem:</p>
                  <div className="relative inline-block">
                    <div className="relative w-40 h-40 border-4 border-white rounded-xl overflow-hidden shadow-lg">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview(null);
                        setFormData({ ...formData, iconFile: null, iconImage: "" });
                      }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 shadow-lg transition transform hover:scale-110"
                      title="Remover imagem"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Upload de Arquivo */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  📤 Fazer Upload de Imagem
                </label>
                <label className="block cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="border-3 border-dashed border-primary-300 rounded-xl p-8 text-center bg-gradient-to-br from-white to-primary-50 hover:border-primary-500 hover:from-primary-50 hover:to-accent-50 transition-all duration-300 shadow-sm hover:shadow-md">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-gradient-premium rounded-full flex items-center justify-center mb-4 shadow-lg">
                        <Upload className="h-8 w-8 text-white" />
                      </div>
                      <p className="text-base font-semibold text-gray-700 mb-1">
                        Clique para escolher uma imagem
                      </p>
                      <p className="text-sm text-gray-500">
                        PNG, JPG, GIF ou WebP
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Tamanho recomendado: 128x128px
                      </p>
                    </div>
                  </div>
                </label>
              </div>

              {/* Divisor */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-sm text-gray-500 font-semibold">OU</span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              {/* URL da Imagem */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  🔗 Usar URL de Imagem
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={formData.iconImage}
                    onChange={(e) => {
                      const url = e.target.value;
                      setFormData({ ...formData, iconImage: url, iconFile: null });
                      if (url) {
                        setImagePreview(url);
                      } else {
                        setImagePreview(null);
                      }
                    }}
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition"
                    placeholder="https://exemplo.com/icone.png"
                  />
                  <div className="flex items-center justify-center w-12 bg-gray-100 rounded-lg">
                    <ImageIcon className="h-5 w-5 text-gray-600" />
                  </div>
                </div>
                <p className="mt-2 text-xs text-gray-500 flex items-center gap-1">
                  <span className="text-primary-600">💡</span>
                  Se fornecido, a imagem será usada em vez do emoji
                </p>
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                className="flex-1 gradient-premium text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg flex items-center justify-center gap-2"
              >
                <Save className="h-5 w-5" />
                Salvar Alterações
              </button>
              <Link
                href="/admin/categorias"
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
