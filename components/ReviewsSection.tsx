"use client";

import React from "react";
import { Quote, ExternalLink } from "lucide-react";
import { siteData } from "../lib/data";
import ScrollReveal from "./ScrollReveal";

export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: "Kamilla Koch",
      role: "Local Guide",
      text: "Amei e voltarei mais vezes! Lanches deliciosos e ambiente muito bom também. O pedido é feito no totem e chega muito rápido na mesa, trazido por um robô fofinho rsrs",
      rating: 5,
    },
    {
      id: 2,
      name: "Lary Souza",
      role: "Cliente",
      text: "Tudo muito bom e saboroso, perfeito pra um dia querer sair e comer algo gostoso perto de casa.",
      rating: 5,
    },
    {
      id: 3,
      name: "marcio Lima",
      role: "Local Guide",
      text: "Gostei muito dos hambúrgueres, atendimento e ambiente. O pedido sai incrivelmente rápido. Grata surpresa!",
      rating: 5,
    },
    {
      id: 4,
      name: "Bertha Samuel",
      role: "Local Guide",
      text: "Uma das melhores hambúrguerias da região. Hambúrguer extremamente saboroso, batatas sempre crocantes, mesmo no delivery e os anéis de cebola e palitos de mussarela são espetaculares.",
      rating: 5,
    },
    {
      id: 5,
      name: "Giovanna Meneses",
      role: "Cliente",
      text: "Muito bom, super rápido !! Em menos de 5 minutos nosso lanche estava pronto, parabéns !",
      rating: 5,
    },
    {
      id: 6,
      name: "Patricia Santos",
      role: "Local Guide",
      text: "Maravilhoso, saboroso, bem embalado. Super rápido a entrega. Motoboy super educado também.",
      rating: 5,
    },
  ];

  /* Os clones agora recebem uma classe dedicada "review-clone" em vez do md:hidden do Tailwind */
  const allReviews = [
    ...reviews.map((r) => ({
      ...r,
      uniqueKey: `orig-${r.id}`,
      cloneClass: "",
    })),
    ...reviews.map((r) => ({
      ...r,
      uniqueKey: `clone-${r.id}`,
      cloneClass: "review-clone",
    })),
  ];

  return (
    <section
      className="reviews-section relative"
      id="avaliacoes"
      style={{ overflow: "clip" }}
    >
      <div className="reviews-container relative z-10">
        <ScrollReveal animation="fade-up">
          <h2 className="menu-title mb-2 text-center">
            O que dizem <span className="text-[var(--color-primary)]">Nossos Clientes</span>
          </h2>
          <p className="menu-subtitle mb-8 md:mb-12 text-center">
            A opinião real de quem já provou a experiência One Stand.
          </p>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={200}>
          <div className="reviews-wrapper">
            <div className="reviews-grid">
              {allReviews.map((rev) => (
                <div
                  key={rev.uniqueKey}
                  aria-hidden={Boolean(rev.cloneClass)}
                  className={`review-card h-full ${rev.cloneClass}`}
                >
                  <div
                    className="absolute top-6 right-6 text-gray-100 pointer-events-none"
                    aria-hidden="true"
                  >
                    <Quote size={48} className="fill-current opacity-70" />
                  </div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <div
                        className="text-[#b45309] text-xl mb-4 tracking-widest"
                        aria-label={`Avaliação: ${rev.rating} de 5 estrelas`}
                      >
                        <span aria-hidden="true">{"★".repeat(rev.rating)}</span>
                      </div>
                      <p className="text-gray-700 italic text-base leading-relaxed mb-6">
                        “{rev.text}”
                      </p>
                    </div>

                    <div className="mt-auto pt-4 border-t border-gray-100 flex flex-col">
                      <h3 className="text-[#3a1010] font-bold text-lg">
                        {rev.name}
                      </h3>
                      <span className="text-xs font-semibold text-gray-600 mt-1 uppercase tracking-widest">
                        {rev.role}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={300}>
          <div className="flex justify-center mt-8 md:mt-12 pb-2 md:pb-8">
            <a
              href={siteData.company.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 px-8 md:px-10 py-3.5 md:py-4 rounded-full border-2 border-[#3a1010] text-[#3a1010] font-bold text-[14px] md:text-[15px] no-underline transition-all duration-300 hover:bg-[#3a1010] hover:text-white focus-visible:bg-[#3a1010] focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3a1010]"
            >
              VER TODAS AS AVALIAÇÕES NO GOOGLE
              <ExternalLink
                size={20}
                aria-hidden="true"
                className="group-hover:scale-110 transition-transform"
              />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
