"use client";

import { useSyncExternalStore } from "react";
import { LockKeyhole, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { getProductHref, slugify } from "./products";

const STORAGE_KEY = "astromul_store_cart_v1";
const CART_EVENT = "astromul-cart-updated";

export const AVAILABLE_COUPONS = [
  {
    code: "ASTRO550",
    label: "Flat ₹550 off on orders above ₹5,000",
    type: "flat",
    value: 550,
    minOrder: 5000,
  },
  {
    code: "VEDIC10",
    label: "10% off on energized sacred items",
    type: "percent",
    value: 10,
  },
  {
    code: "SHIVA200",
    label: "Flat ₹200 off on orders above ₹2,000",
    type: "flat",
    value: 200,
    minOrder: 2000,
  },
];

export const INITIAL_CART_STATE = {
  items: [],
  saved: [],
};

let cachedRaw = null;
let cachedSnapshot = INITIAL_CART_STATE;

function readStorage() {
  if (typeof window === "undefined") return INITIAL_CART_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedSnapshot = INITIAL_CART_STATE;
      return INITIAL_CART_STATE;
    }
    if (raw === cachedRaw) return cachedSnapshot;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.items) && Array.isArray(parsed.saved)) {
      cachedRaw = raw;
      cachedSnapshot = parsed;
      return cachedSnapshot;
    }
  } catch {
    // Fallback to initial state if storage is unavailable or invalid
  }
  return INITIAL_CART_STATE;
}

function writeStorage(nextState) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(nextState);
    cachedRaw = raw;
    cachedSnapshot = nextState;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    cachedSnapshot = nextState;
    window.dispatchEvent(new Event(CART_EVENT));
  }
}

function subscribeCart(callback) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(CART_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CART_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function getCartSnapshot() {
  return readStorage();
}

function getServerCartSnapshot() {
  return INITIAL_CART_STATE;
}

export function useStoreCart() {
  return useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );
}

function parseNumericPrice(value, fallback = 1250) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const parsed = Number(String(value || "").replace(/\D/g, ""));
  return parsed > 0 ? parsed : fallback;
}

export function addItemToCart({
  title,
  categorySlug = "rudraksha",
  slug,
  href,
  eyebrow = "VEDIC ESSENTIALS",
  image = "/images/feature-p1.svg",
  variant = "Standard",
  badgeText = "Lab Verified",
  price,
  oldPrice,
  quantity = 1,
}) {
  const current = readStorage();
  const itemSlug = slug || slugify(title);
  const itemHref = href || getProductHref(title, categorySlug);
  const id = `${itemSlug}::${variant}`;
  const numericPrice = parseNumericPrice(price, 1250);
  const numericOldPrice = parseNumericPrice(oldPrice, numericPrice);

  const existingIndex = current.items.findIndex((item) => item.id === id);
  let nextItems;
  if (existingIndex >= 0) {
    nextItems = current.items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
        : item,
    );
  } else {
    nextItems = [
      ...current.items,
      {
        id,
        slug: itemSlug,
        categorySlug,
        href: itemHref,
        eyebrow,
        title,
        image,
        variant,
        badgeText,
        price: numericPrice,
        oldPrice: numericOldPrice,
        quantity,
      },
    ];
  }

  writeStorage({ ...current, items: nextItems });
}

export function updateCartQuantity(id, delta) {
  const current = readStorage();
  const nextItems = current.items.map((item) =>
    item.id === id
      ? {
          ...item,
          quantity: Math.max(1, Math.min(10, item.quantity + delta)),
        }
      : item,
  );
  writeStorage({ ...current, items: nextItems });
}

export function removeCartItem(id) {
  const current = readStorage();
  writeStorage({
    ...current,
    items: current.items.filter((item) => item.id !== id),
  });
}

export function saveCartItemForLater(id) {
  const current = readStorage();
  const target = current.items.find((item) => item.id === id);
  if (!target) return;
  const alreadySaved = current.saved.some((item) => item.id === target.id);
  writeStorage({
    items: current.items.filter((item) => item.id !== id),
    saved: alreadySaved ? current.saved : [target, ...current.saved],
  });
}

export function moveSavedItemToCart(id) {
  const current = readStorage();
  const target = current.saved.find((item) => item.id === id);
  if (!target) return;
  const existsInCart = current.items.some((item) => item.id === target.id);
  writeStorage({
    items: existsInCart
      ? current.items.map((item) =>
          item.id === target.id
            ? { ...item, quantity: Math.min(10, item.quantity + 1) }
            : item,
        )
      : [...current.items, { ...target, quantity: 1 }],
    saved: current.saved.filter((item) => item.id !== id),
  });
}

export function removeSavedItem(id) {
  const current = readStorage();
  writeStorage({
    ...current,
    saved: current.saved.filter((item) => item.id !== id),
  });
}

export function clearCartItems() {
  const current = readStorage();
  writeStorage({ ...current, items: [] });
}

export const CART_TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Authentic & Verified",
    description: "Lab-certified gemstones & sacred items",
  },
  {
    icon: LockKeyhole,
    title: "Secure Payments",
    description: "256-bit encrypted gateway",
  },
  {
    icon: Sparkles,
    title: "Quality Checked",
    description: "Energized by certified pandits",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description: "Insured & trackable shipping",
  },
];
