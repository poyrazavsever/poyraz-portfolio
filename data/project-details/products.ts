import { MIT, OPEN, PHONE, SOLO, WIDE, type ProjectDetail } from "./types";

export const PRODUCT_DETAILS: ProjectDetail[] = [
  {
    id: "ostim-foreign-trade",
    category: "BusinessApplication",
    role: ["Full-stack geliştirici", "Full-stack developer"],
    team: ["Omedya ekibi", "The Omedya team"],
    context: [
      "OSTİM Dış Ticaret Koordinatörlüğü için geliştirilen portal",
      "A portal for the OSTİM Foreign Trade Coordination Office",
    ],
    overview: [
      [
        "OSTİM'deki firmalar ihracat yaparken yabancı dil bilen insana, üniversite öğrencileri de iş deneyimine ihtiyaç duyuyor. Portal bu iki tarafı aynı yerde topluyor: firma da öğrenci de kendi formuyla kaydoluyor.",
        "Companies in OSTİM need people who speak foreign languages when they export, and university students need work experience. The portal brings both sides together, each with its own sign-up form.",
      ],
      [
        "Aynı sitede alım, satım ve iş birliği ilanları, ülke profilleri ile GTİP ve gümrük bilgilerinin olduğu bir bilgi kütüphanesi, etkinlik takvimi ve pazar raporu başvurusu da var. Site yedi dilde açılıyor.",
        "The same site holds buying, selling and partnership listings, a library with country profiles and customs information, an event calendar and a market report request form. It opens in seven languages.",
      ],
    ],
    decisions: [
      {
        title: ["Firma ve öğrenci için ayrı kayıt", "Separate sign-up for companies and students"],
        text: [
          "İki tarafın verdiği bilgi aynı değil. Öğrenci formu üniversite, bölüm ve bildiği dilleri adım adım soruyor, firma kendi formunu dolduruyor. İkisi de aynı portalda buluşuyor.",
          "The two sides give different information. The student form asks for university, department and languages step by step, while companies fill in their own. Both meet in the same portal.",
        ],
      },
      {
        title: ["Filtrelenebilen ilan panosu", "A listing board you can filter"],
        text: [
          "İlanlar türüne, sektörüne, ülkesine, tarihine ve GTİP koduna göre aranabiliyor. Böylece dış ticaretle uğraşan biri kendi ürün koduyla doğrudan sonuca ulaşıyor.",
          "Listings can be searched by type, sector, country, date and HS code, so someone in foreign trade gets to a result with their own product code.",
        ],
      },
      {
        title: [
          "OSTİM portallarıyla ortak altyapı",
          "Shared foundation with the other OSTİM portals",
        ],
        text: [
          "Diğer OSTİM portallarında kullandığımız .NET, Angular ve Astro altyapısı burada da var. Yönetim ekranları ve herkese açık sayfalar sıfırdan yazılmadı.",
          "It uses the same .NET, Angular and Astro foundation as the other OSTİM portals, so the admin screens and public pages were not written from scratch.",
        ],
      },
    ],
    shots: [
      {
        file: "student-form",
        size: WIDE,
        caption: [
          "Öğrenci kaydı iki adımda ilerliyor: önce okul ve dil bilgileri, sonra hesap.",
          "Student sign-up takes two steps: school and languages first, then the account.",
        ],
      },
      {
        file: "library",
        size: WIDE,
        caption: [
          "Bilgi kütüphanesi: ülke profilleri, devlet destekleri ve gümrük başlıkları.",
          "The library: country profiles, state support and customs topics.",
        ],
      },
      {
        file: "events",
        size: WIDE,
        caption: ["Aranabilen etkinlik takvimi.", "The searchable event calendar."],
      },
      {
        file: "overview",
        size: WIDE,
        caption: [
          "Ana sayfada rapor başvurusu, portal rakamları ve etkinlikler.",
          "Report requests, portal figures and events on the home page.",
        ],
      },
    ],
    source: [
      "Kaynak kod, müşteri projesi olduğu için herkese açık değil.",
      "The source code is private because this is a client project.",
    ],
  },
  {
    id: "arc-foreign-trade",
    category: "BusinessApplication",
    technologies: ["Wix", "Next.js", "Tailwind CSS", "Gemini"],
    start: "2025-02-28",
    end: "2026-01-08",
    role: ["Tasarım ve geliştirme", "Design and development"],
    team: SOLO,
    context: [
      "Ankara'daki bir dış ticaret danışmanlığı için kurumsal site",
      "A corporate site for a foreign trade consultancy in Ankara",
    ],
    overview: [
      [
        "ARC, firmaların yurt dışına satış yapmasına yardım eden bir danışmanlık. Site için iki sürüm yaptım. İlkini Next.js ile kodladım, bugün yayında olan site ise Wix üzerinde.",
        "ARC is a consultancy that helps companies sell abroad. I made two versions of the site. I coded the first in Next.js; the one that is live today runs on Wix.",
      ],
      [
        "İlk sürümde Dijital Danışman adında bir sayfa da vardı. Firma 12 soruyu cevaplıyor, yapay zekâ da dış ticaret tarafında neyin eksik olduğunu anlatan bir rapor yazıyordu.",
        "The first version also had a page called Digital Advisor. A company answered 12 questions and an AI model wrote a report on what was missing on its export side.",
      ],
    ],
    decisions: [
      {
        title: ["Kodlanan sürümden Wix'e geçiş", "From the coded version to Wix"],
        text: [
          "Kurumsal bir sitede içerik sık değişiyor. Wix'te ekip sayfaları ve görselleri bir geliştirici beklemeden kendisi güncelleyebiliyor.",
          "Content changes often on a corporate site. With Wix the team can update pages and images without waiting for a developer.",
        ],
      },
      {
        title: ["Kısa sorulardan rapor", "A report from short questions"],
        text: [
          "Dijital Danışman'da soruların çoğu evet ya da hayır. Cevaplar sunucudaki bir API üzerinden Gemini modeline gidiyor, dönen metin sayfada biçimlenmiş olarak görünüyor.",
          "Most questions in Digital Advisor are yes or no. The answers go to a Gemini model through an API route on the server, and the reply is shown formatted on the page.",
        ],
      },
    ],
    timeline: [
      { date: "2025-02-28", text: ["Next.js sürümüne başladım.", "Started the Next.js version."] },
      {
        date: "2025-03",
        text: [
          "Hizmetler, ürünler, blog ve Dijital Danışman sayfaları eklendi.",
          "Services, products, blog and Digital Advisor pages were added.",
        ],
      },
      {
        date: "2026-01-08",
        text: ["Kodlanan sürümdeki son güncelleme.", "Last update to the coded version."],
      },
    ],
    limits: [
      [
        "Dijital Danışman kodlanan sürümde kaldı, bugünkü Wix sitesinde yok.",
        "Digital Advisor stayed in the coded version and is not on today's Wix site.",
      ],
    ],
    shots: [
      {
        file: "digital-advisor",
        size: WIDE,
        caption: [
          "Kodlanan sürümdeki Dijital Danışman formu.",
          "The Digital Advisor form in the coded version.",
        ],
      },
      {
        file: "first-home",
        size: WIDE,
        caption: [
          "Next.js ile yazdığım ilk ana sayfa.",
          "The first home page, built with Next.js.",
        ],
      },
      {
        file: "services",
        size: WIDE,
        caption: ["İlk sürümün hizmetler sayfası.", "The services page of the first version."],
      },
    ],
    source: [
      "Müşteri projesi olduğu için kaynak koda buradan bağlantı vermiyorum.",
      "This is a client project, so I don't link the source code here.",
    ],
  },
  {
    id: "life-mentor-agent",
    slug: "mentor-agent",
    category: "LifestyleApplication",
    platform: "Windows, macOS, Linux",
    languages: ["TypeScript"],
    license: "MIT",
    start: "2026-09-30",
    role: ["Fikir, tasarım ve geliştirme", "Idea, design and development"],
    team: SOLO,
    context: ["Açık kaynak kişisel ürün, beta", "Open source personal product, in beta"],
    overview: [
      [
        "Yapay zekâya hedeflerimi, kararlarımı ve o haftaki durumumu her seferinde baştan anlatmaktan sıkıldım. Mentor Agent bunları hatırlıyor. Hafıza düz Markdown dosyalarından oluşuyor ve benim bilgisayarımda duruyor.",
        "I got tired of explaining my goals, decisions and week to an AI from scratch every time. Mentor Agent remembers them. The memory is a set of plain Markdown files that stay on my own computer.",
      ],
      [
        "Aynı hafızaya Claude, Codex ve MCP konuşan diğer araçlar bağlanabiliyor. Ben ise çoğunlukla piksel kütüphaneyi kullanıyorum: her not bir kitap, her konu bir raf, yanında da görünüşünü ve karakterini benim seçtiğim bir yoldaş var.",
        "Claude, Codex and other tools that speak MCP can connect to the same memory. I mostly use the pixel library: every note is a book, every topic a shelf, with a companion whose look and character I choose.",
      ],
    ],
    decisions: [
      {
        title: ["Asıl kayıt dosyalar", "The files are the source of truth"],
        text: [
          "Notlar bir veritabanında değil, klasördeki Markdown dosyalarında. Uygulamayı silsen bile yazdıkların okunur hâlde sende kalıyor.",
          "Notes live in Markdown files in a folder, not in a database. If you delete the app, what you wrote is still there and still readable.",
        ],
      },
      {
        title: ["Her yazma işlemi önizlenebiliyor", "Every write can be previewed"],
        text: [
          "Yapay zekâ bir notu değiştirmeden önce ne yazacağını gösterebiliyor. Aynı istek iki kez gelirse ikinci kez yazılmıyor, yapılan her şey kayda geçiyor ve git ile geri alınabiliyor.",
          "Before an AI changes a note, it can show what it will write. A repeated request is not written twice, everything goes into a log, and git can undo it.",
        ],
      },
      {
        title: ["Ajana kısıtlı yetki", "Limited power for the agent"],
        text: [
          "Bağlanan ajan komut çalıştıramıyor, dosya silemiyor ve adını değiştiremiyor. Yapabildiği şeyler aramak, okumak ve kurallı biçimde yazmak.",
          "A connected agent cannot run commands, delete files or rename them. It can search, read and write within set rules.",
        ],
      },
      {
        title: ["Tek çekirdek, birkaç kapı", "One core, several doors"],
        text: [
          "MCP sunucusu, REST API, komut satırı ve web arayüzü aynı çekirdek paketi kullanıyor. Bir kuralı değiştirdiğimde hepsinde birden değişiyor.",
          "The MCP server, REST API, command line and web interface share one core package. When I change a rule, it changes everywhere.",
        ],
      },
    ],
    timeline: [
      {
        date: "2026-09-30",
        text: [
          "İlk commit, o zamanki adıyla Life Kernel.",
          "First commit, under the name Life Kernel.",
        ],
      },
      { date: "2026-10-02", text: ["v0.2.0 beta yayınlandı.", "The v0.2.0 beta came out."] },
      {
        date: "2026-12-27",
        text: [
          "İkinci sürüm: piksel kütüphane, karakter stüdyosu ve konuşmalar.",
          "Version two: the pixel library, companion studio and conversations.",
        ],
      },
      {
        date: "2026-12-31",
        text: [
          "Tek konuya odaklanan mentorluk odaları eklendi, adı Mentor Agent oldu.",
          "Mentorship rooms for single topics were added, and the name became Mentor Agent.",
        ],
      },
    ],
    limits: [
      [
        "Hâlâ erken beta, kurulum biraz teknik bilgi istiyor.",
        "Still an early beta, and setup needs some technical knowledge.",
      ],
      ["Her kurulum tek kişilik.", "Each install is for one person."],
      [
        "ChatGPT bağlantısını henüz doğrulamadım.",
        "I have not verified the ChatGPT connection yet.",
      ],
      [
        "Arama dosyaların metninde yapılıyor, anlam üzerinden arama yok.",
        "Search works on the text of the files; there is no semantic search.",
      ],
    ],
    shots: [
      {
        file: "companion-studio",
        size: WIDE,
        caption: [
          "Karakter stüdyosu: yoldaşın görünüşünü, kişiliğini ve amacını seçiyorsun.",
          "The companion studio, where you choose its look, personality and purpose.",
        ],
      },
      {
        file: "map",
        size: WIDE,
        caption: [
          "Notların birbirine nasıl bağlandığını gösteren harita.",
          "A map of how the notes link to each other.",
        ],
      },
      {
        file: "mentorships",
        size: WIDE,
        caption: [
          "Her kapı ayrı bir konu: hayat mentorluğu ve C# çalışması.",
          "Each door is a topic: life mentoring and a C# study plan.",
        ],
      },
      {
        file: "conversation",
        size: WIDE,
        caption: [
          "Konuşma ekranı, yanında sabah planı ve haftalık değerlendirme gibi hazır toplantılar.",
          "The conversation screen, with ready sessions such as a morning plan and weekly review.",
        ],
      },
    ],
    source: MIT,
  },
  {
    id: "brand-anything",
    category: "DesignApplication",
    platform: "Windows, macOS, Linux",
    languages: ["TypeScript"],
    license: "MIT",
    start: "2026-12-09",
    end: "2026-12-25",
    role: ["Fikir, tasarım ve geliştirme", "Idea, design and development"],
    team: SOLO,
    context: ["Açık kaynak araç, erken alfa", "Open source tool, early alpha"],
    overview: [
      [
        "Yeni bir projeye başlarken logo, renk ve yazı tipi seçmek kodu yazmaktan uzun sürebiliyor. Brand Anything kısa bir brief'ten bütün kiti çıkarıyor: logo, palet, baskı dosyaları, ürün görselleri ve marka kitabı.",
        "Picking a logo, colours and type can take longer than writing the code for a new project. Brand Anything turns a short brief into the whole kit: logo, palette, print files, product mockups and a brand book.",
      ],
      [
        "İki şekilde kullanılıyor. Kodlama ajanına skill olarak kurarsan projeni okuyup brief'i kendisi dolduruyor. İstersen stüdyoyu açıp 21 ekranlık soruları kendin cevaplıyorsun.",
        "There are two ways to use it. Installed as a skill, your coding agent reads the project and fills in the brief itself. Or you open the studio and answer its 21 screens of questions yourself.",
      ],
    ],
    decisions: [
      {
        title: ["Kodun çizebildiğini kod çiziyor", "Code draws what code can draw"],
        text: [
          "Kartvizit, desen ve marka kitabı gibi kesin ölçü isteyen işler kodla üretiliyor: ücretsiz ve her seferinde aynı. Ücretli görsel modeli yalnızca logo ve ürün görsellerinde devreye giriyor.",
          "Anything that needs exact sizes, such as business cards, patterns and the brand book, is made by code: free and the same every time. The paid image model is used only for logos and mockups.",
        ],
      },
      {
        title: ["Önce fiyat, sonra üretim", "Price first, then generation"],
        text: [
          "Bir görsel üretilmeden önce kaça mal olacağı gösteriliyor. Onay gelmeden para harcanmıyor.",
          "The cost is shown before an image is made, and nothing is spent without approval.",
        ],
      },
      {
        title: ["Her şey tek brand.json'da", "Everything in one brand.json"],
        text: [
          "Stüdyo, komut satırı ve ajan skill'i aynı dosyayı okuyup yazıyor. Ajanla başladığın işe stüdyoda devam edebiliyorsun.",
          "The studio, command line and agent skill read and write the same file, so you can start with an agent and carry on in the studio.",
        ],
      },
    ],
    timeline: [
      { date: "2026-12-09", text: ["İlk commit.", "First commit."] },
      {
        date: "2026-12-25",
        text: [
          "65 commit sonunda 36 stil panosu ve 100'den fazla basılabilir ürün.",
          "65 commits in, with 36 moodboards and more than 100 printable products.",
        ],
      },
    ],
    limits: [
      [
        "Stüdyo arayüzü şimdilik yalnızca Türkçe.",
        "The studio interface is only in Turkish for now.",
      ],
      [
        "Görsel modelleri küçük yazılarda hata yapabiliyor, çıkan işi kontrol etmek gerekiyor.",
        "Image models still get small lettering wrong, so the output needs checking.",
      ],
      [
        "Örneklerdeki Somun uydurma bir marka, OSTİM Teknik kiti de resmî değil, bir deneme.",
        "Somun in the examples is a made-up brand, and the OSTİM Technical University kit is an unofficial demo.",
      ],
    ],
    shots: [
      {
        file: "landing",
        size: WIDE,
        caption: [
          "Tanıtım sayfası: ajan projeyi okuyor, kiti hazırlıyor.",
          "The landing page: the agent reads the project and prepares the kit.",
        ],
      },
      {
        file: "gallery-ostim-teknik",
        size: [1440, 925],
        frame: "plain",
        caption: [
          "OSTİM Teknik için hazırladığım resmî olmayan deneme kiti.",
          "An unofficial trial kit for OSTİM Technical University.",
        ],
      },
      {
        file: "studio",
        size: WIDE,
        caption: [
          "Stüdyo her ekranda tek soru soruyor.",
          "The studio asks one question per screen.",
        ],
      },
    ],
    source: MIT,
  },
  {
    id: "landing-kit",
    category: "BusinessApplication",
    languages: ["JavaScript"],
    license: "MIT",
    start: "2026-11-22",
    end: "2026-11-22",
    role: ["Fikir, tasarım ve geliştirme", "Idea, design and development"],
    team: SOLO,
    context: [
      "Küçük işletmelere site yapanlar için açık kaynak araç",
      "An open source tool for people who build sites for small businesses",
    ],
    overview: [
      [
        "Bir lokantaya güzel bir landing sayfası yapıyorsun, iki hafta sonra fiyatlar değişiyor ve sahibi seni arıyor. Landing Kit bu aramayı ortadan kaldırıyor: fiyatı, menüyü ve kampanyayı işletme sahibi telefonundan değiştiriyor.",
        "You build a nice landing page for a restaurant, prices change two weeks later and the owner calls you. Landing Kit removes that call: the owner changes prices, menu and campaigns from a phone.",
      ],
      [
        "Sayfan statik kalıyor. Düzenlenecek yerlere küçük etiketler koyup bir script ekliyorsun. Panelde yazan her şey günlük dilde, çünkü onu kullanacak kişi geliştirici değil.",
        "Your page stays static. You mark the editable parts with small attributes and add one script. Everything in the panel is in everyday language, because the person using it is not a developer.",
      ],
    ],
    decisions: [
      {
        title: ["Sunucu düşse de sayfa ayakta", "The page stays up if the server goes down"],
        text: [
          "İçerik sayfada zaten yazılı. Script API'ye ulaşırsa güncel hâlini koyuyor, ulaşamazsa ziyaretçi eski içeriği görüyor, boş sayfa görmüyor.",
          "The content is already in the page. If the script reaches the API it shows the latest version; if not, the visitor sees the older content instead of a blank page.",
        ],
      },
      {
        title: ["Tek kurulum, çok müşteri", "One install, many clients"],
        text: [
          "Aynı sunucu birden fazla işletmeye hizmet veriyor. Her birinin logosu, rengi ve verisi ayrı, veriler SQLite'ta.",
          "One server hosts several businesses. Each has its own logo, colour and data, kept in SQLite.",
        ],
      },
      {
        title: ["Müşteriye verilecek kılavuz", "A guide to hand to the client"],
        text: [
          "Araç her işletme için kendi logosuyla bir PDF kullanım kılavuzu hazırlıyor. Paneli tek tek anlatmak gerekmiyor.",
          "The tool creates a PDF guide with the business's own logo, so you don't have to explain the panel one by one.",
        ],
      },
      {
        title: ["Form için baştan düşünülen güvenlik", "Form safety from the start"],
        text: [
          "İletişim formunda KVKK onayı, istek sınırı ve botlar için gizli alan var. Mesajlar panele düşüyor, istenirse e-posta veya Telegram'a da gidiyor.",
          "The contact form has data protection consent, rate limits and a hidden field for bots. Messages land in the panel and can also go to email or Telegram.",
        ],
      },
    ],
    timeline: [
      {
        date: "2026-11-22",
        text: [
          "37 commit ile ilk sürüm. Panel aynı gün React ile yeniden yazıldı.",
          "The first version, in 37 commits. The panel was rewritten in React the same day.",
        ],
      },
    ],
    limits: [
      [
        "Sayfa tasarlamıyor: düzeni ve görünümü sen kodluyorsun, araç yalnızca içeriği yönetiyor.",
        "It does not design pages: you code the layout and look, and the tool manages only the content.",
      ],
      ["Sipariş ve ödeme almıyor.", "It does not take orders or payments."],
      [
        "Ekrandaki En İyi Etler gerçek bir işletme değil, örnek.",
        "En İyi Etler in the screenshots is an example, not a real business.",
      ],
    ],
    shots: [
      {
        file: "admin-menu",
        size: PHONE,
        caption: [
          "Menü ekranı: sırala, düzenle, sitede gizle.",
          "The menu screen: reorder, edit or hide items.",
        ],
      },
      {
        file: "menu-page",
        size: [1280, 800],
        caption: ["Aynı menünün ziyaretçiye görünen hâli.", "The same menu as visitors see it."],
      },
      {
        file: "admin-edit",
        size: PHONE,
        caption: [
          "Bir yemeği düzenlerken fotoğraf telefondan çekilebiliyor.",
          "While editing a dish, the photo can be taken with the phone.",
        ],
      },
      {
        file: "admin-messages",
        size: PHONE,
        caption: [
          "Siteden gelen mesajlar, tek dokunuşla arama ve WhatsApp.",
          "Messages from the site, with one-tap call and WhatsApp.",
        ],
      },
    ],
    source: MIT,
  },
  {
    id: "yayvio",
    category: "BusinessApplication",
    languages: ["TypeScript"],
    start: "2026-09-19",
    end: "2026-12-24",
    role: ["Ürün, tasarım ve geliştirme", "Product, design and development"],
    team: SOLO,
    context: [
      "İçerik üreticileri için açık kaynak uygulama",
      "An open source app for content creators",
    ],
    overview: [
      [
        "Birkaç platformda düzenli içerik üretince plan takvimde, sponsor konuşması mesajlarda, ödeme de banka hareketlerinde kalıyor. Yayvio'yu kendi dağınıklığımı toplamak için yaptım.",
        "When you post regularly on several platforms, the plan ends up in a calendar, the sponsor talks in messages and the payment in a bank statement. I built Yayvio to tidy up my own mess.",
      ],
      [
        "Haftalık içerik takvimi, sponsorlar, anlaşmalar ve tahsilatlar tek yerde. Anlaşmalar TL ya da dolar olabiliyor, kur Türkiye Cumhuriyet Merkez Bankası verisinden geliyor, stopaj da hesaba giriyor.",
        "The weekly content calendar, sponsors, deals and payments are in one place. Deals can be in lira or dollars, rates come from Central Bank of Türkiye data, and withholding tax is counted too.",
      ],
    ],
    decisions: [
      {
        title: ["Tek imaj, tek dosya", "One image, one file"],
        text: [
          "React arayüzü ve Hono API'si aynı Docker imajında çalışıyor, veri de tek bir SQLite dosyasında. Küçük bir sunucuya kurmak için ayrı bir veritabanı gerekmiyor.",
          "The React interface and Hono API run in the same Docker image, and the data is one SQLite file. Installing it on a small server needs no separate database.",
        ],
      },
      {
        title: ["Marka hesapları için profiller", "Profiles for brand accounts"],
        text: [
          "Kişisel hesap ve proje hesabı ayrı takvim kullanabiliyor. Sponsorlar ve para ise ortak, çünkü sonunda aynı kişiye ait.",
          "A personal account and a project account can have separate calendars. Sponsors and money are shared, because in the end they belong to the same person.",
        ],
      },
      {
        title: ["Kurulum yarıda kalmıyor", "Setup never stops halfway"],
        text: [
          "İlk kurulumdaki bütün adımlar tek veritabanı işleminde kaydediliyor. Bir şey ters giderse yarım bir çalışma alanı oluşmuyor.",
          "All first-run steps are saved in a single database transaction, so a failure never leaves a half-built workspace.",
        ],
      },
    ],
    timeline: [
      {
        date: "2026-09-19",
        text: ["İlk sürüm, Spon adıyla.", "First version, under the name Spon."],
      },
      {
        date: "2026-12-05",
        text: ["Birden fazla profil desteği geldi.", "Support for several profiles arrived."],
      },
      { date: "2026-12-06", text: ["Adı Yayvio oldu.", "It was renamed Yayvio."] },
      {
        date: "2026-12-10",
        text: [
          "Sponsor yazışmaları uygulamanın içine alındı.",
          "Sponsor correspondence moved into the app.",
        ],
      },
      { date: "2026-12-24", text: ["Son güncelleme.", "Latest update."] },
    ],
    limits: [
      [
        "Sosyal medyada senin yerine paylaşım yapmıyor, planı ve sonucu takip ediyor.",
        "It does not post to social media for you; it tracks the plan and the result.",
      ],
      ["Tek sunucuda tek kopya olarak çalışıyor.", "It runs as a single copy on a single server."],
      [
        "Yedeği başka bir yere kopyalamak kullanıcının işi.",
        "Copying backups somewhere else is up to the user.",
      ],
    ],
    shots: [
      {
        file: "calendar",
        size: [1218, 1052],
        caption: [
          "Haftalık takvim: her platformun yayını kendi gününde.",
          "The weekly calendar, with each platform's post on its day.",
        ],
      },
      {
        file: "dashboard",
        size: [1218, 1296],
        caption: [
          "Genel bakışta tahsilat, gider ve haftanın yayınları (örnek veri).",
          "The overview with income, costs and the week's posts (sample data).",
        ],
      },
      {
        file: "setup",
        size: WIDE,
        caption: ["İlk kurulum ekranı.", "The first-run screen."],
      },
    ],
    source: OPEN,
  },
  {
    id: "commit-kingdom-tracker",
    category: "DeveloperApplication",
    platform: "Windows, macOS, Linux",
    languages: ["Go", "TypeScript"],
    start: "2026-10-15",
    role: ["Tasarım ve geliştirme", "Design and development"],
    team: SOLO,
    context: [
      "Commit Kingdom'ın bilgisayarında çalışan açık kaynak parçası",
      "The open source part of Commit Kingdom that runs on your computer",
    ],
    overview: [
      [
        "Commit Kingdom yazdığın kodu oyunda enerjiye çeviriyor. Bunun için bilgisayarında çalışan bir programa ihtiyacı var. Böyle bir programa güvenmek zor olduğu için bu parçayı herkese açtım: ne gönderdiğini kodundan okuyabiliyorsun.",
        "Commit Kingdom turns the code you write into energy in a game, and for that it needs a program on your computer. A program like that is hard to trust, so I made this part public: you can read in the code exactly what it sends.",
      ],
      [
        "Masaüstü uygulaması kurulu editörleri buluyor ve eklentiyi tek tıkla ekliyor. VS Code, JetBrains ve Visual Studio için eklentiler var. Claude Code ve Codex gibi ajanlarla geçen süre de sayılıyor.",
        "The desktop app finds your editors and adds the plugin in one click. There are plugins for VS Code, JetBrains and Visual Studio, and time spent with agents such as Claude Code and Codex counts too.",
      ],
    ],
    decisions: [
      {
        title: ["Kapatılamayan gizlilik adımı", "A privacy step you can't switch off"],
        text: [
          "Kod, dosya adı ve proje adı sunucuya gitmiyor. Proje yalnızca geri çevrilemeyen bir özet olarak görünüyor. Bu adım ayar değil, her gönderimin parçası.",
          "Code, file names and project names never reach the server. A project appears only as a one-way hash. This step is not a setting; it is part of every send.",
        ],
      },
      {
        title: ["Sıfırdan yazmak yerine wakatime-cli", "Building on wakatime-cli"],
        text: [
          "Dil algılama ve editör desteği yıllardır denenmiş bir işti. BSD-3 lisanslı wakatime-cli'ı temel aldım, üzerine gizlilik ve oyun tarafını ekledim.",
          "Detecting languages and supporting editors was already well tested elsewhere. I started from the BSD-3 licensed wakatime-cli and added the privacy and game parts on top.",
        ],
      },
      {
        title: ["İlk eşitleme 8 dakikadan 1 saniyeye", "First sync from 8 minutes to 1 second"],
        text: [
          "İlk sürüm ajanların bütün geçmiş kayıtlarını okuyordu. Oyun için son 24 saat yeterli olduğundan okuma bununla sınırlandı.",
          "The first version read the agents' entire history. The game only needs the last 24 hours, so reading is limited to that.",
        ],
      },
    ],
    timeline: [
      {
        date: "2026-10-15",
        text: ["İlk commit, Tudi Tracker adıyla.", "First commit, as Tudi Tracker."],
      },
      {
        date: "2026-10-24",
        text: ["Adı Commit Kingdom Tracker oldu.", "Renamed Commit Kingdom Tracker."],
      },
      {
        date: "2026-10-30",
        text: ["Masaüstü uygulamasının ilk sürümü.", "First release of the desktop app."],
      },
      {
        date: "2026-11-04",
        text: [
          "Yapay zekâ ajanlarıyla geçen süre sayılmaya başladı.",
          "Time with AI agents started to count.",
        ],
      },
      { date: "2026-12-07", text: ["Linux desteği eklendi.", "Linux support was added."] },
      { date: "2027-01-02", text: ["v0.2.5 yayınlandı.", "v0.2.5 was released."] },
    ],
    limits: [
      [
        "JetBrains eklentisi henüz Marketplace'te değil, dosyadan kuruluyor.",
        "The JetBrains plugin is not on the Marketplace yet and is installed from a file.",
      ],
      [
        "Oyunun kendisi ve sunucu kodu bu depoda yok, onlar kapalı.",
        "The game itself and the server code are not in this repository; they are closed.",
      ],
    ],
    shots: [
      {
        file: "privacy",
        size: [1440, 810],
        frame: "plain",
        caption: [
          "Giden bilgiler süre, dil ve satır sayısı. Kod ve adlar gitmiyor.",
          "Time, language and line counts leave the computer. Code and names don't.",
        ],
      },
      {
        file: "agents",
        size: [1440, 810],
        frame: "plain",
        caption: ["Desteklenen editörler ve ajanlar.", "Supported editors and agents."],
      },
      {
        file: "editors",
        size: [1440, 810],
        frame: "plain",
        caption: [
          "Masaüstü uygulaması editörleri buluyor ve eklentileri kuruyor.",
          "The desktop app finds your editors and installs the plugins.",
        ],
      },
    ],
    source: [
      "Tracker'ın kodu GitHub'da açık. Oyun ve sunucu tarafı kapalı.",
      "The tracker's code is public on GitHub. The game and server are closed.",
    ],
  },
  {
    id: "better-payment",
    category: "DeveloperApplication",
    platform: "Node.js",
    languages: ["TypeScript"],
    start: "2026-10-01",
    end: "2026-10-20",
    role: ["Katkıcı", "Contributor"],
    team: ["czaydev ve açık kaynak katkıcıları", "czaydev and open source contributors"],
    context: [
      "Sahibi olmadığım, katkı verdiğim bir kütüphane",
      "A library I contribute to but don't own",
    ],
    overview: [
      [
        "Türkiye'de ödeme almak istediğinde her sağlayıcının kendi istek biçimi, imzası ve hata dili var. Better Payment bunları tek bir TypeScript arayüzünün arkasına alıyor: iyzico, PayTR, Parampos, Sipay ve bankalar aynı kodla çalışıyor.",
        "Every payment provider in Türkiye has its own request format, signature and errors. Better Payment puts them behind one TypeScript interface, so iyzico, PayTR, Parampos, Sipay and the banks work with the same code.",
      ],
      [
        "Kütüphaneyi ben başlatmadım. Ekim 2026'da 36 commit ile katkı verdim. Çoğu projenin dışarıdan nasıl göründüğü ve kullanıldığıyla ilgiliydi: site, dokümantasyon, testler ve birkaç adaptör düzeltmesi.",
        "I did not start this library. I contributed 36 commits in October 2026, mostly on how the project looks and is used from the outside: the website, the docs, tests and a few adapter fixes.",
      ],
    ],
    decisions: [
      {
        title: ["Yeni kimlik ve ana sayfa", "A new identity and home page"],
        text: [
          "Logo, açık renkli tasarım sistemi, sağlayıcı karşılaştırması ve yol haritası bölümlerini hazırladım.",
          "I made the logo, the light design system, the provider comparison and the roadmap section.",
        ],
      },
      {
        title: ["Framework adaptörlerinde düzeltme", "Fixes in the framework adapters"],
        text: [
          "Elysia adaptörünün dışa aktarımını ve ham istek gövdesini düzelttim. İmza doğrulaması ham gövdeye baktığı için bu önemliydi. Express ve Fastify için de sınır durumu testleri ekledim.",
          "I fixed the Elysia adapter's export and raw request body, which matters because signatures are checked against the raw body. I also added edge-case tests for Express and Fastify.",
        ],
      },
      {
        title: ["Dokümanı insanlar ve ajanlar için açmak", "Docs for people and for agents"],
        text: [
          "API başvurusu, llms.txt dosyaları ve 404 sayfası ekledim. Klavyeyle gezinme ve sekmelerin erişilebilirliğini iyileştirdim.",
          "I added the API reference, llms.txt files and a 404 page, and improved keyboard navigation and tab accessibility.",
        ],
      },
    ],
    timeline: [
      {
        date: "2025-10-23",
        text: ["Proje czaydev tarafından başlatıldı.", "The project was started by czaydev."],
      },
      { date: "2026-10-01", text: ["İlk katkım.", "My first contribution."] },
      {
        date: "2026-10-20",
        text: ["36 commit sonunda son katkım.", "My latest contribution, 36 commits in."],
      },
    ],
    limits: [
      [
        "Ödeme altyapısının kendisini ben yazmadım, katkım yukarıda saydıklarımla sınırlı.",
        "I did not write the payment core; my part is what is listed above.",
      ],
    ],
    shots: [
      {
        file: "docs",
        size: WIDE,
        caption: ["Dokümantasyonun giriş sayfası.", "The introduction page of the docs."],
      },
    ],
    source: [
      "Kod, czaydev hesabındaki GitHub deposunda açık.",
      "The code is public in czaydev's GitHub repository.",
    ],
  },
];
