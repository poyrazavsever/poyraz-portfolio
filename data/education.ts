export const EDUCATION = [
  {
    id: "ostim-university",
    title: {
      tr: "Yazılım Mühendisliği (3. Sınıf)",
      en: "Software Engineering (Junior)",
    },
    institution: "OSTİM Teknik Üniversitesi",
    period: {
      tr: "2024 - Günümüz",
      en: "2024 - Present",
    },
    current: true,
    description: {
      tr: "Yazılım mühendisliği okuyorum, şu an 3. sınıftayım.",
      en: "I study software engineering and I am in my third year.",
    },
  },
  {
    id: "high-school",
    title: {
      tr: "Lise",
      en: "High School",
    },
    institution: "Tuşba Fen Lisesi",
    period: "2020 - 2024",
    description: {
      tr: "İlk web ve mobil projelerimi lisedeyken yaptım.",
      en: "I built my first web and mobile projects while I was here.",
    },
  },
] as const;
