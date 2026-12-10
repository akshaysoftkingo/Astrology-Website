"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "astromul-demo-user";
const AUTH_EVENT = "astromul-auth-updated";

function getAuthSnapshot() {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "signed-in";
  } catch {
    return false;
  }
}

function subscribeAuth(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(AUTH_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(AUTH_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useDemoAuth() {
  return useSyncExternalStore(subscribeAuth, getAuthSnapshot, () => false);
}

export function signInDemo() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, "signed-in");
  } finally {
    window.dispatchEvent(new Event(AUTH_EVENT));
  }
}

export function signOutDemo() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } finally {
    window.dispatchEvent(new Event(AUTH_EVENT));
  }
}
