import ShoppingCheckoutPage from "@/components/store/ShoppingCheckoutPage";

export const metadata = {
  title: "Secure Checkout | AstroMul Store",
  description:
    "Confirm your delivery details and securely review your AstroMul Store order.",
};

export default function StoreCheckoutRoute() {
  return <ShoppingCheckoutPage />;
}
