import ShoppingCartPage from "@/components/store/ShoppingCartPage";

export const metadata = {
  title: "Shopping Cart | AstroMul Store",
  description:
    "Review your energized spiritual items, apply offers, and proceed to secure checkout on AstroMul.",
};

export default function StoreCartRoute() {
  return <ShoppingCartPage />;
}
