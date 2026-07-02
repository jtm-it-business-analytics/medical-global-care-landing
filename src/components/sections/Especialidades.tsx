"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

const especialidades = [
  {
    n: "01",
    nombre: "Dermatología Regenerativa",
    desc: "Tratamientos enfocados en la renovación y recuperación natural de la piel.",
    image: "/images/servicios/terapia-regenerativa-card.jpg",
    delay: 0.04,
  },
  {
    n: "02",
    nombre: "Dermatología Estética",
    desc: "Procedimientos orientados a realzar la belleza y mejorar la apariencia de la piel.",
    image: "/images/servicios/dermatologia-estetica-card.jpg",
    delay: 0.10,
  },
  {
    n: "03",
    nombre: "Dermatología Clínica",
    desc: "Diagnóstico y tratamiento de afecciones dermatológicas en general.",
    image: "/images/servicios/dermatologia-clinica-card.jpg",
    delay: 0.16,
    objectPosition: "center 15%",
  },
  {
    n: "04",
    nombre: "Dermatología Quirúrgica",
    desc: "Procedimientos quirúrgicos especializados en piel y anexos cutáneos.",
    image: "/images/servicios/dermatologia-quirurgica-card.jpg",
    delay: 0.22,
  },
  {
    n: "05",
    nombre: "Dermatología Oncológica",
    desc: "Prevención, detección y tratamiento de cáncer de piel.",
    image: "/images/servicios/dermatologia-oncologica-card.jpg",
    delay: 0.28,
  },
];

type BezierEase = [number, number, number, number];
const hoverEase: BezierEase = [0.22, 1, 0.36, 1];

const bgVariants = {
  idle: { scale: 1 },
  hover: { scale: 1.06, transition: { duration: 0.65, ease: hoverEase } },
};

const overlayVariants = {
  idle: { opacity: 1 },
  hover: { opacity: 1 },
};

const descVariants = {
  idle: { opacity: 0, y: 8 },
  hover: { opacity: 1, y: 0, transition: { duration: 0.35, ease: hoverEase } },
};

interface CardProps {
  esp: (typeof especialidades)[number];
  featured?: boolean;
}

function EspecialidadCard({ esp, featured = false }: CardProps) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  useEffect(() => {
    setIsTouchDevice(!window.matchMedia("(hover: hover)").matches);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease, delay: esp.delay }}
      className={featured ? "sm:row-span-2" : ""}
    >
      <motion.div
        className="relative overflow-hidden h-full cursor-default"
        initial="idle"
        animate={isTouchDevice ? "hover" : "idle"}
        whileHover="hover"
      >
        {/* Photo background with zoom-on-hover */}
        <motion.div
          className="absolute inset-0"
          variants={bgVariants}
        >
          <Image
            src={esp.image}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={esp.objectPosition ? { objectPosition: esp.objectPosition } : undefined}
          />
        </motion.div>
        {/* Dark overlay */}
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(13,13,13,.82) 0%, rgba(13,13,13,.3) 55%, rgba(13,13,13,.08) 100%)",
          }}
          variants={overlayVariants}
        />
        {/* Content */}
        <div
          className="absolute inset-0 flex flex-col justify-end"
          style={{ padding: "clamp(20px,2.4vw,32px)" }}
        >
          <span
            className="font-montserrat text-mgc-cream/50 tracking-[.15em] block"
            style={{ fontSize: ".65rem", marginBottom: "10px" }}
          >
            {esp.n}
          </span>
          <h3
            className="font-playfair font-medium text-mgc-cream m-0 leading-[1.08]"
            style={{
              fontSize: featured
                ? "clamp(1.55rem,2.8vw,2.4rem)"
                : "clamp(1.15rem,1.8vw,1.65rem)",
              marginBottom: "10px",
            }}
          >
            {esp.nombre}
          </h3>
          <motion.p
            className="font-montserrat text-mgc-cream/75 leading-[1.6] m-0"
            style={{ fontSize: ".88rem", maxWidth: "36ch" }}
            variants={descVariants}
          >
            {esp.desc}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Especialidades() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "#FFFFFF",
        padding: "clamp(80px,13vh,150px) clamp(20px,5vw,72px)",
      }}
    >
      {/* Decorative isotipo rings */}
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{ position: "absolute", bottom: "-22vh", left: "-16vw" }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={720}
          height={720}
          style={{
            width: "min(70vh, 720px)",
            height: "auto",
            opacity: 0.05,
            mixBlendMode: "multiply",
          }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{ position: "absolute", top: "-14%", right: "-7%" }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={380}
          height={380}
          style={{
            width: "min(38vh,380px)",
            height: "auto",
            opacity: 0.04,
            mixBlendMode: "multiply",
          }}
        />
      </div>

      <div className="relative" style={{ maxWidth: "1320px", margin: "0 auto" }}>
        {/* Section label + heading */}
        <motion.div
          style={{ marginBottom: "clamp(44px,7vh,80px)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
        >
          <div
            className="flex items-baseline gap-[18px]"
            style={{ marginBottom: "28px" }}
          >
            <span
              className="font-montserrat uppercase tracking-[.4em]"
              style={{ fontSize: ".7rem", color: "#A07B2A" }}
            >
              Cinco especialidades
            </span>
            <span
              className="flex-1"
              style={{ height: "1px", background: "rgba(201,169,97,.35)" }}
            />
          </div>
          <h2
            className="font-playfair font-medium text-mgc-black m-0 leading-[1.04] tracking-[-0.01em]"
            style={{ maxWidth: "fit-content", fontSize: "clamp(2rem,4.6vw,3.8rem)" }}
          >
            Cuidado dermatológico en{" "}
            <span className="italic text-mgc-pink">todas sus dimensiones</span>
          </h2>
        </motion.div>

        {/* Card grid — col 1 featured (row-span-2), cols 2-3 fill 2×2 */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          style={{ gridAutoRows: "clamp(240px,34vh,320px)" }}
        >
          {especialidades.map((esp, i) => (
            <EspecialidadCard key={esp.n} esp={esp} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
