"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, type Locale } from "@/i18n";

/**
 * Up-front disclosure for the sponsor tab that opens when a user clicks Download.
 * Telling people before they click keeps the ad from being "unexpected" – the
 * difference between an honest ad and a deceptive/abusive experience.
 */
const COPY: Record<Locale, string> = {
  en: "Download also opens a sponsor page in a new tab. Your file still saves normally.",
  de: "Beim Download öffnet sich zusätzlich eine Sponsorenseite in einem neuen Tab. Ihre Datei wird normal gespeichert.",
  es: "Al descargar se abre también una página patrocinada en otra pestaña. Tu archivo se guarda con normalidad.",
  pt: "Ao baixar, uma página patrocinada também abre em outra aba. Seu arquivo é salvo normalmente.",
  fr: "Le téléchargement ouvre aussi une page sponsorisée dans un nouvel onglet. Votre fichier s’enregistre normalement.",
  it: "Il download apre anche una pagina sponsorizzata in una nuova scheda. Il file viene salvato normalmente.",
};

export function SponsorNote({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname || "/");
  return (
    <p className={`flex items-center gap-1 text-[10px] leading-snug text-slate-500 dark:text-zinc-500 ${className}`}>
      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden />
      <span>{COPY[locale] ?? COPY.en}</span>
    </p>
  );
}
