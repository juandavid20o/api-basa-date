import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Gestión de Inventario",
  description: "Dashboard profesional de productos",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* Añadimos bg-slate-50 aquí para que toda la aplicación 
        tenga ese fondo profesional gris claro que definimos 
      */}
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <main className="flex-grow">
          {children}
        </main>
      </body>
    </html>
  );
}