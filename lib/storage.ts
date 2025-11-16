import { ref, uploadBytesResumable, getDownloadURL, deleteObject, UploadTask } from 'firebase/storage';
import { storage } from './firebase';

// Verificar se storage está inicializado
if (!storage) {
  console.warn('Firebase Storage não está configurado. Configure as credenciais em lib/firebase.ts');
}

// Upload de arquivo (imagem ou vídeo) - suporta até 1GB (Firebase aguenta muito!)
export async function uploadFile(
  file: File,
  path: string,
  onProgress?: (progress: number) => void
): Promise<string> {
  // Verificar tamanho (1GB = 1024 * 1024 * 1024 bytes)
  const maxSize = 1024 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error('Arquivo muito grande! Tamanho máximo: 1GB');
  }

  if (!storage) throw new Error('Firebase Storage não está configurado');
  const storageRef = ref(storage, path);
  const uploadTask = uploadBytesResumable(storageRef, file);

  return new Promise((resolve, reject) => {
    uploadTask.on(
      'state_changed',
      (snapshot) => {
        // Progresso do upload
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) {
          onProgress(progress);
        }
      },
      (error) => {
        // Erro no upload
        reject(error);
      },
      async () => {
        // Upload completo - obter URL
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        } catch (error) {
          reject(error);
        }
      }
    );
  });
}

// Upload de imagem
export async function uploadImage(
  file: File,
  folder: string = 'images',
  onProgress?: (progress: number) => void
): Promise<string> {
  const fileName = `${Date.now()}_${file.name}`;
  const path = `${folder}/${fileName}`;
  return uploadFile(file, path, onProgress);
}

// Upload de vídeo
export async function uploadVideo(
  file: File,
  folder: string = 'videos',
  onProgress?: (progress: number) => void
): Promise<string> {
  const fileName = `${Date.now()}_${file.name}`;
  const path = `${folder}/${fileName}`;
  return uploadFile(file, path, onProgress);
}

// Upload múltiplas imagens
export async function uploadImages(
  files: File[],
  folder: string = 'images',
  onProgress?: (progress: number) => void
): Promise<string[]> {
  const uploadPromises = files.map((file, index) => {
    const fileProgress = (progress: number) => {
      if (onProgress) {
        const totalProgress = ((index / files.length) * 100) + (progress / files.length);
        onProgress(totalProgress);
      }
    };
    return uploadImage(file, folder, fileProgress);
  });

  return Promise.all(uploadPromises);
}

// Upload múltiplos vídeos
export async function uploadVideos(
  files: File[],
  folder: string = 'videos',
  onProgress?: (progress: number) => void
): Promise<string[]> {
  const uploadPromises = files.map((file, index) => {
    const fileProgress = (progress: number) => {
      if (onProgress) {
        const totalProgress = ((index / files.length) * 100) + (progress / files.length);
        onProgress(totalProgress);
      }
    };
    return uploadVideo(file, folder, fileProgress);
  });

  return Promise.all(uploadPromises);
}

// Deletar arquivo
export async function deleteFile(path: string): Promise<void> {
  if (!storage) throw new Error('Firebase Storage não está configurado');
  const storageRef = ref(storage, path);
  await deleteObject(storageRef);
}

// Obter URL de download
export async function getFileURL(path: string): Promise<string> {
  if (!storage) throw new Error('Firebase Storage não está configurado');
  const storageRef = ref(storage, path);
  return getDownloadURL(storageRef);
}
