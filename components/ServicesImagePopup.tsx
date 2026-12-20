"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export default function ServicesImagePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsOpen(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="relative max-w-[92vw] overflow-hidden rounded-xl bg-white shadow-2xl md:max-w-[900px]">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          aria-label="Close image popup"
          className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 sm:h-10 sm:w-10 text-white transition hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        >
          <X className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.7} aria-hidden="true" />
        </button>
        <Image
          src="/images/all-services-image.jpeg"
          alt="P-FIX electrical, plumbing, wall painting and home maintenance services"
          width={1536}
          height={1024}
          priority
          className="block h-auto max-h-[88vh] w-auto max-w-[92vw] object-contain md:max-w-[900px]"
          sizes="(max-width: 768px) 92vw, 900px"
        />
      </div>
    </div>
  );
}


