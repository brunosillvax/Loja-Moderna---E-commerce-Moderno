import {
  saveProduct,
  updateProduct,
  deleteProduct,
  getProducts as getFirestoreProducts,
  subscribeToProducts,
  FirestoreProduct
} from './firestore';
import {
  saveCategory,
  updateCategory,
  deleteCategory,
  getCategories as getFirestoreCategories,
  subscribeToCategories,
  FirestoreCategory
} from './firestore';
import { uploadImages, uploadVideos, uploadImage } from './storage';
import { Product, Category } from '@/types';
import { clearCache } from '@/utils/dataLoader';

// ========== PRODUTOS ==========

export async function createProduct(
  productData: Omit<Product, 'id'>,
  imageFiles?: File[],
  videoFiles?: File[],
  onProgress?: (progress: number) => void
): Promise<string> {
  let finalImage = productData.image;
  let finalImages: string[] = [];
  let finalVideos: string[] = [];

  // Upload de imagens para Firebase Storage
  if (imageFiles && imageFiles.length > 0) {
    try {
      const imageUrls = await uploadImages(imageFiles, 'images', onProgress);
      finalImages = imageUrls;
      finalImage = imageUrls[0];
    } catch (error) {
      console.error('Erro ao fazer upload de imagens:', error);
      throw new Error('Erro ao fazer upload de imagens. Tente novamente.');
    }
  } else if (productData.image && !productData.image.startsWith('http')) {
    // Se for base64, tentar fazer upload
    // Por enquanto, manter como está se for URL
    finalImage = productData.image;
  }

  // Upload de vídeos para Firebase Storage
  if (videoFiles && videoFiles.length > 0) {
    try {
      finalVideos = await uploadVideos(videoFiles, 'videos', onProgress);
    } catch (error) {
      console.error('Erro ao fazer upload de vídeos:', error);
      throw new Error('Erro ao fazer upload de vídeos. Tente novamente.');
    }
  }

  // Criar produto no Firestore
  const productId = Date.now().toString();
  const firestoreProduct: FirestoreProduct = {
    id: productId,
    name: productData.name,
    description: productData.description,
    price: productData.price,
    originalPrice: productData.originalPrice,
    discount: productData.discount,
    image: finalImage,
    images: finalImages.length > 0 ? finalImages : undefined,
    video: finalVideos.length > 0 ? finalVideos[0] : undefined,
    videos: finalVideos.length > 0 ? finalVideos : undefined,
    category: productData.category,
    inStock: productData.inStock,
    featured: productData.featured || false,
    gameDetails: (productData as any).gameDetails,
  };

  await saveProduct(firestoreProduct);
  clearCache();
  return productId;
}

export async function editProduct(
  productId: string,
  productData: Partial<Product>,
  imageFiles?: File[],
  videoFiles?: File[],
  onProgress?: (progress: number) => void
): Promise<void> {
  let finalImage = productData.image;
  let finalImages: string[] | undefined;
  let finalVideos: string[] | undefined;

  // Upload de novas imagens se houver
  if (imageFiles && imageFiles.length > 0) {
    try {
      const imageUrls = await uploadImages(imageFiles, 'images', onProgress);
      finalImages = imageUrls;
      finalImage = imageUrls[0];
    } catch (error) {
      console.error('Erro ao fazer upload de imagens:', error);
      throw new Error('Erro ao fazer upload de imagens. Tente novamente.');
    }
  }

  // Upload de novos vídeos se houver
  if (videoFiles && videoFiles.length > 0) {
    try {
      finalVideos = await uploadVideos(videoFiles, 'videos', onProgress);
    } catch (error) {
      console.error('Erro ao fazer upload de vídeos:', error);
      throw new Error('Erro ao fazer upload de vídeos. Tente novamente.');
    }
  }

  // Atualizar produto no Firestore
  const updates: Partial<FirestoreProduct> = {
    ...productData,
  };

  if (finalImage) updates.image = finalImage;
  if (finalImages) updates.images = finalImages;
  if (finalVideos) {
    updates.video = finalVideos[0];
    updates.videos = finalVideos;
  }

  await updateProduct(productId, updates);
  clearCache();
}

export async function removeProduct(productId: string): Promise<void> {
  await deleteProduct(productId);
  clearCache();
}

// ========== CATEGORIAS ==========

export async function createCategory(
  categoryData: Omit<Category, 'id'>,
  iconFile?: File,
  onProgress?: (progress: number) => void
): Promise<string> {
  let iconImage = categoryData.icon;

  // Upload de ícone para Firebase Storage se houver arquivo
  if (iconFile) {
    try {
      iconImage = await uploadImage(iconFile, 'category-icons', onProgress);
    } catch (error) {
      console.error('Erro ao fazer upload do ícone:', error);
      throw new Error('Erro ao fazer upload do ícone. Tente novamente.');
    }
  }

  // Criar categoria no Firestore
  const categoryId = Date.now().toString();
  const firestoreCategory: FirestoreCategory = {
    id: categoryId,
    name: categoryData.name,
    icon: categoryData.icon,
    iconImage: iconImage !== categoryData.icon ? iconImage : undefined,
    slug: categoryData.slug,
  };

  await saveCategory(firestoreCategory);
  clearCache();
  return categoryId;
}

export async function editCategory(
  categoryId: string,
  categoryData: Partial<Category & { iconImage?: string }>,
  iconFile?: File,
  onProgress?: (progress: number) => void
): Promise<void> {
  let iconImage = (categoryData as any).iconImage;

  // Upload de novo ícone se houver arquivo
  if (iconFile) {
    try {
      iconImage = await uploadImage(iconFile, 'category-icons', onProgress);
    } catch (error) {
      console.error('Erro ao fazer upload do ícone:', error);
      throw new Error('Erro ao fazer upload do ícone. Tente novamente.');
    }
  }

  // Atualizar categoria no Firestore
  const updates: Partial<FirestoreCategory> = {
    ...categoryData,
  };

  if (iconImage) updates.iconImage = iconImage;

  await updateCategory(categoryId, updates);
  clearCache();
}

export async function removeCategory(categoryId: string): Promise<void> {
  await deleteCategory(categoryId);
  clearCache();
}

// ========== SUBSCRIBE (TEMPO REAL) ==========

export function subscribeToProductsRealtime(
  callback: (products: Product[]) => void
): () => void {
  return subscribeToProducts((firestoreProducts) => {
    const products: Product[] = firestoreProducts.map(p => ({
      ...p,
      // Converter FirestoreProduct para Product
    })) as Product[];
    callback(products);
  });
}

export function subscribeToCategoriesRealtime(
  callback: (categories: Category[]) => void
): () => void {
  return subscribeToCategories((firestoreCategories) => {
    const categories: Category[] = firestoreCategories.map(c => ({
      ...c,
      // Converter FirestoreCategory para Category
    })) as Category[];
    callback(categories);
  });
}
