import "./globals.css";
import MiniKitProvider from "@/components/MiniKitProvider";

import Tabs from "@/components/Tabs";

export const metadata = {
  title: "Harbinger",
  description: "Mini app de alertas y tokens del ecosistema World Chain",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        {/* Ajuste para vista dentro del WebView de World App */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover"
        />
      </head>

      <body className="bg-black text-white flex flex-col min-h-screen">
  {/* Proveedor de autenticación y conexión MiniKit */}
  <MiniKitProvider>
    <main className="flex-1 overflow-y-auto">{children}</main>
    <footer className="fixed bottom-0 left-0 w-full border-t border-zinc-800 bg-black/80 backdrop-blur-md">
      <Tabs />
    </footer>
  </MiniKitProvider>
</body>

    </html>
  );
}
