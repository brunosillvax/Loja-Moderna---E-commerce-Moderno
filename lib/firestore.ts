import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  updateDoc,
  query,
  onSnapshot,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

// Verificar se db está inicializado
if (!db) {
  console.warn('Firebase não está configurado. Configure as credenciais em lib/firebase.ts');
}

// Tipos
export interface FirestoreProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images?: string[];
  video?: string;
  videos?: string[];
  category: string;
  inStock: boolean;
  featured: boolean;
  gameDetails?: any;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface FirestoreCategory {
  id: string;
  name: string;
  icon: string;
  iconImage?: string;
  slug: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

// ========== PRODUTOS ==========

// Salvar produto
export async function saveProduct(product: FirestoreProduct): Promise<void> {
  if (!db) throw new Error('Firebase não está configurado');
  const productRef = doc(db, 'products', product.id);
  await setDoc(productRef, {
    ...product,
    updatedAt: Timestamp.now(),
    createdAt: product.createdAt || Timestamp.now()
  });
}

// Buscar todos os produtos
export async function getProducts(): Promise<FirestoreProduct[]> {
  if (!db) return [];
  const productsRef = collection(db, 'products');
  const snapshot = await getDocs(productsRef);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FirestoreProduct));
}

// Buscar produto por ID
export async function getProduct(id: string): Promise<FirestoreProduct | null> {
  if (!db) return null;
  const productRef = doc(db, 'products', id);
  const snapshot = await getDoc(productRef);
  if (snapshot.exists()) {
    return { id: snapshot.id, ...snapshot.data() } as FirestoreProduct;
  }
  return null;
}

// Deletar produto
export async function deleteProduct(id: string): Promise<void> {
  if (!db) throw new Error('Firebase não está configurado');
  const productRef = doc(db, 'products', id);
  await deleteDoc(productRef);
}

// Atualizar produto
export async function updateProduct(id: string, updates: Partial<FirestoreProduct>): Promise<void> {
  if (!db) throw new Error('Firebase não está configurado');
  const productRef = doc(db, 'products', id);
  await updateDoc(productRef, {
    ...updates,
    updatedAt: Timestamp.now()
  });
}

// Escutar mudanças em produtos (tempo real)
export function subscribeToProducts(callback: (products: FirestoreProduct[]) => void): () => void {
  if (!db) {
    callback([]);
    return () => {};
  }
  const productsRef = collection(db, 'products');
  const q = query(productsRef);

  return onSnapshot(q, (snapshot) => {
    const products = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as FirestoreProduct));
    callback(products);
  });
}

// ========== CATEGORIAS ==========

// Salvar categoria
export async function saveCategory(category: FirestoreCategory): Promise<void> {
  if (!db) throw new Error('Firebase não está configurado');
  const categoryRef = doc(db, 'categories', category.id);
  await setDoc(categoryRef, {
    ...category,
    updatedAt: Timestamp.now(),
    createdAt: category.createdAt || Timestamp.now()
  });
}

// Buscar todas as categorias
export async function getCategories(): Promise<FirestoreCategory[]> {
  if (!db) return [];
  const categoriesRef = collection(db, 'categories');
  const snapshot = await getDocs(categoriesRef);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FirestoreCategory));
}

// Buscar categoria por ID
export async function getCategory(id: string): Promise<FirestoreCategory | null> {
  if (!db) return null;
  const categoryRef = doc(db, 'categories', id);
  const snapshot = await getDoc(categoryRef);
  if (snapshot.exists()) {
    return { id: snapshot.id, ...snapshot.data() } as FirestoreCategory;
  }
  return null;
}

// Deletar categoria
export async function deleteCategory(id: string): Promise<void> {
  if (!db) throw new Error('Firebase não está configurado');
  const categoryRef = doc(db, 'categories', id);
  await deleteDoc(categoryRef);
}

// Atualizar categoria
export async function updateCategory(id: string, updates: Partial<FirestoreCategory>): Promise<void> {
  if (!db) throw new Error('Firebase não está configurado');
  const categoryRef = doc(db, 'categories', id);
  await updateDoc(categoryRef, {
    ...updates,
    updatedAt: Timestamp.now()
  });
}

// Escutar mudanças em categorias (tempo real)
export function subscribeToCategories(callback: (categories: FirestoreCategory[]) => void): () => void {
  if (!db) {
    callback([]);
    return () => {};
  }
  const categoriesRef = collection(db, 'categories');
  const q = query(categoriesRef);

  return onSnapshot(q, (snapshot) => {
    const categories = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as FirestoreCategory));
    callback(categories);
  });
}
