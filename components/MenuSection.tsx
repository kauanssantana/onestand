"use client";

import React, { useState } from "react";
import Image from "next/image";
import { categories, menuItems, siteData } from "../lib/data";
import ScrollReveal from "./ScrollReveal";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("destaques");

  const filteredItems = menuItems.filter(
    (item) => item.categoryId === activeCategory,
  );

  return (
    <section className="menu-section" id="cardapio">
      <div className="menu-container">
        {/* Cabeçalho - Surge de baixo para cima */}
        <ScrollReveal animation="fade-up">
          <div className="menu-header">
            <span className="menu-badge">Grelhado na Brasa</span>
            <h2 className="menu-title text-[var(--color-text-dark)]">
              Nosso <span className="text-[var(--color-primary)]">cardápio</span>
            </h2>
            <p className="menu-subtitle text-[var(--color-text-muted)]">
              Hambúrgueres artesanais feitos com ingredientes selecionados.
              <br />
              <strong className="text-[var(--color-primary)] font-bold">
                Benefícios em comprar direto no nosso site: +20% de desconto em
                relação às Plataformas
              </strong>
            </p>
          </div>
        </ScrollReveal>

        {/* Filtro de Categorias - Acompanha o cabeçalho com leve atraso */}
        <ScrollReveal animation="fade-up" delay={200}>
          <div className="menu-categories-wrapper">
            <div className="menu-category-scroll">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={activeCategory === category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`menu-category-btn ${activeCategory === category.id ? "active" : ""}`}
                >
                  <div className="category-icon-wrapper">
                    <Image
                      src={category.icon}
                      alt=""
                      aria-hidden="true"
                      width={35}
                      height={35}
                      loading="lazy"
                    />
                  </div>
                  <span className="category-label">{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Grid de Produtos - Efeito Cascata */}
        <div className="menu-grid">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <ScrollReveal
                key={item.id}
                animation="fade-up"
                delay={Math.min(index * 100, 300)}
              >
                <div className="menu-card">
                  <div className="menu-card-image">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={370}
                      height={370}
                      sizes="(max-width: 767px) 45vw, 360px"
                      loading="lazy"
                    />
                  </div>

                  <div className="menu-card-content">
                    <div>
                      <div className="menu-card-header">
                        <h3 className="menu-card-title">{item.name}</h3>
                        <span className="menu-card-price">{item.price}</span>
                      </div>
                      <p className="menu-card-desc">{item.description}</p>
                    </div>

                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-center block w-full rounded-lg"
                    >
                      Pedir Agora
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))
          ) : (
            <ScrollReveal animation="fade-up">
              <div className="menu-empty-message text-[var(--color-text-dark)]">
                Em breve adicionaremos opções nesta categoria!
              </div>
            </ScrollReveal>
          )}
        </div>

        {/* CTA Inferior */}
        <ScrollReveal animation="fade-up" delay={300}>
          <div className="menu-footer-cta">
            <a
              href={siteData.company.menuLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Verificar mais opções
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
