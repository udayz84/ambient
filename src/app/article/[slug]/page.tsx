import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection } from "@/lib/strapi";
import { ArticleDetail } from "@/components/article/ArticleDetail";
import { buildMetadata } from "@/lib/seo";
import { articleShareMetadata, type ShareArticle } from "@/lib/og-metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const articles = await getCollection<any>(
    "articles",
    `filters[slug][$eq]=${slug}&populate=*`
  );
  
  const article = articles[0];
  if (!article) {
    return { title: "Not Found" };
  }

  const seo = article.seo || {
    metaTitle: article.title,
    metaDescription: article.excerpt,
    shareImage: article.featured_image,
  };

  // Per-article share tags (client OG package): og:title uses the full
  // article title; the image is the first hero/featured/slug-hero image at
  // least 1200px wide (landscape), else the branded default.
  const articleShare = articleShareMetadata({
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    alt: article.alt,
    date: article.date,
    updatedAt: article.updatedAt,
    hero_image: article.hero_image,
    featured_image: article.featured_image,
    slug_hero_image: article.slug_hero_image,
    seo: { meta_description: article.seo?.metaDescription ?? null },
  });

  return {
    ...buildMetadata(seo, {
      title: article.title,
      description: article.excerpt,
    }),
    ...articleShare,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  
  let articles: any[] = [];
  try {
    articles = await getCollection<any>(
      "articles",
      `filters[slug][$eq]=${slug}&populate=*`
    );
  } catch {
    articles = [];
  }

  const article = articles[0];
  
  if (!article) {
    notFound();
  }

  // Fetch related articles (excluding the current article)
  let relatedArticles: any[] = [];
  try {
    relatedArticles = await getCollection<any>(
      "articles",
      `filters[slug][$ne]=${slug}&populate=*&sort[0]=display_order:asc&sort[1]=date:desc&pagination[pageSize]=3`
    );
  } catch {
    relatedArticles = [];
  }

  return <ArticleDetail data={article} relatedArticles={relatedArticles} />;
}
