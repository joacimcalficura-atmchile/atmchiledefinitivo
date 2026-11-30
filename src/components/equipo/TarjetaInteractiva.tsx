"use client";

import { useRef, useState } from "react";
import type { MiembroEquipo } from "@/data/equipo";

/** Video de bienvenida: no arranca solo (con sonido los navegadores lo bloquean); un toque lo reproduce. */
export function VideoBienvenida({ video, nombre }: { video: NonNullable<MiembroEquipo["video"]>; nombre: string }) {
    const ref = useRef<HTMLVideoElement>(null);
    const [reproduciendo, setReproduciendo] = useState(false);

    return (
        <div className="relative mx-auto aspect-[9/16] max-h-[68vh] w-full overflow-hidden rounded-[22px] bg-black shadow-[0_0_0_1px_#23292f,0_20px_60px_-20px_rgba(23,107,222,0.55)]">
            <video
                ref={ref}
                src={video.src}
                poster={video.poster}
                playsInline
                preload="metadata"
                controls={reproduciendo}
                onEnded={() => setReproduciendo(false)}
                className="block h-full w-full object-cover"
                aria-label={`Video de bienvenida de ${nombre}`}
            />
            {!reproduciendo && (
                <button
                    type="button"
                    onClick={() => {
                        setReproduciendo(true);
                        void ref.current?.play();
                    }}
                    className="absolute inset-0 flex flex-col items-center justify-end gap-2 bg-gradient-to-b from-transparent from-45% to-[#0F1215]/90 p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#16F3E8]"
                    aria-label={`Reproducir el video de bienvenida de ${nombre}`}
                >
                    <span className="my-auto grid h-[68px] w-[68px] place-items-center rounded-full bg-gradient-to-br from-[#176BDE] to-[#16F3E8] shadow-[0_8px_30px_rgba(22,243,232,0.35)]">
                        <svg viewBox="0 0 24 24" fill="#0F1215" className="ml-1 h-[26px] w-[26px]" aria-hidden="true">
                            <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
                        </svg>
                    </span>
                    <span className="text-[15px] font-medium">Mira mi video de bienvenida</span>
                </button>
            )}
        </div>
    );
}

/** Descarga la ficha de contacto (.vcf): el celular ofrece guardarla en sus contactos. */
export function GuardarContacto({ miembro }: { miembro: MiembroEquipo }) {
    const descargar = () => {
        const vcf = [
            "BEGIN:VCARD",
            "VERSION:3.0",
            `N:${miembro.apellido};${miembro.nombrePila};;;`,
            `FN:${miembro.nombre}`,
            "ORG:ATM Chile",
            `TITLE:${miembro.cargo}`,
            `TEL;TYPE=CELL:+${miembro.telefono}`,
            `EMAIL;TYPE=WORK:${miembro.correo}`,
            `URL:https://www.atmchile.com/equipo/${miembro.slug}`,
            "END:VCARD",
        ].join("\r\n");
        const url = URL.createObjectURL(new Blob([vcf], { type: "text/vcard" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = `${miembro.nombre.replace(/\s+/g, "-")}-ATM.vcf`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    return (
        <button
            type="button"
            onClick={descargar}
            className="col-span-2 flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] border border-transparent text-[15px] font-medium text-white [background:linear-gradient(#0F1215,#0F1215)_padding-box,linear-gradient(135deg,#176BDE,#16F3E8)_border-box] active:scale-[0.98]"
        >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M19 8v6M22 11h-6" />
            </svg>
            Guardar contacto
        </button>
    );
}
