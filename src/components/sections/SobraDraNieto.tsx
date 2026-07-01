"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

export function SobraDraNieto() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "#F5EFE6",
        padding: "clamp(80px,13vh,150px) 0",
      }}
    >
      {/* Decorative isotipo rings */}
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{ position: "absolute", bottom: "-16vh", right: "-7vw" }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={580}
          height={580}
          style={{
            width: "min(58vh,580px)",
            height: "auto",
            opacity: 0.06,
            mixBlendMode: "multiply",
          }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{ position: "absolute", top: "-10%", left: "-5%" }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={320}
          height={320}
          style={{
            width: "min(34vh,320px)",
            height: "auto",
            opacity: 0.04,
            mixBlendMode: "multiply",
          }}
        />
      </div>

      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "0 clamp(20px,5vw,72px)",
        }}
      >
        {/* Two-column layout */}
        <div
          className="flex flex-col md:flex-row"
          style={{ gap: "clamp(36px,5vw,80px)", alignItems: "flex-start" }}
        >
          {/* Left: photo with name overlay + credentials below */}
          <motion.div
            className="flex flex-col w-full md:w-[42%] flex-shrink-0"
            style={{ gap: "clamp(16px,2vh,22px)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease }}
          >
            {/* Square portrait with name overlaid */}
            <div
              className="relative w-full overflow-hidden"
              style={{
                aspectRatio: "1 / 1",
                border: "1px solid rgba(46,139,122,.25)",
              }}
            >
              <Image
                src="/images/equipo/dra-nieto-perfil-cuadrado.jpg"
                alt="Dra. Giuliana Nieto"
                fill
                className="object-cover"
                style={{ objectPosition: "center top" }}
                sizes="(max-width: 768px) 100vw, 42vw"
              />
              {/* Bottom gradient for name legibility */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(13,13,13,.80) 0%, rgba(13,13,13,.38) 38%, rgba(13,13,13,0) 65%)",
                }}
              />
              {/* Name overlay */}
              <div
                className="absolute bottom-0 left-0 right-0"
                style={{ padding: "clamp(16px,2.4vw,28px)" }}
              >
                <p
                  className="font-playfair font-medium text-mgc-cream m-0 leading-[1.1]"
                  style={{ fontSize: "clamp(1.2rem,2vw,1.65rem)" }}
                >
                  Dra. Giuliana Nieto
                </p>
              </div>
            </div>

            {/* Credentials below photo */}
            <div className="flex flex-col" style={{ gap: "10px" }}>
              <p
                className="font-montserrat m-0 tracking-[.04em]"
                style={{ fontSize: ".75rem", color: "#CCA78F" }}
              >
                CMP 39306 · RNE 27948
              </p>
              <div
                style={{ height: "1px", background: "rgba(46,139,122,.2)" }}
              />
              <p
                className="font-montserrat text-mgc-black/65 leading-[1.65] m-0"
                style={{ fontSize: ".8rem" }}
              >
                Miembro del CILAD, Círculo Iberolatinoamericano de Dermatología
                <br />
                International Society of Dermatology
              </p>
              <p
                className="font-montserrat text-mgc-black/60 leading-[1.65] m-0"
                style={{ fontSize: ".78rem", marginTop: "4px" }}
              >
                Diplomados en Medicina Estética y Psicodermatología (CILAD),
                Terapia Autóloga Regenerativa con certificación europea,
                Seffiline Academy, trainer activo.
              </p>
            </div>
          </motion.div>

          {/* Right: heading + bio only */}
          <div
            className="flex flex-col flex-1 min-w-0"
            style={{ gap: "clamp(28px,4vh,44px)" }}
          >
            {/* Label + heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
            >
              <div
                className="flex items-baseline gap-[16px]"
                style={{ marginBottom: "26px" }}
              >
                <span
                  className="font-montserrat uppercase tracking-[.4em]"
                  style={{ fontSize: ".7rem", color: "#CCA78F" }}
                >
                  Fundadora
                </span>
                <span
                  className="flex-1"
                  style={{ height: "1px", background: "rgba(227,215,207,.55)" }}
                />
              </div>
              <h2
                className="font-playfair font-medium text-mgc-black m-0 leading-[1.04] tracking-[-0.01em]"
                style={{
                  fontSize: "clamp(2rem,4.4vw,3.6rem)",
                  maxWidth: "fit-content",
                }}
              >
                Una visión clara detrás de{" "}
                <span className="italic" style={{ color: "#CCA78F" }}>cada tratamiento</span>
              </h2>
            </motion.div>

            {/* Bio paragraphs */}
            <motion.div
              className="flex flex-col gap-[16px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease, delay: 0.1 }}
            >
              <p
                className="font-montserrat text-mgc-black/78 leading-[1.75] m-0"
                style={{ fontSize: "clamp(1rem,1.1vw,1.12rem)" }}
              >
                Con 13 años de experiencia en dermatología, la Dra. Giuliana
                Nieto dirige Medical Global Care con una formación que combina
                rigor académico y especialización internacional. Se formó como
                médico en la Universidad San Luis Gonzaga de Ica y realizó su
                residencia en dermatología en el Hospital Edgardo Rebagliati
                Martins, además de una etapa de especialización en la Faculdade
                de Medicina do ABC, en Santo André, São Paulo.
              </p>
              <p
                className="font-montserrat text-mgc-black/62 leading-[1.75] m-0"
                style={{ fontSize: "clamp(.95rem,1.05vw,1.05rem)" }}
              >
                Su trayectoria incluye labores como investigadora y asesora, speaker 
                y trainer de laboratorios de relevancia internacional, combinando
                ese respaldo científico con una atención integral, exclusiva y personalizada.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
