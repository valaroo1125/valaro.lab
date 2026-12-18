const CONTENT = {
  ro: {
    terms: {
      title: "Termeni și condiții",
      updated: "Ultima actualizare: decembrie 2026",
      sections: [
        {
          heading: "Cine suntem",
          body: "VALARO este un studio de marketing și dezvoltare web. Prezentul document stabilește condițiile în care folosești site-ul și serviciile noastre.",
        },
        {
          heading: "Serviciile noastre",
          body: "Oferim strategie de brand, management social media, campanii Meta și Google Ads, SEO, email marketing, producție video și foto, design grafic și website-uri. Fiecare proiect începe cu o ofertă scrisă, agreată de ambele părți.",
        },
        {
          heading: "Oferte și plăți",
          body: "Ofertele sunt valabile 30 de zile. Lucrăm pe bază de avans, iar diferența se achită la predarea proiectului, conform contractului.",
        },
        {
          heading: "Obligațiile tale",
          body: "Ne pui la dispoziție materialele și informațiile necesare proiectului și îți asumi că deții drepturile asupra lor.",
        },
        {
          heading: "Proprietate intelectuală",
          body: "Materialele create de noi îți aparțin după achitarea integrală a proiectului. Ne rezervăm dreptul de a le prezenta în portofoliul nostru.",
        },
        {
          heading: "Răspundere",
          body: "Depunem eforturi rezonabile pentru rezultatele proiectelor, însă nu garantăm vânzări sau poziții fixe în motoarele de căutare.",
        },
        {
          heading: "Modificări",
          body: "Putem actualiza acești termeni. Versiunea valabilă este cea publicată pe site.",
        },
        {
          heading: "Contact",
          body: "Pentru orice întrebare ne poți scrie pe WhatsApp la +40 729 331 789 sau prin formularul de contact.",
        },
      ],
    },
    privacy: {
      title: "Politică de confidențialitate",
      updated: "Ultima actualizare: decembrie 2026",
      sections: [
        {
          heading: "Ce date colectăm",
          body: "Datele pe care ni le dai prin formularul de contact: nume, email, telefon și detaliile proiectului.",
        },
        {
          heading: "De ce le folosim",
          body: "Pentru a-ți răspunde, a pregăti oferta și a livra serviciile. Nu vindem și nu închiriem datele tale.",
        },
        {
          heading: "Cookie-uri",
          body: "Folosim cookie-uri strict necesare și, cu acordul tău, cookie-uri de analiză. Alegerea o poți schimba oricând din Setări cookie-uri, în subsolul site-ului.",
        },
        {
          heading: "Cât timp păstrăm datele",
          body: "Cât timp colaborăm și maximum 3 ani după, pentru obligații legale și contabile.",
        },
        {
          heading: "Drepturile tale",
          body: "Poți cere oricând accesul, corectarea sau ștergerea datelor tale scriindu-ne.",
        },
        {
          heading: "Contact",
          body: "Pentru orice solicitare ne poți scrie pe WhatsApp la +40 729 331 789 sau prin formularul de contact.",
        },
      ],
    },
  },
  en: {
    terms: {
      title: "Terms & conditions",
      updated: "Last updated: December 2026",
      sections: [
        {
          heading: "Who we are",
          body: "VALARO is a marketing and web development studio. This document sets the conditions for using our site and our services.",
        },
        {
          heading: "Our services",
          body: "We offer brand strategy, social media management, Meta and Google Ads campaigns, SEO, email marketing, video and photo production, graphic design and websites. Every project starts with a written proposal agreed by both sides.",
        },
        {
          heading: "Proposals and payments",
          body: "Proposals are valid for 30 days. We work with an advance payment, and the balance is paid on delivery, as stated in the contract.",
        },
        {
          heading: "Your obligations",
          body: "You provide the materials and information the project needs and confirm that you hold the rights to them.",
        },
        {
          heading: "Intellectual property",
          body: "The materials we create belong to you once the project is paid in full. We keep the right to show them in our portfolio.",
        },
        {
          heading: "Liability",
          body: "We make reasonable efforts for every project, but we do not guarantee sales or fixed search engine positions.",
        },
        {
          heading: "Changes",
          body: "We may update these terms. The version published on the site is the one that applies.",
        },
        {
          heading: "Contact",
          body: "For any question, message us on WhatsApp at +40 729 331 789 or use the contact form.",
        },
      ],
    },
    privacy: {
      title: "Privacy policy",
      updated: "Last updated: December 2026",
      sections: [
        {
          heading: "What we collect",
          body: "The details you send through the contact form: name, email, phone and project details.",
        },
        {
          heading: "Why we use them",
          body: "To reply to you, prepare the proposal and deliver the services. We never sell or rent your data.",
        },
        {
          heading: "Cookies",
          body: "We use strictly necessary cookies and, with your consent, analytics cookies. You can change your choice at any time from Cookie settings in the site footer.",
        },
        {
          heading: "How long we keep data",
          body: "For as long as we work together and up to 3 years after, for legal and accounting obligations.",
        },
        {
          heading: "Your rights",
          body: "You can ask at any time for access to, correction of, or deletion of your data.",
        },
        {
          heading: "Contact",
          body: "For any request, message us on WhatsApp at +40 729 331 789 or use the contact form.",
        },
      ],
    },
  },
};

export function getLegal(lang, key) {
  const pack = CONTENT[lang] || CONTENT.en;
  return pack[key];
}
