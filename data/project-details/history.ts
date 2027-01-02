import type { ProjectHistory } from "./types";

/** Dates and known gaps for full case studies whose repositories are public, by slug. */
export const CASE_STUDY_HISTORY: Record<string, ProjectHistory> = {
  "my-akademi-portfolio": {
    start: "2026-10-13",
    end: "2026-11-06",
    timeline: [
      {
        date: "2026-10-13",
        text: ["Veri modeli ve ilk migration.", "The data model and first migration."],
      },
      { date: "2026-10-22", text: ["Yönetim paneli alanı açıldı.", "The admin area was set up."] },
      {
        date: "2026-11-05",
        text: [
          "Modüllerin çoğu, yeni tasarım ve dashboard.",
          "Most modules, the new design and the dashboard.",
        ],
      },
      {
        date: "2026-11-06",
        text: [
          "Gelen kutusu, güvenli giriş ve Docker ile yayın.",
          "The inbox, secure sign-in and release with Docker.",
        ],
      },
    ],
    limits: [
      [
        "Otomatik test yok. Sayfaları yayın öncesinde smoke test ile kontrol ettim.",
        "There are no automated tests. I checked the pages with a smoke test before release.",
      ],
      [
        "İletişim formu e-posta göndermiyor, mesajlar panelin gelen kutusuna düşüyor.",
        "The contact form sends no email; messages land in the panel's inbox.",
      ],
      ["Site yalnızca Türkçe.", "The site is in Turkish only."],
    ],
  },
  "take-neta": {
    start: "2026-02-20",
    timeline: [
      { date: "2026-02-20", text: ["İlk commit.", "First commit."] },
      {
        date: "2026-06",
        text: [
          "Takvim, müşteri portalı ve kurulum betiği geldi.",
          "The calendar, client portal and installer arrived.",
        ],
      },
      {
        date: "2026-07-18",
        text: [
          "Supabase'den tamamen çıkıldı, uygulama kendi SQLite verisiyle çalışıyor.",
          "The move away from Supabase was finished; the app runs on its own SQLite data.",
        ],
      },
      { date: "2026-07-20", text: ["Çok dilli arayüz.", "A multilingual interface."] },
      {
        date: "2026-09-02",
        text: ["Mobil uygulamanın ilk adımı.", "The first step of the mobile app."],
      },
    ],
    limits: [
      [
        "Her kurulum tek freelancer için. Ekip çalışması yok, müşteriler davetle giriyor.",
        "Each install is for one freelancer. There are no teams, and clients join by invitation.",
      ],
      [
        "Mobil uygulamayı sunucuna eşleştirme henüz açık değil.",
        "Pairing the mobile app with your server is not available yet.",
      ],
      [
        "SQLite dosyası yüzünden birden fazla sunucuya yayılamıyor.",
        "Because of the SQLite file it can't be spread over several servers.",
      ],
    ],
  },
  ohhike: {
    start: "2026-08-11",
    timeline: [
      {
        date: "2026-08-11",
        text: [
          "Proje ve mimari dokümanları kuruldu.",
          "The project and architecture documents were set up.",
        ],
      },
      {
        date: "2026-08-12",
        text: [
          "Giriş, haftalık plan, beslenme takibi ve tanıtım sitesi.",
          "Sign-in, weekly planning, nutrition tracking and the landing page.",
        ],
      },
      {
        date: "2026-12-31",
        text: ["Güvenlik için paketler güncellendi.", "Packages were updated for security."],
      },
    ],
  },
  "copy-any-ui": {
    start: "2026-12-18",
    timeline: [
      { date: "2026-12-18", text: ["İlk commit.", "First commit."] },
      {
        date: "2026-12-23",
        text: ["1.0 ve aynı gün 2.0 yayınlandı.", "1.0 and, the same day, 2.0 came out."],
      },
      { date: "2026-12-25", text: ["261 tasarıma ulaştı.", "It reached 261 designs."] },
      {
        date: "2026-12-30",
        text: [
          "v2.4: Expo ve React Native için telefon ekranları.",
          "v2.4: phone screens for Expo and React Native.",
        ],
      },
    ],
    limits: [
      [
        "Bloklar yalnızca Next.js'e doğrudan giriyor. Diğer framework'lerde bir kodlama ajanı gerekiyor.",
        "Blocks drop straight in only with Next.js. Other frameworks need a coding agent.",
      ],
    ],
  },
};
