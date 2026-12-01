import Image from "next/image";

const clientLogos = [
  { src: "/logos/21G_transparent.png", name: "21G", width: 160, height: 80 },
  { src: "/logos/Heim_Logo_1B_RGB_schwarz_26.png", name: "Heim", width: 160, height: 80 },
  { src: "/logos/SwissQuant_transparent.png", name: "SwissQuant", width: 160, height: 80 },
  { src: "/logos/autofox_26.svg", name: "Autofox", width: 160, height: 80 },
  { src: "/logos/chimpy-logo_26.svg", name: "Chimpy", width: 160, height: 80 },
  { src: "/logos/ec-promo_26.png", name: "EC Promo", width: 160, height: 80 },
  { src: "/logos/histocom_26.svg", name: "Histocom", width: 160, height: 80 },
  { src: "/logos/logo-blumer-partner_26.svg", name: "Blumer Partner", width: 160, height: 80 },
  { src: "/logos/logo-sah-zuerich-cropped-small_26.svg", name: "SAH Zürich", width: 160, height: 80 },
];

export function ClientLogos({ label }: { label: string }) {
  return (
    <section aria-label={label} className="border-y border-line">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-8 sm:px-8">
        <p className="label-mono mb-6 text-mist">{label}</p>
        <ul className="grid grid-cols-3 items-center gap-x-6 gap-y-5 sm:grid-cols-5 lg:grid-cols-9">
          {clientLogos.map((logo) => (
            <li key={logo.name} className="flex h-12 items-center justify-center">
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                unoptimized={logo.src.endsWith(".svg")}
                className="max-h-10 w-auto max-w-full object-contain opacity-60 grayscale invert transition-opacity duration-300 hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
