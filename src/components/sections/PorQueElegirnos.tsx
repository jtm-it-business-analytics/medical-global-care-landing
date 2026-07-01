"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

const pilares = [
  {
    titulo: "Profesional",
    desc: "Lenguaje preciso, respaldado por criterio médico. Sin promesas exageradas, priorizamos resultados verificables y naturales. Cada tratamiento parte de un diagnóstico riguroso.",
    delay: 0.04,
    bg: "#F5EFE6",
    textColor: "#CCA78F",
    descColor: "rgba(0,0,0,.60)",
    accentLine: "rgba(204,167,143,.45)",
    extraPadding: false,
  },
  {
    titulo: "Cercana",
    desc: "Trato cálido y empático, sin perder formalidad. Nos dirigimos a las personas, no solo a los procedimientos. Cada paciente merece sentirse escuchado.",
    delay: 0.12,
    bg: "#F5EFE6",
    textColor: "#CCA78F",
    descColor: "rgba(0,0,0,.60)",
    accentLine: "rgba(204,167,143,.45)",
    extraPadding: true,
  },
  {
    titulo: "Exclusiva",
    desc: "Posicionamiento premium: atención personalizada, resultados de excelencia, experiencia diferenciada. Porque tu piel merece lo mejor.",
    delay: 0.20,
    bg: "#F5EFE6",
    textColor: "#CCA78F",
    descColor: "rgba(0,0,0,.60)",
    accentLine: "rgba(204,167,143,.45)",
    extraPadding: false,
  },
];

export function PorQueElegirnos() {
  return (
    <section
      style={{
        position: "relative",
        background: "#F5EFE6",
        color: "#000000",
        padding: "clamp(80px,13vh,150px) clamp(20px,5vw,72px)",
        overflow: "hidden",
      }}
    >
      {/* Decorative isotipo rings */}
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{ position: "absolute", bottom: "-18vh", right: "-8vw" }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={560}
          height={560}
          style={{
            width: "min(58vh,560px)",
            height: "auto",
            opacity: 0.06,
            mixBlendMode: "multiply",
          }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{ position: "absolute", top: "-12%", left: "-5%" }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={300}
          height={300}
          style={{
            width: "min(32vh,300px)",
            height: "auto",
            opacity: 0.05,
            mixBlendMode: "multiply",
          }}
        />
      </div>

      <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
        {/* Section label + heading */}
        <motion.div
          style={{ maxWidth: "fit-content", marginBottom: "clamp(52px,8vh,96px)" }}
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
              Por qué elegirnos
            </span>
          </div>
          <h2
            className="font-playfair font-medium m-0 leading-[1.05] tracking-[-0.01em]"
            style={{ fontSize: "clamp(2rem,4.8vw,3.9rem)", color: "#000000" }}
          >
            Tres principios detrás de{" "}
            <span className="italic" style={{ color: "#CCA78F" }}>cada decisión</span>
          </h2>
        </motion.div>

        {/* Colored cards — 3-col desktop, stacked mobile */}
        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: "clamp(12px,1.8vw,18px)", alignItems: "stretch" }}
        >
          {pilares.map((pilar) => (
            <motion.div
              key={pilar.titulo}
              className="flex flex-col"
              style={{
                background: pilar.bg,
                border: "1px solid rgba(204, 167, 143, 0.35)",
                borderRadius: "2px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                padding: pilar.extraPadding
                  ? "clamp(40px,5.5vw,60px) clamp(24px,3vw,40px)"
                  : "clamp(32px,4.5vw,48px) clamp(24px,3vw,40px)",
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease, delay: pilar.delay }}
              whileHover={{
                y: -4,
                transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              {/* Title */}
              <h3
                className="font-playfair font-medium m-0 leading-[1.05]"
                style={{
                  fontSize: "clamp(1.35rem,2.2vw,1.9rem)",
                  color: pilar.textColor,
                  marginBottom: "12px",
                }}
              >
                {pilar.titulo}
              </h3>
              {/* Thin accent line */}
              <div
                style={{
                  width: "32px",
                  height: "1px",
                  background: pilar.accentLine,
                  marginBottom: "18px",
                }}
              />
              {/* Description */}
              <p
                className="font-montserrat leading-[1.72] m-0"
                style={{
                  fontSize: "clamp(.9rem,1.05vw,1rem)",
                  color: pilar.descColor,
                }}
              >
                {pilar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
