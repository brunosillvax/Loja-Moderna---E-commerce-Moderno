import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { Product, Category } from "@/types";
import { getProducts as getFirestoreProducts, getCategories as getFirestoreCategories } from "@/lib/firestore";

// Cache em memória para evitar múltiplas chamadas
let productsCache: Product[] | null = null;
let categoriesCache: Category[] | null = null;
let isLoading = false;

// Função para verificar se Firebase está configurado
function isFirebaseConfigured(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const { isFirebaseConfigured } = require("@/lib/firebase");
    return isFirebaseConfigured();
  } catch {
    return false;
  }
}

// Buscar produtos (Firestore ou localStorage)
export async function getProducts(): Promise<Product[]> {
  if (typeof window === "undefined") {
    return products;
  }

  // Se Firebase está configurado, usar Firestore
  if (isFirebaseConfigured()) {
    try {
      if (productsCache) return productsCache;
      
      const firestoreProducts = await getFirestoreProducts();
      const deletedProducts = JSON.parse(localStorage.getItem("deletedProducts") || "[]");
      const deletedIds = new Set(deletedProducts);
      
      // Filtrar produtos deletados e combinar com produtos iniciais
      const filteredInitial = products.filter(p => !deletedIds.has(p.id));
      productsCache = [...filteredInitial, ...firestoreProducts];
      return productsCache;
    } catch (error) {
      console.error("Erro ao buscar produtos do Firestore:", error);
      // Fallback para localStorage
    }
  }

  // Fallback: usar localStorage
  const adminProducts = JSON.parse(localStorage.getItem("adminProducts") || "[]");
  const deletedProducts = JSON.parse(localStorage.getItem("deletedProducts") || "[]");
  const deletedIds = new Set(deletedProducts);
  const filteredInitial = products.filter(p => !deletedIds.has(p.id));
  return [...filteredInitial, ...adminProducts];
}

// Buscar categorias (Firestore ou localStorage)
export async function getCategories(): Promise<Category[]> {
  if (typeof window === "undefined") {
    return categories;
  }

  // Se Firebase está configurado, usar Firestore
  if (isFirebaseConfigured()) {
    try {
      if (categoriesCache) return categoriesCache;
      
      const firestoreCategories = await getFirestoreCategories();
      const deletedCategories = JSON.parse(localStorage.getItem("deletedCategories") || "[]");
      const deletedIds = new Set(deletedCategories);
      
      // Filtrar categorias deletadas e combinar com categorias iniciais
      const filteredInitial = categories.filter(c => !deletedIds.has(c.id));
      categoriesCache = [...filteredInitial, ...firestoreCategories];
      return categoriesCache;
    } catch (error) {
      console.error("Erro ao buscar categorias do Firestore:", error);
      // Fallback para localStorage
    }
  }

  // Fallback: usar localStorage
  const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
  const deletedCategories = JSON.parse(localStorage.getItem("deletedCategories") || "[]");
  const deletedIds = new Set(deletedCategories);
  const filteredInitial = categories.filter(c => !deletedIds.has(c.id));
  return [...filteredInitial, ...adminCategories];
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const allProducts = await getProducts();
  return allProducts.find((p) => p.id === id);
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  const allCategories = await getCategories();
  return allCategories.find((c) => c.slug === slug);
}

// Limpar cache (chamar após salvar/atualizar/deletar)
export function clearCache(): void {
  productsCache = null;
  categoriesCache = null;
}
