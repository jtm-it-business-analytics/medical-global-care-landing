"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

function WaSvg() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        background: "#0D0D0D",
        backgroundImage: [
          "radial-gradient(circle at 88% 20%, rgba(201,169,97,0.28), transparent 42%)",
          "radial-gradient(circle at 95% 90%, rgba(201,169,97,0.16), transparent 50%)",
          "linear-gradient(135deg, rgba(201,169,97,0.06), transparent 60%)",
        ].join(", "),
        overflow: "hidden",
      }}
    >
      {/* Decorative isotipo rings — texture de marca */}
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{
          position: "absolute",
          bottom: "-14%",
          right: "-7%",
          width: "min(72vh,700px)",
          height: "auto",
          opacity: 0.06,
          zIndex: 1,
        }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={700}
          height={700}
          style={{ width: "100%", height: "auto", filter: "brightness(0) invert(1)" }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{
          position: "absolute",
          top: "-22%",
          left: "-10%",
          width: "min(45vh,420px)",
          height: "auto",
          opacity: 0.06,
          zIndex: 1,
        }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={420}
          height={420}
          style={{ width: "100%", height: "auto", filter: "brightness(0) invert(1)" }}
        />
      </div>

      {/* Main content: two zones — flex-col-reverse so logo is top on mobile */}
      <div
        className="relative z-[4] flex-1 flex flex-col-reverse md:flex-row items-center max-w-[1320px] w-full mx-auto box-border"
        style={{
          padding: "clamp(48px,8vh,96px) clamp(20px,5vw,72px) clamp(48px,8vh,96px)",
          gap: "clamp(36px,5vw,72px)",
        }}
      >
        {/* Text zone — left on desktop, bottom on mobile */}
        <div className="flex flex-col" style={{ flex: "1 1 420px" }}>
          <motion.p
            className="font-montserrat font-bold uppercase text-mgc-cream/80 tracking-[.42em]"
            style={{
              fontSize: ".72rem",
              margin: 0,
              marginBottom: "clamp(18px,3.5vh,36px)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.08 }}
          >
            Dermatología · Estética · Salud de la piel
          </motion.p>

          <h1
            className="font-playfair font-medium text-mgc-cream m-0 leading-[.98] tracking-[-0.01em]"
            style={{ fontSize: "clamp(2.7rem,7vw,7rem)" }}
          >
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.16 }}
            >
              Cuidamos tu salud,
            </motion.span>
            <motion.span
              className="block italic font-medium text-mgc-pink"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.32 }}
            >
              realzamos tu belleza
            </motion.span>
          </h1>

          <motion.p
            className="font-montserrat font-bold uppercase text-mgc-cream/80 tracking-[.3em] m-0"
            style={{
              fontSize: ".62rem",
              marginTop: "clamp(24px,4.5vh,48px)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.52 }}
          >
            Especialista en Dermatología
          </motion.p>
        </div>

        {/* Logo + CTA zone — right on desktop, top on mobile */}
        <motion.div
          className="flex flex-col items-center md:items-end"
          style={{ flex: "0 0 auto", gap: "clamp(24px,4vh,36px)" }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease, delay: 0.1 }}
        >
          <Image
            src="/images/logo/logo-completo.png"
            alt="Medical Global Care"
            width={560}
            height={186}
            style={{
              width: "clamp(220px,36vw,500px)",
              height: "auto",
              objectFit: "contain",
            }}
            priority
          />
          <div className="flex flex-col" style={{ width: "max-content", gap: "clamp(16px,2.5vh,24px)" }}>
            <p
              className="font-montserrat font-bold uppercase text-mgc-cream tracking-[.28em] m-0 text-center md:text-right"
              style={{ fontSize: "clamp(1rem,1.6vw,1.4rem)" }}
            >
              Atención previa cita
            </p>
            <a
              href="https://wa.me/51995571195?text=Hola%2C%20quisiera%20reservar%20una%20cita%20en%20Medical%20Global%20Care"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-[14px] bg-[#C9A961] text-[#0D0D0D] font-montserrat font-semibold uppercase no-underline transition-[background,transform] duration-300 hover:bg-[#B8943E] hover:-translate-y-[2px]"
              style={{ fontSize: ".72rem", letterSpacing: ".22em", padding: "18px 32px" }}
            >
              <WaSvg />
              Reservar por WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
