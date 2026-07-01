"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

export function CTAFinal() {
  return (
    <section
      className="relative overflow-hidden text-center"
      style={{
        background: "#F5EFE6",
        padding: "clamp(96px,16vh,180px) clamp(20px,5vw,72px)",
      }}
    >
      {/* Isotipo watermark centered */}
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={760}
          height={760}
          style={{
            width: "min(86vh, 760px)",
            height: "auto",
            opacity: 0.06,
            mixBlendMode: "multiply",
          }}
        />
      </div>
      {/* Off-center accent rings */}
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{ position: "absolute", bottom: "-20%", left: "-5%", width: "min(48vh,420px)", opacity: 0.05 }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={420}
          height={420}
          style={{ width: "100%", height: "auto", mixBlendMode: "multiply" }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{ position: "absolute", top: "-18%", right: "-4%", width: "min(32vh,280px)", opacity: 0.04 }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={280}
          height={280}
          style={{ width: "100%", height: "auto", mixBlendMode: "multiply" }}
        />
      </div>

      <motion.div
        className="relative z-[2] mx-auto text-center"
        style={{ maxWidth: "fit-content" }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease }}
      >
        <p
          className="font-montserrat uppercase tracking-[.4em]"
          style={{
            margin: 0,
            marginBottom: "clamp(22px,4vh,38px)",
            fontSize: ".7rem",
            color: "#CCA78F",
          }}
        >
          Tu piel merece lo mejor
        </p>

        <h2
          className="font-playfair font-medium text-mgc-black m-0 leading-[1] tracking-[-0.01em]"
          style={{ fontSize: "clamp(2.6rem,7vw,6rem)", marginBottom: "clamp(36px,6vh,56px)" }}
        >
          <span className="block">Cuidamos tu salud,</span>
          <span className="block italic" style={{ color: "#CCA78F" }}>realzamos tu belleza</span>
        </h2>

        <p
          className="font-montserrat font-bold uppercase tracking-[.28em] m-0"
          style={{
            fontSize: "clamp(1.1rem,2.2vw,1.8rem)",
            marginBottom: "clamp(28px,4.5vh,44px)",
            color: "#CCA78F",
          }}
        >
          Atención con previa cita
        </p>

        <a
          href="https://wa.me/51995571195?text=Hola%2C%20quisiera%20reservar%20una%20cita%20en%20Medical%20Global%20Care"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-[14px] bg-[#CCA78F] text-[#F5EFE6] font-montserrat font-semibold uppercase no-underline transition-[background,transform] duration-300 hover:bg-[#B8937B] hover:-translate-y-[2px]"
          style={{ fontSize: ".74rem", letterSpacing: ".22em", padding: "20px 40px" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Reserva tu cita hoy
        </a>
      </motion.div>
    </section>
  );
}
