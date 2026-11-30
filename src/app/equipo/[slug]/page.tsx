import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EQUIPO, buscarMiembro } from "@/data/equipo";
import { SITE } from "@/data/site";
import { GuardarContacto, VideoBienvenida } from "@/components/equipo/TarjetaInteractiva";

/**
 * Tarjeta digital que abre el chip NFC de la tarjeta física de cada persona.
 * Se ve a pantalla completa (sin la navegación del sitio, ver OcultarEnTarjeta)
 * y está pensada para el celular de quien acaba de recibir la tarjeta.
 */

interface PageProps {
    params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return EQUIPO.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const miembro = buscarMiembro(slug);
    if (!miembro) return {};
    return {
        title: `${miembro.nombre} · ${miembro.cargo.split(" · ")[0]}`,
        description: `${miembro.nombre}, ${miembro.cargo}. ${miembro.bio}`,
        alternates: { canonical: `/equipo/${miembro.slug}` },
        // Es una tarjeta personal con teléfono directo: se comparte en mano, no se indexa.
        robots: { index: false, follow: true },
        openGraph: {
            title: `${miembro.nombre} | ATM Chile`,
            description: miembro.bio,
            url: `/equipo/${miembro.slug}`,
            images: miembro.video ? [{ url: miembro.video.poster }] : undefined,
        },
    };
}

const SERVICIOS = [
    { t: "CRM con inteligencia artificial", d: "Ventas, WhatsApp, correo y clientes en un solo lugar." },
    { t: "ERP y facturación electrónica", d: "Inventario, ventas y tributación bajo control." },
    { t: "Software a medida y leasing", d: "Lo construimos para tu negocio y lo pagas en cuotas." },
    { t: "Sitios web y tiendas en línea", d: "Con pasarela de pago y un agente que atiende por WhatsApp." },
];

const boton =
    "flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] text-[15px] font-medium text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16F3E8]";

export default async function TarjetaEquipoPage({ params }: PageProps) {
    const { slug } = await params;
    const miembro = buscarMiembro(slug);
    if (!miembro) notFound();

    const saludo = encodeURIComponent(`Hola ${miembro.nombrePila}, vi tu tarjeta de ATM.`);

    return (
        // -mt-24 compensa el pt-24 que el layout reserva para la barra de navegación (aquí oculta).
        <div className="relative -mt-24 min-h-screen bg-[#0F1215] font-light text-[#E8E8E8]">
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 bg-[url('/equipo/patron-atm.png')] bg-[length:420px] bg-center opacity-[0.045]"
            />
            <div className="relative mx-auto max-w-[460px] px-4 pb-[calc(32px+env(safe-area-inset-bottom))] pt-5">
                <header className="mb-[18px] flex items-center justify-between">
                    <Link href="/" aria-label="Ir a atmchile.com">
                        <Image src="/logos/ATM_logo_white.png" alt="ATM" width={84} height={34} className="h-7 w-auto" priority />
                    </Link>
                    <span className="rounded-full border border-[#23292f] bg-black px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#16F3E8]">
                        Tarjeta digital
                    </span>
                </header>

                {miembro.video && <VideoBienvenida video={miembro.video} nombre={miembro.nombre} />}

                <section className="mt-[22px]">
                    <h1 className="text-[32px] font-black leading-[1.05] tracking-[-0.01em] text-white">{miembro.nombre}</h1>
                    <p className="mt-1.5 text-sm font-medium uppercase tracking-[0.14em] text-[#16F3E8]">{miembro.cargo}</p>
                    <p className="mt-3 text-base leading-relaxed text-[#cfd0d2]">{miembro.bio}</p>
                </section>

                <nav aria-label={`Contactar a ${miembro.nombre}`} className="mt-5 grid grid-cols-2 gap-2.5">
                    <a
                        href={`https://wa.me/${miembro.telefono}?text=${saludo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${boton} col-span-2 bg-[#176BDE]`}
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.2-.3-.2-.5-.3z" />
                        </svg>
                        Escríbeme por WhatsApp
                    </a>
                    <a href={`tel:+${miembro.telefono}`} className={`${boton} border border-[#4d4b53] bg-[#3F3D44]`} aria-label={`Llamar al ${miembro.telefonoVisible}`}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                        </svg>
                        Llamar
                    </a>
                    <a href={`mailto:${miembro.correo}`} className={`${boton} border border-[#4d4b53] bg-[#3F3D44]`} aria-label={`Escribir a ${miembro.correo}`}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="m22 7-10 6L2 7" />
                        </svg>
                        Correo
                    </a>
                    <GuardarContacto miembro={miembro} />
                </nav>

                <section className="mt-7 rounded-[18px] border border-l-[3px] border-[#23292f] border-l-[#16F3E8] bg-[#161a1e] px-[18px] py-5">
                    <h2 className="text-[19px] font-black text-white">Qué hacemos en ATM</h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#cfd0d2]">
                        Somos tu asesor tecnológico 360: evaluamos, diagnosticamos y resolvemos los retos digitales de tu empresa, a tu medida.
                    </p>
                    <ul className="mt-3.5 grid gap-2.5">
                        {SERVICIOS.map((s, i) => (
                            <li key={s.t} className="flex items-start gap-3 text-[15px] leading-snug">
                                <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-[9px] border border-[#2b3238] bg-[#0F1215] text-[13px] font-black text-[#16F3E8]" aria-hidden="true">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <span>
                                    <b className="block font-medium text-white">{s.t}</b>
                                    <span className="text-[13.5px] text-[#A09DA0]">{s.d}</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                    <Link href="/servicios" className={`${boton} mt-4 bg-[#3F3D44]`}>
                        Conoce nuestros servicios
                    </Link>
                </section>

                <footer className="mt-7 text-center">
                    <span className="inline-block rounded-[10px] border-2 border-transparent px-4 py-[7px] font-slab text-[13px] font-medium tracking-[0.2em] text-white [background:linear-gradient(#0F1215,#0F1215)_padding-box,linear-gradient(135deg,#176BDE,#16F3E8)_border-box]">
                        A TU MEDIDA
                    </span>
                    <p className="mt-3 text-[12.5px] text-[#A09DA0]">
                        {SITE.legalName} · {SITE.address}
                    </p>
                </footer>
            </div>
        </div>
    );
}
