"use client";

import { usePathname } from "next/navigation";

/**
 * Las páginas /equipo/<slug> se abren al acercar el celular a una tarjeta
 * NFC: son una tarjeta digital a pantalla completa. Ahí la barra de
 * navegación, el chat y el WhatsApp flotante del sitio taparían el video y
 * los botones de la persona, así que no se muestran.
 */
export function OcultarEnTarjeta({ children }: { children: React.ReactNode }) {
    const pathname = usePathname() ?? "/";
    if (pathname.startsWith("/equipo/")) return null;
    return <>{children}</>;
}
