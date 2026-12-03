import React from "react";
import Image from "next/image";
import { siteData } from "../lib/data";
import ScrollReveal from "./ScrollReveal";
import BackgroundVideo from "./BackgroundVideo";

export default function Hero() {
  return (
    <section className="hero">
      {/* Vídeo de Fundo em Loop */}
      <BackgroundVideo
        src="/video/hero-bg.mp4"
        poster="/video/hero-poster.webp"
        className="hero-video-bg"
      />

      <div className="hero-overlay"></div>

      <div className="hero-container">
        {/* COLUNA ESQUERDA (TEXTO) */}
        <div className="hero-content relative z-20 mt-10 md:mt-0 text-center md:text-left">
          <ScrollReveal animation="fade-right" delay={100}>
            <h1 className="hero-title">
              Burger feito
              <br />
              <span className="text-secondary">no fogo de verdade</span>
            </h1>
            <p className="hero-subtitle mx-auto md:mx-0">
              Carne suculenta grelhada no fogo, ingredientes sempre frescos e
              uma experiência única para a família com o 1º Robô Garçom do
              Grajaú.
            </p>
            <div className="hero-actions flex justify-center md:justify-start">
              <a
                href={siteData.company.menuLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Fazer Pedido
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* COLUNA DIREITA (IMAGEM) */}
        <div className="hero-image-wrapper mt-12 md:mt-0 flex w-full justify-center md:justify-end relative z-10">
          <ScrollReveal
            animation="zoom-in"
            delay={300}
            className="flex justify-center md:justify-end w-full"
          >
            <Image
              src="/img/burguer-hero.webp"
              alt="Hambúrguer One Stand"
              width={1200}
              height={800}
              priority
              sizes="(max-width: 767px) 95vw, 55vw"
              className="hero-image w-[95%] max-w-[400px] mx-auto block md:mx-0 md:ml-auto md:w-[125%] md:max-w-[900px] md:-mr-[25%] md:-mt-[5%]"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
