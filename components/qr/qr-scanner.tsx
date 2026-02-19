"use client";

import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function QrScanner() {
  const router = useRouter();

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: 250 }, false);
    scanner.render(
      (decodedText) => {
        try {
          const url = new URL(decodedText);
          if (url.pathname.startsWith("/items/")) {
            router.push(url.pathname);
          }
        } catch {
          // QR inválido para este sistema
        }
      },
      () => undefined
    );

    return () => {
      scanner.clear().catch(() => undefined);
    };
  }, [router]);

  return <div id="reader" className="w-full max-w-lg" />;
}
