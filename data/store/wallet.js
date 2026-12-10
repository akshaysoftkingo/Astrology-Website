"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "astromul_wallet_balance_v1";
const WALLET_EVENT = "astromul-wallet-updated";
export const INITIAL_WALLET_BALANCE = 2500;

function readBalance() {
  if (typeof window === "undefined") return INITIAL_WALLET_BALANCE;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === null) return INITIAL_WALLET_BALANCE;
    const balance = Number(stored);
    return Number.isFinite(balance) && balance >= 0
      ? balance
      : INITIAL_WALLET_BALANCE;
  } catch {
    return INITIAL_WALLET_BALANCE;
  }
}

function subscribeWallet(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(WALLET_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(WALLET_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useStoreWalletBalance() {
  return useSyncExternalStore(
    subscribeWallet,
    readBalance,
    () => INITIAL_WALLET_BALANCE,
  );
}

export function setStoreWalletBalance(balance) {
  if (typeof window === "undefined") return;
  const nextBalance = Number(balance);
  if (!Number.isFinite(nextBalance) || nextBalance < 0) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(nextBalance));
  } finally {
    window.dispatchEvent(new Event(WALLET_EVENT));
  }
}
