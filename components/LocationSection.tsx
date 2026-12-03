import React from "react";
import { siteData } from "../lib/data";
import ScrollReveal from "./ScrollReveal";

export default function LocationSection() {
  return (
    <section className="location-section" id="contato">
      <div className="location-container">
        {/* Informações vêm da esquerda */}
        <div className="location-info">
          <ScrollReveal animation="fade-right">
            <h2 className="location-title">
              Onde <span className="text-secondary">Estamos</span>
            </h2>
            <p className="location-desc">
              Estamos localizados no Grajaú, São Paulo - SP. Traga a família
              para conhecer o nosso espaço com atendimento robótico e área kids!
            </p>

            <div className="location-details">
              <p className="mb-4">
                <strong className="text-secondary text-lg block mb-1">
                  Endereço:
                </strong>
                {siteData.company.address}
              </p>

              <div className="mt-4 md:mt-6">
                <strong className="text-secondary text-lg block mb-2">
                  Horário de Funcionamento:
                </strong>
                <ul className="mt-2 space-y-1 list-none text-gray-100">
                  {siteData.hours.map((item) => (
                    <li key={item.day}>
                      <strong>{item.day}:</strong> {item.time}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-secondary font-bold text-base uppercase tracking-wide">
                  Entrega: {siteData.company.deliveryHours}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Mapa vem da direita */}
        <div className="location-map-box">
          <ScrollReveal
            animation="fade-left"
            delay={200}
            className="w-full h-full"
          >
            <iframe
              title="Mapa One Stand"
              src="https://maps.google.com/maps?q=Rua%20Jequirituba,%201510%20-%20Parque%20America,%20Sao%20Paulo&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              className="w-full h-full border-0 rounded-lg"
              allowFullScreen={false}
              loading="lazy"
            ></iframe>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
