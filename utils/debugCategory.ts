// Função de debug para verificar categorias no localStorage
export function debugCategory(categoryId: string) {
  if (typeof window === "undefined") return;

  const adminCategories = JSON.parse(localStorage.getItem("adminCategories") || "[]");
  const category = adminCategories.find((c: any) => c.id === categoryId);

  console.log("=== DEBUG CATEGORIA ===");
  console.log("ID:", categoryId);
  console.log("Categoria encontrada:", category);
  console.log("Tem iconImage?", !!(category as any)?.iconImage);
  console.log("iconImage value:", (category as any)?.iconImage);
  console.log("iconImage type:", typeof (category as any)?.iconImage);
  console.log("iconImage length:", (category as any)?.iconImage?.length);
  console.log("========================");

  return category;
}

