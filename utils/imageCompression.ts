/**
 * Comprime uma imagem para reduzir o tamanho do base64
 */
export function compressImage(
  file: File,
  maxWidth: number = 1920,
  maxHeight: number = 1080,
  quality: number = 0.7
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        // Redimensionar se necessário
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = width * ratio;
          height = height * ratio;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Não foi possível criar contexto do canvas"));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const compressedBase64 = canvas.toDataURL("image/jpeg", quality);
        resolve(compressedBase64);
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Verifica o tamanho de uma string base64 em bytes
 */
export function getBase64Size(base64: string): number {
  // Remove o prefixo data:image/...;base64,
  const base64Data = base64.split(",")[1] || base64;
  // Calcula o tamanho aproximado
  return (base64Data.length * 3) / 4;
}

/**
 * Converte bytes para MB
 */
export function bytesToMB(bytes: number): number {
  return bytes / (1024 * 1024);
}

