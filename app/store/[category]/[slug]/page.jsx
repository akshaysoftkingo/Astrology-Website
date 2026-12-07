import { Suspense } from "react";
import { notFound } from "next/navigation";

import ProductDetailPage from "@/components/store/ProductDetailPage";
import {
  getAllProductStaticParams,
  getProductByParams,
  getRelatedProducts,
} from "@/data/store/products";

export function generateStaticParams() {
  return getAllProductStaticParams();
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const product = getProductByParams(category, slug);

  return {
    title: product
      ? `${product.title} | AstroMul Store`
      : "Product Details | AstroMul Store",
    description: product
      ? product.description
      : "Explore certified and energized Vedic spiritual products on AstroMul.",
  };
}

async function ProductRouteContent({ params }) {
  const { category, slug } = await params;
  const product = getProductByParams(category, slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <ProductDetailPage product={product} relatedProducts={relatedProducts} />
  );
}

export default function StoreProductRoute({ params }) {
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
      <ProductRouteContent params={params} />
    </Suspense>
  );
}
