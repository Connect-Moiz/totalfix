"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Droplets, Paintbrush } from "lucide-react";

const services = [
  {
    id: "painting",
    label: "Wall Painting",
    category: "Painting services",
    title: "Give your walls a fresh, clean finish",
    description:
      "Refresh your home or office with professional interior wall painting. We help prepare the space, apply an even finish and leave the area tidy.",
    image: "/images/wall-painting.jpeg",
    alt: "P-FIX technician at work in a home",
    badge: "Neat, professional finish",
    icon: Paintbrush,
    tags: ["Interior walls", "Apartments & villas", "Homes & offices"],
  },
  {
    id: "plumbing",
    label: "Plumbing",
    category: "Plumbing services",
    title: "Reliable help with everyday plumbing",
    description:
      "From leaking taps and plumbing fixtures to drain issues and installations, get practical help to keep your home or office running smoothly.",
    image: "/images/plumbing-image.jpeg",
    alt: "P-FIX technician providing a home service",
    badge: "Repairs & installations",
    icon: Droplets,
    tags: ["Leak repairs", "Taps & fixtures", "Plumbing installations"],
  },
];

export default function PaintingPlumbingServices() {
  const [activeServiceId, setActiveServiceId] = useState(services[0].id);
  const activeService = services.find((service) => service.id === activeServiceId)!;
  const ServiceIcon = activeService.icon;

  return (
    <section
      id="more-services"
      aria-labelledby="painting-plumbing-title"
      className="bg-[linear-gradient(135deg,#fff7fb_0%,#f7fbff_46%,#f2f8ee_100%)] px-4 py-16 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-green ring-1 ring-green/15 shadow-sm">
            More home services
          </div>
          <h2
            id="painting-plumbing-title"
            className="mt-5 text-[32px] font-bold leading-tight tracking-[-0.04em] text-ink sm:text-[44px]"
          >
            Painting &amp; Plumbing <span className="text-[#c8102e]">Services</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Reliable painting and plumbing services to keep your home or office looking great and functioning smoothly.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5" role="tablist" aria-label="Painting and plumbing services">
          {services.map((service) => {
            const isActive = activeServiceId === service.id;
            return (
              <button
                key={service.id}
                id={`${service.id}-tab`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="painting-plumbing-panel"
                onClick={() => setActiveServiceId(service.id)}
                className={`rounded-2xl px-6 py-2.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-green text-white shadow-[0_10px_22px_rgba(0,115,47,0.24)]"
                    : "bg-white text-muted shadow-sm ring-1 ring-line hover:text-green"
                }`}
              >
                {service.label}
              </button>
            );
          })}
        </div>

        <article
          id="painting-plumbing-panel"
          role="tabpanel"
          aria-labelledby={`${activeService.id}-tab`}
          className="mt-10 grid overflow-hidden rounded-3xl border border-white/80 bg-white/90 shadow-[0_20px_44px_rgba(19,40,70,0.12)] lg:grid-cols-[0.95fr_1.05fr]"
        >
          <div className="relative h-64 bg-[#f0f4f6] sm:h-80 lg:h-auto lg:min-h-[420px]">
            <Image
              src={activeService.image}
              alt={activeService.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
            <div className="absolute left-4 top-4">
              <span className="inline-flex rounded-full bg-white/95 px-3 py-1.5 text-[14px] font-semibold text-green shadow-sm">
                {activeService.badge}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-tint text-green ring-1 ring-green/15">
                <ServiceIcon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-[#c8102e]">{activeService.category}</p>
            </div>

            <h3 className="mt-5 text-[27px] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[32px]">
              {activeService.title}
            </h3>
            <p className="mt-4 text-[16px] leading-[1.75] text-muted font-medium">
              {activeService.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeService.tags.map((tag) => (
                <span key={tag} className="rounded-md bg-green-tint px-3 py-1.5 text-xs font-semibold text-green">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <span className="text-[13px] text-muted">Reliable Technical Services across Dubai</span>
              <a href="#contact" className="inline-flex items-center gap-2 text-base font-semibold text-green transition-colors hover:text-green-dark">
                Request a Service
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}


