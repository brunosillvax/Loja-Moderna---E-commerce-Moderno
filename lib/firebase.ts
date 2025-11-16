import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCrTJR9lmUCYGqhPT7E_dcedKiwVJ2BBd8",
  authDomain: "maicon-vendas.firebaseapp.com",
  projectId: "maicon-vendas",
  storageBucket: "maicon-vendas.firebasestorage.app",
  messagingSenderId: "493953467970",
  appId: "1:493953467970:web:ead37e7daa842e2b0e4fdb",
  measurementId: "G-81DSMYDTHE"
};

// Verificar se Firebase está configurado corretamente
export function isFirebaseConfigured(): boolean {
  return firebaseConfig.apiKey !== "" &&
         firebaseConfig.messagingSenderId !== "" &&
         firebaseConfig.appId !== "";
}

// Inicializar Firebase
let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

try {
  // Tentar usar app existente ou criar novo
  const existingApps = getApps();
  if (existingApps.length > 0) {
    app = existingApps[0];
  } else {
    app = initializeApp(firebaseConfig);
  }

  // Inicializar Firestore
  db = getFirestore(app);

  // Inicializar Storage
  storage = getStorage(app);
} catch (error) {
  console.error("Erro ao inicializar Firebase:", error);
  // Manter null se houver erro
}

export { db, storage };
export default app;
