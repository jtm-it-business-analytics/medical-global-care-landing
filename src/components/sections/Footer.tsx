"use client";

import Image from "next/image";

const redes = [
  {
    nombre: "Facebook",
    href: "https://www.facebook.com/medicalglobalcare",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    nombre: "Instagram",
    href: "https://www.instagram.com/medicalglobalcare",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="igGrad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f09433"/>
            <stop offset="35%" stopColor="#dc2743"/>
            <stop offset="100%" stopColor="#bc1888"/>
          </linearGradient>
        </defs>
        <path fill="url(#igGrad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    nombre: "TikTok",
    href: "https://www.tiktok.com/@medical.global.care",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer
      style={{
        background: "#0D0D0D",
        borderTop: "1px solid rgba(201,169,97,.25)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative isotipo rings */}
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{
          position: "absolute",
          bottom: "-18%",
          right: "-8%",
          width: "min(62vh,580px)",
          height: "auto",
          opacity: 0.05,
          zIndex: 0,
        }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={580}
          height={580}
          style={{ width: "100%", height: "auto", filter: "brightness(0) invert(1)" }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{
          position: "absolute",
          top: "-20%",
          left: "-6%",
          width: "min(34vh,300px)",
          height: "auto",
          opacity: 0.04,
          zIndex: 0,
        }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={300}
          height={300}
          style={{ width: "100%", height: "auto", filter: "brightness(0) invert(1)" }}
        />
      </div>
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding:
            "clamp(56px,9vh,88px) clamp(20px,5vw,72px) clamp(36px,5vh,52px)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Main grid: 3 columns on desktop */}
        <div
          className="grid grid-cols-1 md:grid-cols-4"
          style={{ gap: "clamp(36px,5vw,64px)" }}
        >
          {/* Col 1: Logo + tagline */}
          <div className="flex flex-col" style={{ gap: "20px" }}>
            <Image
              src="/images/logo/logo-completo.png"
              alt="Medical Global Care"
              width={560}
              height={186}
              style={{
                width: "clamp(160px,18vw,220px)",
                height: "auto",
                opacity: 0.9,
              }}
            />
            <p
              className="font-montserrat text-mgc-cream/50 leading-[1.65] m-0"
              style={{ fontSize: ".8rem", maxWidth: "30ch" }}
            >
              Centro de especialidades médicas y estética. Atención
              personalizada con enfoque integral en diagnóstico, tratamiento
              y prevención dermatológica.
            </p>
          </div>

          {/* Col 2: Contacto */}
          <div className="flex flex-col" style={{ gap: "16px" }}>
            <span
              className="font-montserrat uppercase tracking-[.38em]"
              style={{ fontSize: ".62rem", color: "#A07B2A" }}
            >
              Contacto
            </span>
            <a
              href="https://wa.me/51995571195?text=Hola%2C%20quisiera%20reservar%20una%20cita%20en%20Medical%20Global%20Care"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[12px] no-underline transition-colors duration-200"
              style={{ color: "#F5EFE6" }}
              onMouseOver={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#C9A961")
              }
              onMouseOut={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#F5EFE6")
              }
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#25D366"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span className="font-montserrat" style={{ fontSize: ".88rem" }}>
                +51 995 571 195
              </span>
            </a>
          </div>

          {/* Col 2b: Horario */}
          <div className="flex flex-col" style={{ gap: "16px" }}>
            <span
              className="font-montserrat uppercase tracking-[.38em]"
              style={{ fontSize: ".62rem", color: "#A07B2A" }}
            >
              Horario
            </span>
            <p
              className="font-montserrat m-0 leading-[1.7]"
              style={{ fontSize: ".88rem", color: "#F5EFE6" }}
            >
              Lunes a Viernes<br />4:00pm – 8:30pm
            </p>
          </div>

          {/* Col 3: Redes sociales */}
          <div className="flex flex-col" style={{ gap: "16px" }}>
            <span
              className="font-montserrat uppercase tracking-[.38em]"
              style={{ fontSize: ".62rem", color: "#A07B2A" }}
            >
              Redes sociales
            </span>
            <div className="flex flex-col" style={{ gap: "12px" }}>
              {redes.map((red) => (
                <a
                  key={red.nombre}
                  href={red.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-[12px] no-underline transition-colors duration-200"
                  style={{ color: "rgba(245,239,230,.6)" }}
                  onMouseOver={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#F5EFE6")
                  }
                  onMouseOut={(e) =>
                    (
                      (e.currentTarget as HTMLElement).style.color =
                        "rgba(245,239,230,.6)"
                    )
                  }
                >
                  {red.icon}
                  <span
                    className="font-montserrat"
                    style={{ fontSize: ".84rem" }}
                  >
                    {red.nombre}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg,transparent,rgba(201,169,97,.25),transparent)",
            margin: "clamp(32px,5vh,48px) 0 clamp(20px,3vh,28px)",
          }}
        />

        {/* Bottom row */}
        <div className="flex flex-wrap justify-between gap-[10px]">
          <span
            className="font-montserrat"
            style={{ fontSize: ".7rem", color: "rgba(245,239,230,.28)" }}
          >
            © {new Date().getFullYear()} Medical Global Care. Todos los
            derechos reservados.
          </span>
          <span
            className="font-montserrat"
            style={{ fontSize: ".7rem", color: "rgba(245,239,230,.22)" }}
          >
            @medicalglobalcare
          </span>
        </div>
      </div>
    </footer>
  );
}
