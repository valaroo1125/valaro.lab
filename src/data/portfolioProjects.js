const FILES = "https://base44.app/api/apps/6a341209f510fd74c1fecf1f/files/mp/public/6a341209f510fd74c1fecf1f";

// Same order for all languages: background texture + screen image of each project
const ARTWORK = [
  {
    bg: `${FILES}/e67a75422b4112a6127a6173ee40edce_bg-02.jpeg`,
    screen: `${FILES}/3d53a383084b3a2ca96953e97f7fe366_screen-grao.png`,
  },
  {
    bg: `${FILES}/698ab5c38d268b95a14d60d5aec68d15_bg-03.jpeg`,
    screen: `${FILES}/5fa119feb1413a413ad28119b37f2a6c_screen-cortego.png`,
  },
  {
    bg: `${FILES}/3b32afcc2456d0625c2103beea800b37_bg-04.jpeg`,
    screen: `${FILES}/47079e193e9a30c22f54b8f34ad39848_screen-dental.png`,
  },
  {
    bg: `${FILES}/0044ee6c731ad4ce7f96ae8c110072c4_bg-05.jpeg`,
    screen: `${FILES}/7f6c936078654aa4f56b7f7e14070763_screen-travelpal.png`,
  },
  {
    bg: `${FILES}/e422a19e9f446c93197ec7eb35149f35_bg-06.png`,
    screen: `${FILES}/0d7607a1a8f144477bcc70e1be971e0c_screen-evo.png`,
  },
];

const CONTENT = {
  ro: [
    {
      type: "Website cu configurator",
      title: "Grao",
      desc: "Alege forma, dimensiunea și finisajul mesei și vezi prețul pe loc.",
    },
    {
      type: "Aplicație web",
      title: "Cortego",
      desc: "Registrul de decese, actele pentru direcția de sănătate publică și contractele semnate pe tabletă.",
    },
    {
      type: "Landing page",
      title: "Dental Voyage",
      desc: "Instrument de comparare a prețurilor pentru pacienții din Regatul Unit.",
    },
    {
      type: "Platformă de rezervări",
      title: "Travel Pal",
      desc: "Rezervări pentru cazare și experiențe, cu plăți și confirmări automate.",
    },
    {
      type: "Website multilingv · transport",
      title: "Evo Express",
      desc: "CARGĂ URGENTĂ. PLECARE IMEDIATĂ. FĂRĂ INTERMEDIARI.",
    },
  ],
  en: [
    {
      type: "Website with configurator",
      title: "Grao",
      desc: "Choose the shape, size and finish of the table and see the price on the spot.",
    },
    {
      type: "Web app",
      title: "Cortego",
      desc: "The mortuary register, the paperwork for the health authority and contracts signed on a tablet.",
    },
    {
      type: "Landing page",
      title: "Dental Voyage",
      desc: "A price comparison tool for patients from the United Kingdom.",
    },
    {
      type: "Booking platform",
      title: "Travel Pal",
      desc: "Bookings for stays and experiences, with automated payments and confirmations.",
    },
    {
      type: "Multilingual website · transport",
      title: "Evo Express",
      desc: "URGENT FREIGHT. IMMEDIATE DEPARTURE. NO MIDDLEMEN.",
    },
  ],
};

export function getProjects(lang) {
  const list = CONTENT[lang] || CONTENT.en;
  return list.map((project, i) => ({
    ...project,
    ...ARTWORK[i],
    index: String(i + 1).padStart(2, "0"),
  }));
}
