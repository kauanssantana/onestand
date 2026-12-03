import React from "react";
import Image from "next/image";
import { siteData } from "../lib/data";
import ScrollReveal from "./ScrollReveal";

export default function DeliverySection() {
  return (
    <section className="delivery-section" id="delivery">
      <div className="delivery-container">
        {/* Cabeçalho da Seção */}
        <ScrollReveal animation="fade-up">
          <div className="text-center">
            <span
              className="menu-badge"
              style={{
                backgroundColor: "rgba(245, 166, 35, 0.15)",
                color: "#f5a623",
              }}
            >
              Peça onde estiver
            </span>
            <h2 className="menu-title !text-white mt-2">
              Opções de <span className="text-secondary">Delivery</span>
            </h2>
            <p className="menu-subtitle !text-white text-sm mt-3 mb-6 md:mb-8 max-w-xl mx-auto opacity-80">
              Quer curtir o sabor grelhado no fogo em casa? Escolha a sua
              plataforma favorita clicando abaixo ou venha retirar com a gente!
            </p>
          </div>
        </ScrollReveal>

        {/* Grade centralizada com Zoom In em cascata */}
        <div className="delivery-grid">
          {siteData.deliveryOptions.map((option, index) => (
            <ScrollReveal
              key={option.id}
              animation="zoom-in"
              delay={index * 100}
              className="delivery-grid-item"
            >
              <a
                href={option.link}
                target={option.target}
                rel={option.target === "_blank" ? "noopener noreferrer" : undefined}
                className="delivery-card group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="flex flex-col items-center justify-between h-full text-center">
                  <div className="delivery-logo-box">
                    <Image
                      src={option.logoUrl}
                      alt={`Logo ${option.name}`}
                      width={64}
                      height={64}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Textos dos Cards */}
                  <div className="flex-grow">
                    <h3 className="delivery-card-title">{option.name}</h3>
                    <p className="delivery-card-desc line-clamp-3">
                      {option.desc}
                    </p>
                  </div>

                  {/* Botão Visual */}
                  <div className="btn-primary delivery-card-cta">
                    {option.cta}
                  </div>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
