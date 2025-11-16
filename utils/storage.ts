/**
 * Utilitário para gerenciar dados usando IndexedDB (muito mais espaço que localStorage)
 * IndexedDB pode armazenar até 50% do espaço em disco disponível
 */

const DB_NAME = "vendasDB";
const DB_VERSION = 1;
const STORE_PRODUCTS = "products";
const STORE_CATEGORIES = "categories";

let db: IDBDatabase | null = null;

/**
 * Abre conexão com IndexedDB
 */
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // Criar stores se não existirem
      if (!db.objectStoreNames.contains(STORE_PRODUCTS)) {
        db.createObjectStore(STORE_PRODUCTS, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORE_CATEGORIES)) {
        db.createObjectStore(STORE_CATEGORIES, { keyPath: "id" });
      }
    };
  });
}

/**
 * Salva produtos no IndexedDB
 */
export async function saveProducts(products: any[]): Promise<void> {
  const database = await openDB();
  const transaction = database.transaction([STORE_PRODUCTS], "readwrite");
  const store = transaction.objectStore(STORE_PRODUCTS);

  // Limpar produtos antigos
  await new Promise<void>((resolve, reject) => {
    const clearRequest = store.clear();
        clearRequest.onsuccess = () => resolve();
        clearRequest.onerror = () => reject(clearRequest.error);
  });

  // Adicionar novos produtos
  for (const product of products) {
    await new Promise<void>((resolve, reject) => {
      const request = store.add(product);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
}

/**
 * Carrega produtos do IndexedDB
 */
export async function loadProducts(): Promise<any[]> {
  try {
    const database = await openDB();
    const transaction = database.transaction([STORE_PRODUCTS], "readonly");
    const store = transaction.objectStore(STORE_PRODUCTS);

    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error("Erro ao carregar produtos do IndexedDB:", error);
    return [];
  }
}

/**
 * Adiciona um produto ao IndexedDB
 */
export async function addProduct(product: any): Promise<void> {
  const database = await openDB();
  const transaction = database.transaction([STORE_PRODUCTS], "readwrite");
  const store = transaction.objectStore(STORE_PRODUCTS);

  return new Promise((resolve, reject) => {
    const request = store.add(product);
    request.onsuccess = () => resolve();
    request.onerror = () => {
      // Se já existe, atualiza
      if (request.error?.name === "ConstraintError") {
        const updateRequest = store.put(product);
        updateRequest.onsuccess = () => resolve();
        updateRequest.onerror = () => reject(updateRequest.error);
      } else {
        reject(request.error);
      }
    };
  });
}

/**
 * Atualiza um produto no IndexedDB
 */
export async function updateProduct(product: any): Promise<void> {
  const database = await openDB();
  const transaction = database.transaction([STORE_PRODUCTS], "readwrite");
  const store = transaction.objectStore(STORE_PRODUCTS);

  return new Promise((resolve, reject) => {
    const request = store.put(product);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Remove um produto do IndexedDB
 */
export async function deleteProduct(productId: string): Promise<void> {
  const database = await openDB();
  const transaction = database.transaction([STORE_PRODUCTS], "readwrite");
  const store = transaction.objectStore(STORE_PRODUCTS);

  return new Promise((resolve, reject) => {
    const request = store.delete(productId);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Salva categorias no IndexedDB
 */
export async function saveCategories(categories: any[]): Promise<void> {
  const database = await openDB();
  const transaction = database.transaction([STORE_CATEGORIES], "readwrite");
  const store = transaction.objectStore(STORE_CATEGORIES);

  // Limpar categorias antigas
  await new Promise<void>((resolve, reject) => {
    const clearRequest = store.clear();
    clearRequest.onsuccess = () => resolve();
    clearRequest.onerror = () => reject(clearRequest.error);
  });

  // Adicionar novas categorias
  for (const category of categories) {
    await new Promise<void>((resolve, reject) => {
      const request = store.add(category);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
}

/**
 * Carrega categorias do IndexedDB
 */
export async function loadCategories(): Promise<any[]> {
  try {
    const database = await openDB();
    const transaction = database.transaction([STORE_CATEGORIES], "readonly");
    const store = transaction.objectStore(STORE_CATEGORIES);

    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error("Erro ao carregar categorias do IndexedDB:", error);
    return [];
  }
}

/**
 * Adiciona uma categoria ao IndexedDB
 */
export async function addCategory(category: any): Promise<void> {
  const database = await openDB();
  const transaction = database.transaction([STORE_CATEGORIES], "readwrite");
  const store = transaction.objectStore(STORE_CATEGORIES);

  return new Promise((resolve, reject) => {
    const request = store.add(category);
    request.onsuccess = () => resolve();
    request.onerror = () => {
      // Se já existe, atualiza
      if (request.error?.name === "ConstraintError") {
        const updateRequest = store.put(category);
        updateRequest.onsuccess = () => resolve();
        updateRequest.onerror = () => reject(updateRequest.error);
      } else {
        reject(request.error);
      }
    };
  });
}

/**
 * Atualiza uma categoria no IndexedDB
 */
export async function updateCategory(category: any): Promise<void> {
  const database = await openDB();
  const transaction = database.transaction([STORE_CATEGORIES], "readwrite");
  const store = transaction.objectStore(STORE_CATEGORIES);

  return new Promise((resolve, reject) => {
    const request = store.put(category);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Remove uma categoria do IndexedDB
 */
export async function deleteCategory(categoryId: string): Promise<void> {
  const database = await openDB();
  const transaction = database.transaction([STORE_CATEGORIES], "readwrite");
  const store = transaction.objectStore(STORE_CATEGORIES);

  return new Promise((resolve, reject) => {
    const request = store.delete(categoryId);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Migra dados do localStorage para IndexedDB (executar uma vez)
 */
export async function migrateFromLocalStorage(): Promise<void> {
  try {
    // Migrar produtos
    const adminProducts = JSON.parse(localStorage.getItem("adminProducts") || "[]");
    if (adminProducts.length > 0) {
      await saveProducts(adminProducts);
      console.log(`✅ ${adminProducts.length} produtos migrados para IndexedDB`);
    }

    // Migrar categorias
    const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
    if (adminCategories.length > 0) {
      await saveCategories(adminCategories);
      console.log(`✅ ${adminCategories.length} categorias migradas para IndexedDB`);
    }
  } catch (error) {
    console.error("Erro na migração:", error);
  }
}

