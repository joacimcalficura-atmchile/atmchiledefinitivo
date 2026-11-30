/**
 * Tarjetas de presentación NFC del equipo.
 *
 * Cada tarjeta física lleva un chip NFC (y un QR) grabado con
 * https://www.atmchile.com/equipo/<slug>. Ese enlace queda impreso para
 * siempre: un slug publicado NO se cambia ni se borra; si alguien deja ATM,
 * su página se reemplaza por una genérica, no se elimina la ruta.
 *
 * Los datos de contacto son los que la propia persona aprobó para su tarjeta.
 */

export interface MiembroEquipo {
    readonly slug: string;
    readonly nombre: string;
    /** Nombre + apellido para la ficha de contacto (vCard). */
    readonly nombrePila: string;
    readonly apellido: string;
    readonly cargo: string;
    readonly bio: string;
    /** Formato wa.me / tel, sin «+». */
    readonly telefono: string;
    readonly telefonoVisible: string;
    readonly correo: string;
    /** Video vertical de bienvenida (en /public). Sin video, la página igual funciona. */
    readonly video?: { readonly src: string; readonly poster: string };
}

export const EQUIPO: readonly MiembroEquipo[] = [
    {
        slug: "alberto",
        nombre: "Alberto Castillo",
        nombrePila: "Alberto",
        apellido: "Castillo",
        cargo: "CFO · Socio de ATM Chile",
        bio: "Acompaño a las empresas a ordenar sus números y a crecer con software hecho a su medida.",
        telefono: "56950536942",
        telefonoVisible: "+56 9 5053 6942",
        correo: "alberto.castillo@atmchile.cl",
        video: { src: "/equipo/alberto/video.mp4", poster: "/equipo/alberto/poster.jpg" },
    },
];

export function buscarMiembro(slug: string): MiembroEquipo | undefined {
    return EQUIPO.find((m) => m.slug === slug);
}
