"use client";

import { ReactNode, useEffect } from "react";

declare global {
  interface Window {
    MiniKit?: any;
  }
}

export default function MiniKitProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.MiniKit) {
        window.MiniKit.init({
          app_id: "app_01HXYZ1234ABC...", // 🔹 tu ID real de Harbinger
          debug: true,
        });
        console.log("✅ MiniKit inicializado con app_id Harbinger");
      }
    } catch (err) {
      console.error("❌ Error inicializando MiniKit:", err);
    }
  }, []);

  return <>{children}</>;
}
