import React from "react";
import LegalLayout from "@/components/legal/LegalLayout";
import { useLanguage } from "@/lib/LanguageContext";
import { getLegal } from "@/data/legalContent";

export default function Privacy() {
  const { lang } = useLanguage();
  return <LegalLayout doc={getLegal(lang, "privacy")} />;
}
