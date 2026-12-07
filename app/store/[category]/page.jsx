import { notFound } from "next/navigation";

import StoreCategoryPage from "@/components/store/CategoryPage";
import { categorySlugs } from "@/data/store/categories";

export function generateStaticParams() {
  return categorySlugs.map((category) => ({ category }));
}

export default async function StoreCollectionRoute({ params }) {
  const { category } = await params;

  if (!categorySlugs.includes(category)) {
    notFound();
  }

  return <StoreCategoryPage categorySlug={category} />;
}
