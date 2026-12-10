import { Suspense } from "react";
import { notFound } from "next/navigation";

import StoreCategoryPage from "@/components/store/CategoryPage";
import { categorySlugs } from "@/data/store/categories";

export function generateStaticParams() {
  return categorySlugs.map((category) => ({ category }));
}

async function StoreCollectionContent({ params }) {
  const { category } = await params;

  if (!categorySlugs.includes(category)) {
    notFound();
  }

  return <StoreCategoryPage categorySlug={category} />;
}

export default function StoreCollectionRoute({ params }) {
  return (
    <Suspense
      fallback={
        <main
          aria-busy="true"
          className="mx-auto w-full max-w-[1640px] px-4 pb-12 pt-8 sm:px-6 lg:px-10"
        >
          <div className="h-[540px] animate-pulse rounded-[28px] bg-[#f6f2f7]" />
        </main>
      }
    >
      <StoreCollectionContent params={params} />
    </Suspense>
  );
}
