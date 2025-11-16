import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: "1",
    title: "Como escolher a melhor conta de Clash of Clans",
    excerpt: "Dicas essenciais para escolher a conta perfeita de Clash of Clans para você.",
    date: "2024-01-15",
    category: "Clash of Clans",
    slug: "como-escolher-conta-clash-of-clans",
  },
  {
    id: "2",
    title: "Guia completo: Brawl Stars - Contas Premium",
    excerpt: "Tudo que você precisa saber sobre contas premium de Brawl Stars.",
    date: "2024-01-10",
    category: "Brawl Stars",
    slug: "guia-brawl-stars-contas-premium",
  },
  {
    id: "3",
    title: "Segurança na compra de contas de jogos",
    excerpt: "Como garantir que sua compra seja segura e você receba exatamente o que comprou.",
    date: "2024-01-05",
    category: "Dicas",
    slug: "seguranca-compra-contas",
  },
];

export default function BlogPage() {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container-custom max-w-6xl">
        <h1 className="text-4xl font-bold mb-4">Blog</h1>
        <p className="text-gray-600 mb-12">
          Dicas, guias e novidades sobre contas de jogos
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition card-hover"
            >
              <div className="h-48 bg-gradient-to-br from-primary-500 to-accent-500" />
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(post.date).toLocaleDateString("pt-BR")}</span>
                  <span className="mx-2">•</span>
                  <span>{post.category}</span>
                </div>
                <h2 className="text-xl font-bold mb-2">{post.title}</h2>
                <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                <div className="flex items-center text-primary-600 font-semibold text-sm">
                  Ler mais
                  <ArrowRight className="h-4 w-4 ml-2" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Grupos WhatsApp</h2>
          <p className="text-gray-600 mb-6">
            Participe dos nossos grupos exclusivos e receba ofertas em primeira mão!
          </p>
          <Link
            href="/grupos-whatsapp"
            className="inline-block gradient-premium text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-md"
          >
            Ver Grupos WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}
