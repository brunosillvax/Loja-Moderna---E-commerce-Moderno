import { categories } from "@/data/categories";

export async function generateStaticParams() {
  return categories.map((category) => ({
    id: category.id,
  }));
}

export default function EditCategoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

