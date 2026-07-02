"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

const bandImages = [
  { src: "/images/servicios/ambiente-spa.jpg",         pos: "center center" },
  { src: "/images/servicios/equipo-tecnologico.jpg",   pos: "center center" },
  { src: "/images/servicios/procedimiento-facial.jpg", pos: "center center" },
  { src: "/images/servicios/terapia-regenerativa.jpg", pos: "center center" },
];

export function SobreLaMarca() {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setImgIdx((i) => (i + 1) % bandImages.length),
      4000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        background: "#FFFFFF",
        padding: "clamp(80px,13vh,150px) clamp(20px,5vw,72px)",
        overflow: "hidden",
      }}
    >
      {/* Decorative isotipo rings */}
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{
          position: "absolute",
          bottom: "-18vh",
          right: "-8vw",
          width: "min(62vh,620px)",
          opacity: 0.06,
          zIndex: 0,
        }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={620}
          height={620}
          style={{ width: "100%", height: "auto", mixBlendMode: "multiply" }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none select-none"
        style={{
          position: "absolute",
          top: "-12%",
          left: "-6%",
          width: "min(36vh,340px)",
          opacity: 0.05,
          zIndex: 0,
        }}
      >
        <Image
          src="/images/logo/isotipo-512.png"
          alt=""
          width={340}
          height={340}
          style={{ width: "100%", height: "auto", mixBlendMode: "multiply" }}
        />
      </div>
      <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
        {/* Section label */}
        <motion.div
          className="flex items-baseline gap-[18px]"
          style={{ marginBottom: "clamp(36px,6vh,64px)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
        >
          <span
            className="font-montserrat uppercase tracking-[.4em]"
            style={{ fontSize: ".7rem", color: "#A07B2A" }}
          >
            Sobre la marca
          </span>
          <span
            className="flex-1"
            style={{ height: "1px", background: "rgba(201,169,97,.35)" }}
          />
        </motion.div>

        {/* Two-column layout: text left, image right */}
        <div
          className="flex flex-col md:flex-row items-center"
          style={{ gap: "clamp(48px,6vw,88px)" }}
        >
          {/* Left column: heading + body */}
          <div
            className="flex flex-col"
            style={{ flex: "1 1 360px", gap: "clamp(20px,3vh,32px)" }}
          >
            <motion.h2
              className="font-playfair font-medium text-mgc-black m-0 leading-[1.04] tracking-[-0.01em]"
              style={{
                fontSize: "clamp(2rem,5vw,4.1rem)",
                maxWidth: "fit-content",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease, delay: 0.08 }}
            >
              Un centro creado para{" "}
              <span className="italic text-mgc-pink">quienes exigen</span>{"  "}lo
              mejor para su piel
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease, delay: 0.22 }}
            >
              <p
                className="font-montserrat text-mgc-black/70 leading-[1.75] m-0"
                style={{ fontSize: "clamp(1.06rem,1.3vw,1.24rem)", textAlign: "justify" }}
              >
                Somos un centro de especialidades médicas y estética creado para
                ofrecer una atención eficiente, segura y personalizada. Orientado
                a un público que busca la excelencia y la optimización de
                resultados, con tratamientos diseñados a partir de las necesidades
                específicas de cada paciente y un enfoque integral aplicado al
                diagnóstico, tratamiento y prevención.
              </p>
            </motion.div>
          </div>

          {/* Right column: crossfade carousel square */}
          <div className="w-full md:w-auto flex items-center justify-center" style={{ flexShrink: 0 }}>
            <motion.div
              className="relative overflow-hidden w-full aspect-square md:w-[380px] md:h-[380px] lg:w-[480px] lg:h-[480px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease, delay: 0.12 }}
            >
              {/* Stacked images — crossfade via opacity, natural color */}
              {bandImages.map((img, i) => (
                <motion.div
                  key={img.src}
                  className="absolute inset-0"
                  animate={{ opacity: i === imgIdx ? 1 : 0 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                >
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    className="object-cover"
                    style={{ objectPosition: img.pos }}
                    sizes="(max-width: 448px) 85vw, 480px"
                  />
                </motion.div>
              ))}

              {/* Left-fade gradient for quote legibility */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg,rgba(13,13,13,.88) 0%,rgba(13,13,13,.4) 42%,rgba(13,13,13,.08) 100%)",
                }}
              />
              {/* Quote */}
              <div
                className="absolute inset-0 flex items-end"
                style={{ padding: "clamp(24px,5vw,56px)" }}
              >
                <p
                  className="font-playfair italic font-medium text-mgc-cream m-0 leading-[1.18]"
                  style={{
                    maxWidth: "30ch",
                    fontSize: "clamp(1.3rem,2.6vw,2.4rem)",
                  }}
                >
                  Excelencia médica y cuidado integral, en cada detalle.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
