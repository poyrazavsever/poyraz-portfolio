import { MIT, OPEN, SOLO, WIDE, type ProjectDetail } from "./types";

const DESIGN_SOURCE = [
  "Tasarım dosyası Figma Community'de açık, kopyalayıp kullanabilirsin.",
  "The design file is open on Figma Community, and you can copy it.",
] as const;

export const TOOL_DETAILS: ProjectDetail[] = [
  {
    id: "drape-ui",
    category: "DeveloperApplication",
    platform: "React",
    languages: ["TypeScript"],
    license: "MIT",
    start: "2025-09-05",
    role: ["Tasarım ve geliştirme", "Design and development"],
    team: SOLO,
    context: [
      "Kendi projelerimde de kullandığım açık kaynak kütüphane",
      "An open source library I also use in my own projects",
    ],
    overview: [
      [
        "Her yeni projede aynı düğmeyi, pencereyi ve formu baştan yazıyordum. Eylül 2025'te bunları Poyraz UI adıyla bir pakete topladım. Bugün adı Drape UI, içinde 44 bileşen ve 18 hazır blok var.",
        "I kept rewriting the same button, dialog and form in every project. In September 2025 I gathered them into a package called Poyraz UI. It is now Drape UI, with 44 components and 18 ready blocks.",
      ],
      [
        "İki şekilde kullanılıyor: npm paketi olarak kurabilir ya da shadcn komutuyla bileşenin kaynağını kendi projene alabilirsin. Şu an okuduğun site de Drape UI kullanıyor.",
        "You can install it as an npm package, or bring a component's source into your project with the shadcn command. The site you are reading uses Drape UI too.",
      ],
    ],
    decisions: [
      {
        title: ["Hem paket hem kaynak kod", "Both a package and source code"],
        text: [
          "Bazı ekipler hazır paket istiyor, bazıları kodu kendi deposunda tutmak istiyor. 3. sürümden beri aynı kaynaktan ikisi de çıkıyor.",
          "Some teams want a ready package, others want the code in their own repository. Since version 3 both come from the same source.",
        ],
      },
      {
        title: ["Boyuta sınır koymak", "A budget for size"],
        text: [
          "Derlenen paket 140 KB'ı (gzip) geçerse kontrol başarısız oluyor. Yeni bir bağımlılık eklemek de bu sınırla karşılaşıyor.",
          "The check fails if the built package goes over 140 KB gzipped, and adding dependencies has a limit as well.",
        ],
      },
      {
        title: ["Eski kullanıcıyı yarı yolda bırakmamak", "Not leaving existing users behind"],
        text: [
          "3. sürümde değişen importları düzelten bir codemod hazırladım. 2. sürüm 30 Haziran 2027'ye kadar destekleniyor.",
          "I wrote a codemod that fixes the imports that changed in version 3. Version 2 is supported until 30 June 2027.",
        ],
      },
    ],
    timeline: [
      {
        date: "2025-09-05",
        text: ["İlk commit, Poyraz UI adıyla.", "First commit, as Poyraz UI."],
      },
      {
        date: "2026-06-03",
        text: ["v2.1: hareketli bileşenler.", "v2.1: components with motion."],
      },
      {
        date: "2026-07-13",
        text: [
          "v3.0: npm ve kaynak dağıtımı, yayın öncesi testler.",
          "v3.0: npm and source distribution, with tests before each release.",
        ],
      },
      {
        date: "2026-12-27",
        text: [
          "Adı Drape UI oldu, paket @drapeui/core'a taşındı.",
          "Renamed Drape UI, with the package at @drapeui/core.",
        ],
      },
    ],
    limits: [
      [
        "Yalnızca React ve Tailwind CSS v4 ile çalışıyor.",
        "It works only with React and Tailwind CSS v4.",
      ],
      [
        "Blok sayısı az. Hazır sayfa arayan biri için Copy Any UI daha uygun.",
        "The number of blocks is small. Copy Any UI fits better if you want ready pages.",
      ],
    ],
    shots: [
      {
        file: "button-docs",
        size: WIDE,
        caption: [
          "Her bileşenin sayfasında ayarları deneyebildiğin bir alan var.",
          "Each component page has a playground for its options.",
        ],
      },
      { file: "blocks", size: WIDE, caption: ["Hazır bloklar.", "The ready blocks."] },
    ],
    source: MIT,
  },
  {
    id: "drape-switcher",
    category: "DeveloperApplication",
    platform: "React",
    languages: ["TypeScript"],
    license: "MIT",
    start: "2025-11-30",
    role: ["Tasarım ve geliştirme", "Design and development"],
    team: SOLO,
    context: ["React için açık kaynak paket", "An open source package for React"],
    overview: [
      [
        "Açık ve koyu tema kolay görünüyor ama iş üçüncü temaya, sistem ayarına ve tercihi hatırlamaya gelince kod büyüyor. Drape Switcher bu kısmı üstleniyor.",
        "Light and dark themes look easy until you add a third theme, the system setting and remembering the choice. Drape Switcher takes care of that part.",
      ],
      [
        "Temalarını bir nesnede tanımlıyorsun, paket seçilen temanın renklerini CSS değişkenlerine yazıyor. Hazır düğme, açılır menü ve anahtar var, istersen useTheme ile kendin de yapabiliyorsun.",
        "You define themes in an object and the package writes the active one's colours to CSS variables. There are ready buttons, a dropdown and a toggle, or you can build your own with useTheme.",
      ],
    ],
    decisions: [
      {
        title: ["CSS değişkenleri", "CSS variables"],
        text: [
          "Renkler değişkenlerde durduğu için paket Tailwind ile de düz CSS ile de çalışıyor. Bileşenlerin temayı bilmesi gerekmiyor.",
          "Because colours are in variables, the package works with Tailwind and with plain CSS. Your components don't need to know about themes.",
        ],
      },
      {
        title: ["Ad değişti, tercih kaybolmadı", "New name, same saved choice"],
        text: [
          "Paket Reactive Switcher'dan Drape Switcher'a geçerken tarayıcıda saklanan anahtarı değiştirmedim. Ziyaretçinin seçtiği tema güncellemeden sonra da duruyor.",
          "When the package moved from Reactive Switcher to Drape Switcher I kept the key stored in the browser, so a visitor's theme survives the update.",
        ],
      },
    ],
    timeline: [
      {
        date: "2025-11-30",
        text: ["İlk commit, Reactive Switcher adıyla.", "First commit, as Reactive Switcher."],
      },
      { date: "2026-12-27", text: ["Adı Drape Switcher oldu.", "Renamed Drape Switcher."] },
    ],
    limits: [
      ["Yalnızca React için.", "It is only for React."],
      [
        "Renk seçmiyor ve kontrastı denetlemiyor, paleti sen veriyorsun.",
        "It does not pick colours or check contrast; you bring the palette.",
      ],
    ],
    shots: [
      {
        file: "ocean-theme",
        size: WIDE,
        caption: [
          "Aynı sayfa, kendi tanımladığım Ocean temasıyla.",
          "The same page with Ocean, a custom theme.",
        ],
      },
      {
        file: "playground",
        size: WIDE,
        caption: [
          "Üç hazır kontrolü deneme sayfası.",
          "The playground for the three ready controls.",
        ],
      },
    ],
    source: MIT,
  },
  {
    id: "drape-image",
    category: "DeveloperApplication",
    platform: "React",
    languages: ["TypeScript"],
    license: "MIT",
    start: "2025-11-06",
    role: ["Tasarım ve geliştirme", "Design and development"],
    team: SOLO,
    context: ["React için açık kaynak paket", "An open source package for React"],
    overview: [
      [
        "Bir görsele yakınlaşma ya da eğilme eklemek için her seferinde ayrı bir kütüphane aramak gerekiyordu. Drape Image on farklı davranışı tek bileşende topluyor.",
        "Adding a zoom or tilt to an image meant looking for a separate library each time. Drape Image puts ten behaviours in one component.",
      ],
      [
        "Hangi davranışı istediğini variant ile seçiyorsun: tıklayınca büyüme, kaydırdıkça hareket, üstüne gelince ikinci görsele geçiş ve diğerleri.",
        "You choose the behaviour with the variant prop: expand on click, move on scroll, switch to a second image on hover and more.",
      ],
    ],
    decisions: [
      {
        title: ["Tek bileşen, on variant", "One component, ten variants"],
        text: [
          "On ayrı bileşen adı öğrenmek yerine tek bir ad ve variant değeri yeterli. Seçtiğin variant'ın ayarlarını TypeScript tamamlıyor.",
          "You learn one name and a variant value instead of ten components, and TypeScript completes the options of the one you pick.",
        ],
      },
      {
        title: ["Eski adlar çalışmaya devam ediyor", "Old names keep working"],
        text: [
          "Paket Reactive Image'dan geçerken eski dışa aktarımları bıraktım. Kodu değiştirmeden yeni pakete geçilebiliyor.",
          "I kept the old exports when the package moved from Reactive Image, so you can switch without changing your code.",
        ],
      },
    ],
    timeline: [
      {
        date: "2025-11-06",
        text: ["İlk commit, Reactive Image adıyla.", "First commit, as Reactive Image."],
      },
      {
        date: "2026-01-09",
        text: [
          "Son iki variant eklendi: DepthFocus ve SplitLayers.",
          "The last two variants arrived: DepthFocus and SplitLayers.",
        ],
      },
      { date: "2026-12-27", text: ["Adı Drape Image oldu.", "Renamed Drape Image."] },
    ],
    limits: [
      ["Yalnızca React için.", "It is only for React."],
      [
        "Görseli küçültmüyor ya da biçimini değiştirmiyor, yalnızca etkileşim ekliyor.",
        "It does not resize or convert images; it only adds interaction.",
      ],
    ],
    shots: [
      {
        file: "variant-docs",
        size: WIDE,
        caption: [
          "HoverSwitch variant'ının doküman sayfası.",
          "The docs page of the HoverSwitch variant.",
        ],
      },
      {
        file: "gallery",
        size: WIDE,
        caption: ["Örneklerin olduğu galeri.", "The gallery of examples."],
      },
    ],
    source: MIT,
  },
  {
    id: "shortcut-injector",
    category: "BrowserApplication",
    platform: "Chrome, Firefox",
    languages: ["TypeScript"],
    license: "MIT",
    technologies: ["React", "TypeScript", "Vite", "Manifest V3"],
    start: "2026-02-26",
    end: "2026-02-26",
    role: ["Fikir ve geliştirme", "Idea and development"],
    team: SOLO,
    context: ["Açık kaynak tarayıcı eklentisi", "An open source browser extension"],
    overview: [
      [
        "Başvuru formlarında LinkedIn, GitHub ve e-posta adresimi sürekli kopyalayıp yapıştırıyordum. Bu eklenti onları bir kısayola bağlıyor. Ctrl+Alt+3'e basınca ya da alana github yazıp Tab'a basınca adres doluyor.",
        "I kept copying my LinkedIn, GitHub and email into application forms. This extension ties them to a shortcut: press Ctrl+Alt+3, or type github in the field and hit Tab, and the address is filled in.",
      ],
      [
        "Birden fazla profil tutabiliyorsun. İş başvurusu ve günlük kullanım için ayrı bilgiler mümkün. Veriler tarayıcının kendi eşitleme alanında duruyor, benim bir sunucum yok.",
        "You can keep several profiles, for example one for job applications and one for daily use. The data stays in the browser's own sync storage; I don't run a server for it.",
      ],
    ],
    decisions: [
      {
        title: ["İki tarayıcı, tek kod", "Two browsers, one codebase"],
        text: [
          "Chrome ve Firefox eklenti API'leri biraz farklı. Aradaki farkı küçük bir katmana koydum, kodun geri kalanı hangi tarayıcıda olduğunu bilmiyor.",
          "Chrome and Firefox have slightly different extension APIs. The difference sits in one small layer, and the rest of the code doesn't know which browser it is in.",
        ],
      },
      {
        title: ["Son yazılan alanı hatırlamak", "Remembering the last field"],
        text: [
          "Eklenti penceresine tıklayınca sayfadaki alan odağını kaybediyor. Eklenti en son yazdığın alanı aklında tutup değeri oraya koyuyor.",
          "Clicking the popup takes focus away from the page. The extension remembers the last field you typed in and puts the value there.",
        ],
      },
    ],
    timeline: [
      {
        date: "2026-02-26",
        text: [
          "Quick Fill adıyla başladı, aynı gün Shortcut Injector oldu.",
          "Started as Quick Fill and became Shortcut Injector the same day.",
        ],
      },
    ],
    limits: [
      [
        "Mağazalarda yok, elle yüklemek gerekiyor.",
        "It is not in the stores and has to be loaded by hand.",
      ],
      ["İki kısayol çakışırsa uyarmıyor.", "It gives no warning when two shortcuts clash."],
      [
        "Ayarları dosyaya aktarma ve siteye göre profil henüz yok.",
        "Exporting settings and per-site profiles are not there yet.",
      ],
      [
        "Tarayıcının kendi sayfalarında çalışmıyor.",
        "It does not work on the browser's own pages.",
      ],
    ],
    source: MIT,
  },
  {
    id: "tab-audio-relay",
    category: "BrowserApplication",
    platform: "Chrome, Firefox",
    languages: ["JavaScript"],
    start: "2026-04-01",
    end: "2026-10-01",
    technologies: ["JavaScript", "Manifest V3", "Service Worker"],
    role: ["Fikir ve geliştirme", "Idea and development"],
    team: SOLO,
    context: ["Açık kaynak tarayıcı eklentisi", "An open source browser extension"],
    overview: [
      [
        "Ders videosu izlerken arkada müzik açıyorum. Video başlayınca müziği durdurmak, not alırken tekrar açmak küçük ama sürekli bir iş. Bu eklenti onu yapıyor: iki sekme seçiyorsun, biri çalarken diğeri duruyor.",
        "I play music while studying from videos. Pausing it when the video starts and resuming it while I take notes is a small but constant chore. This extension does it: pick two tabs, and while one plays the other waits.",
      ],
      [
        "Pencerede o gün kaç kez derse döndüğünü gösteren bir sayaç da var. Arayüz Türkçe ve İngilizce, Ctrl+Shift+Y ile açılıp kapanıyor.",
        "The popup also counts how many times you went back to studying that day. It is in Turkish and English, and Ctrl+Shift+Y turns it on and off.",
      ],
    ],
    decisions: [
      {
        title: ["Sonsuz dur-başlat döngüsünü kesmek", "Breaking the pause and play loop"],
        text: [
          "Eklenti bir sekmeyi durdurunca bu da bir ses olayı oluşturuyor ve diğerini tekrar tetikliyordu. Eklenti artık hangi sekmenin çalmasını istediğini kaydediyor ve kendi yol açtığı olayları yok sayıyor.",
          "Pausing one tab creates an audio event that used to trigger the other again. The extension now records which tab it meant to play and ignores events it caused itself.",
        ],
      },
      {
        title: ["Geçişte yarım saniye bekleme", "A half-second wait before switching"],
        text: [
          "Videoda kısa bir sessizlik olunca müzik hemen girmesin diye geçişten önce 500 ms bekleniyor. Süre pencereden değiştirilebiliyor.",
          "It waits 500 ms before switching so that music doesn't jump in during a short silence. You can change the delay in the popup.",
        ],
      },
      {
        title: ["Derleme adımı yok", "No build step"],
        text: [
          "Düz JavaScript. Klasörü indirip tarayıcıya yüklemek yeterli, okumak isteyen için de araya giren bir şey yok.",
          "It is plain JavaScript. Download the folder and load it, and nothing stands between you and the code.",
        ],
      },
    ],
    timeline: [
      {
        date: "2026-04-01",
        text: ["İlk sürüm bir günde çıktı.", "The first version was done in a day."],
      },
      {
        date: "2026-04-02",
        text: ["Türkçe ve İngilizce arayüz.", "Turkish and English interface."],
      },
      {
        date: "2026-10-01",
        text: [
          "Günlük sayaç, açık rozeti ve yeni logo.",
          "Daily counter, an ON badge and a new logo.",
        ],
      },
    ],
    limits: [
      ["Aynı anda yalnızca iki sekmeyle çalışıyor.", "It works with only two tabs at a time."],
      [
        "Mağazada yok, elle yüklemek gerekiyor.",
        "It is not in the store and has to be loaded by hand.",
      ],
      [
        "Masaüstü uygulamalarındaki müziği kontrol edemiyor.",
        "It can't control music in desktop apps.",
      ],
    ],
    source: OPEN,
  },
  {
    id: "mockup-factory",
    category: "DesignApplication",
    languages: ["TypeScript"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas API"],
    start: "2025-12-05",
    end: "2025-12-08",
    role: ["Tasarım ve geliştirme", "Design and development"],
    team: SOLO,
    context: ["Açık kaynak web aracı", "An open source web tool"],
    overview: [
      [
        "Bir projeyi paylaşırken ekran görüntüsünü telefon ya da tarayıcı çerçevesine koymak istiyorsun. Çoğu araç ya üyelik istiyor ya da görselini kendi sunucusuna yüklüyor. Mockup Factory ikisini de istemiyor.",
        "When you share a project you want the screenshot in a phone or browser frame. Most tools ask you to sign up or upload the image to their server. Mockup Factory needs neither.",
      ],
      [
        "Dört adımda ilerliyor: türü seç, görseli bırak, şablonu seç, PNG olarak indir. Açık ve koyu tarayıcı, iPhone, Android ve iMac şablonları var.",
        "It takes four steps: pick the type, drop the image, choose a template and download a PNG. There are light and dark browser, iPhone, Android and iMac templates.",
      ],
    ],
    decisions: [
      {
        title: ["Görsel tarayıcıdan çıkmıyor", "The image never leaves the browser"],
        text: [
          "Birleştirme işini Canvas yapıyor. Yayınlanmamış bir ekranı denerken onu bir yere yüklemiş olmuyorsun.",
          "Canvas does the compositing. When you try an unreleased screen, you have not uploaded it anywhere.",
        ],
      },
      {
        title: ["Şablon eklemek için rehber", "A guide for adding templates"],
        text: [
          "Yeni bir cihaz eklemek isteyenler için ayrı bir doküman var. Gereken, çerçeve görseli ve ekranın koordinatları.",
          "There is a separate document for anyone who wants to add a device. All it takes is a frame image and the screen's coordinates.",
        ],
      },
    ],
    timeline: [
      { date: "2025-12-05", text: ["İlk commit.", "First commit."] },
      { date: "2025-12-08", text: ["22 commit sonunda yayında.", "Live after 22 commits."] },
    ],
    limits: [
      ["Yalnızca beş şablon var.", "There are only five templates."],
      [
        "Video ya da birden fazla ekranlı mockup yapmıyor.",
        "It does not make video or multi-screen mockups.",
      ],
      [
        "Aralık 2025'ten beri yeni özellik eklemedim.",
        "I have not added features since December 2025.",
      ],
    ],
    shots: [
      {
        file: "templates",
        size: WIDE,
        caption: ["Beş şablonun olduğu sayfa.", "The page with the five templates."],
      },
      {
        file: "wizard",
        size: WIDE,
        caption: ["Dört adımlı akışın başı.", "The start of the four steps."],
      },
    ],
    source: OPEN,
  },
  {
    id: "hsd-website",
    category: "DesignApplication",
    technologies: ["Figma", "Next.js", "TypeScript", "Tailwind CSS", "Redux"],
    languages: ["TypeScript"],
    start: "2025-07-12",
    end: "2025-08-19",
    role: ["Arayüz tasarımı ve frontend", "Interface design and frontend"],
    team: ["HSD OSTİM Teknik ekibi", "The HSD OSTİM Technical University team"],
    context: [
      "Üniversitedeki Huawei Student Developers topluluğu için site",
      "A site for the Huawei Student Developers community at my university",
    ],
    overview: [
      [
        "Topluluğun duyuruları, etkinlikleri ve projeleri dağınık duruyordu. Hepsini toplayan bir siteyi önce Figma'da tasarladım, sonra Next.js ile kodladım.",
        "The community's announcements, events and projects were scattered. I designed a site that gathers them in Figma first, then coded it in Next.js.",
      ],
      [
        "Tasarım dosyasında bileşenler, açılış sayfası, profil ekranları ve yönetim paneli var. Kodda buna SSS, galeri ve ayarlar gibi sayfalar eklendi.",
        "The design file covers components, the landing page, profile screens and a dashboard. The code adds pages such as FAQ, gallery and settings.",
      ],
    ],
    decisions: [
      {
        title: ["Önce bileşenler", "Components first"],
        text: [
          "Düğme, kart ve form gibi parçaları Figma'da ayrı bileşen olarak çizdim. Kodlarken aynı parçaları aynı adlarla yazmak işi hızlandırdı.",
          "I drew buttons, cards and forms as separate components in Figma. Writing the same parts under the same names in code made the work faster.",
        ],
      },
      {
        title: ["Siyah zemin, tek kırmızı", "Black background, one red"],
        text: [
          "HSD'nin kırmızısını yalnızca düğmelerde ve vurgularda kullandım. Duyuru gibi çok metinli sayfalar böylece sakin kaldı.",
          "HSD's red appears only on buttons and highlights, which keeps text-heavy pages such as announcements calm.",
        ],
      },
    ],
    timeline: [
      { date: "2025-07-12", text: ["Kodlamaya başladım.", "Started coding."] },
      {
        date: "2025-07-17",
        text: [
          "Sayfaların çoğu beş günde tamamlandı.",
          "Most pages were finished within five days.",
        ],
      },
      { date: "2025-08-19", text: ["Son commit.", "Last commit."] },
    ],
    limits: [
      [
        "Ekranlardaki üyeler ve duyurular örnek veri, depo yalnızca ön yüzü içeriyor.",
        "Members and announcements on screen are sample data; the repository holds only the frontend.",
      ],
      ["Şu an yayında bir adresi yok.", "It has no live address at the moment."],
    ],
    shots: [
      {
        file: "announcements",
        size: WIDE,
        caption: [
          "Duyurular: önemliler üstte, filtre altta.",
          "Announcements, with the important ones on top and filters below.",
        ],
      },
      {
        file: "home",
        size: WIDE,
        caption: [
          "Kodlanmış ana sayfa, örnek üye kartlarıyla.",
          "The coded home page with sample member cards.",
        ],
      },
      { file: "projects", size: WIDE, caption: ["Projeler sayfası.", "The projects page."] },
      { file: "faq", size: WIDE, caption: ["Aranabilen SSS sayfası.", "The searchable FAQ page."] },
    ],
    source: [
      "Tasarım Figma Community'de, ön yüz kodu GitHub'da açık.",
      "The design is on Figma Community and the frontend code is on GitHub.",
    ],
  },
  {
    id: "restaurant-menu",
    category: "DesignApplication",
    role: ["Arayüz tasarımı", "Interface design"],
    team: SOLO,
    context: ["Topluluk için ücretsiz Figma şablonu", "A free Figma template for the community"],
    overview: [
      [
        "Masadaki QR koddan açılan menüler genelde bir PDF. Bu şablonda menü gerçek bir mobil uygulama gibi: kategoriler, arama, ürün detayı ve sepet var.",
        "Menus opened from a QR code on the table are usually a PDF. In this template the menu behaves like a mobile app, with categories, search, product details and a cart.",
      ],
      [
        "Müşteri garson çağırabiliyor ve memnuniyet anketini doldurabiliyor. Ekranlar açık ve koyu renkte hazır.",
        "Guests can call a waiter and fill in a satisfaction survey. The screens come in light and dark.",
      ],
    ],
    decisions: [
      {
        title: ["Garson çağırma hep görünür", "Calling a waiter is always visible"],
        text: [
          "Garson Çağır düğmesi ekranın altında sabit. Lokantada en sık gereken şey için menüde gezinmek gerekmiyor.",
          "The call button stays at the bottom of the screen, so you don't have to search the menu for the thing you need most often.",
        ],
      },
      {
        title: ["Boy seçimi fiyatla birlikte", "Size and price together"],
        text: [
          "Ürün detayında her boyun yanında farkı yazıyor: orta +40, büyük +80. Toplam, sepete gitmeden görülüyor.",
          "On the product screen each size shows its difference, such as medium +40 and large +80, so you see the cost before the cart.",
        ],
      },
    ],
    limits: [
      ["Yalnızca tasarım, çalışan bir kodu yok.", "It is a design only; there is no working code."],
      ["Yazılar ve ürünler örnek.", "The text and products are placeholders."],
    ],
    source: DESIGN_SOURCE,
  },
];
