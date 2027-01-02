import { OPEN, PHONE, VIDEO_TEAM, WIDE, type ProjectDetail, type Text } from "./types";

const ROLE: Text = ["Kod ve anlatım", "Code and narration"];
const CONTEXT: Text = ["YouTube videosunun örnek projesi", "The sample project of a YouTube video"];

export const VIDEO_DETAILS: ProjectDetail[] = [
  {
    id: "opus-vs-astra",
    category: "DeveloperApplication",
    start: "2026-12-24",
    end: "2026-12-25",
    role: ["Testi hazırlama ve puanlama", "Test design and scoring"],
    team: VIDEO_TEAM,
    context: CONTEXT,
    overview: [
      [
        "İki yapay zekâ modelini karşılaştıran çok video var ama çoğunda işler birbirinden farklı. Ben ikisine de aynı marka görselini ve aynı promptları verdim: KUZEY adında uydurma bir soğuk kahve markası.",
        "Many videos compare AI models, but the tasks often differ. I gave both the same brand image and the same prompts, for KUZEY, a made-up cold coffee brand.",
      ],
      [
        "Her model beş iş yaptı: 3D otomat, tanıtım sitesi, tarayıcı oyunu, afiş ve reklam filmi. Puanlarken hangisinin hangi modele ait olduğunu bilmiyordum. Sonuç Opus 39, Astra 26.",
        "Each model did five jobs: a 3D vending machine, a website, a browser game, posters and an ad. I did not know which model made which while scoring. The result was Opus 39, Astra 26.",
      ],
    ],
    decisions: [
      {
        title: ["Kör puanlama", "Blind scoring"],
        text: [
          "Opus beş işin dördünü aldı: 9-5, 7-3, 8-5 ve 10-5. Dördüncü işte Astra 8-5 öndeydi.",
          "Opus won four of the five jobs, 9-5, 7-3, 8-5 and 10-5. Astra took the fourth, 8-5.",
        ],
      },
      {
        title: ["Süre ve maliyet de yazıyor", "Time and cost are listed too"],
        text: [
          "Opus yaklaşık 112 dakika, Astra 37 dakika çalıştı. Harcanan kredi 138,80'e karşı 104,65. Yani iyi sonuç daha yavaş ve daha pahalıydı.",
          "Opus worked for about 112 minutes and Astra for 37. They used 138.80 and 104.65 credits. The better result was slower and cost more.",
        ],
      },
      {
        title: ["İlk ve düzeltilmiş hâller yan yana", "First and revised versions side by side"],
        text: [
          "Depoda promptların tamamı ve her işin hem ilk hem düzeltilmiş hâli var. Sonuca katılmıyorsan kendin bakabilirsin.",
          "The repository has every prompt and both the first and revised version of each job. If you disagree with the result, you can look for yourself.",
        ],
      },
    ],
    timeline: [
      {
        date: "2026-12-24",
        text: ["Testler yapıldı ve puanlandı.", "The tests were run and scored."],
      },
      { date: "2026-12-25", text: ["Depo herkese açıldı.", "The repository was made public."] },
    ],
    limits: [
      [
        "Bilimsel bir ölçüm değil: bir kişi puanladı ve her iş bir kez denendi.",
        "It is not a scientific benchmark: one person scored it and each job was tried once.",
      ],
      ["KUZEY gerçek bir marka değil.", "KUZEY is not a real brand."],
    ],
    shots: [
      {
        file: "vending-opus",
        size: WIDE,
        caption: ["Opus'un yaptığı 3D otomat.", "The 3D vending machine by Opus."],
      },
      {
        file: "vending-astra",
        size: WIDE,
        caption: ["Astra'nın yaptığı 3D otomat.", "The 3D vending machine by Astra."],
      },
      {
        file: "website-opus",
        size: WIDE,
        caption: ["Opus'un tanıtım sitesi.", "The website by Opus."],
      },
      {
        file: "game-opus",
        size: WIDE,
        caption: ["Opus'un oyunu: Erimeden.", "The game by Opus, called Erimeden."],
      },
    ],
    source: OPEN,
  },
  {
    id: "what-is-an-api",
    category: "EducationalApplication",
    languages: ["JavaScript"],
    start: "2026-01-13",
    end: "2026-01-13",
    role: ROLE,
    team: VIDEO_TEAM,
    context: CONTEXT,
    overview: [
      [
        "API anlatılırken genelde garson örneği verilir ve orada kalınır. Burada garsonu izliyorsun: düğmeye basınca isteğin yola çıkışı, sunucunun cevabı ve verinin ekrana gelişi sırayla yazıyor.",
        "APIs are usually explained with a waiter and left there. Here you watch the waiter: press the button and see the request leave, the server answer and the data reach the screen, in order.",
      ],
      [
        "Ön yüz React, sunucu Express. İki tarafın kaydını yan yana açınca aynı isteğin iki ucunu görüyorsun.",
        "The interface is React and the server is Express. Put both logs side by side and you see the two ends of the same request.",
      ],
    ],
    decisions: [
      {
        title: ["Ön yüz ve sunucu ayrı klasörde", "Interface and server in separate folders"],
        text: [
          "İkisi ayrı programlar olarak çalışıyor. API'nin iki program arasındaki anlaşma olduğu böyle daha net görünüyor.",
          "They run as two programs, which makes it clearer that an API is an agreement between programs.",
        ],
      },
      {
        title: ["Veritabanı yerine hazır liste", "A ready list instead of a database"],
        text: [
          "Kullanıcılar bir dosyadan geliyor. Konu API olduğu için veritabanı kurulumuyla dikkat dağıtmak istemedim.",
          "The users come from a file. The topic is APIs, so I didn't want a database setup to get in the way.",
        ],
      },
    ],
    timeline: [{ date: "2026-01-13", text: ["Proje hazırlandı.", "The project was made."] }],
    limits: [
      [
        "Yetki kontrolü gerçek değil, yalnızca kayıtta görünen bir adım.",
        "The permission check is not real, just a step shown in the log.",
      ],
      [
        "Yalnızca veri okuyor, ekleme ve silme yok.",
        "It only reads data; there is no adding or deleting.",
      ],
    ],
    shots: [
      {
        file: "request-log",
        size: WIDE,
        caption: [
          "İstek, bekleme, cevap ve ekrana yazma adımları.",
          "The request, wait, response and render steps.",
        ],
      },
    ],
    source: OPEN,
  },
  {
    id: "supabase-youtube",
    category: "EducationalApplication",
    languages: ["TypeScript"],
    start: "2026-02-23",
    end: "2026-03-10",
    role: ROLE,
    team: VIDEO_TEAM,
    context: CONTEXT,
    overview: [
      [
        "Sunucu yazmadan gerçek bir uygulama yapılabilir mi? Bu projede kayıt, giriş, görev ekleme ve görsel yükleme var ama ayrı bir backend yok. Hepsini Supabase üstleniyor.",
        "Can you build a real app without writing a server? This one has sign-up, login, adding tasks and uploading images, with no separate backend. Supabase handles all of it.",
      ],
    ],
    decisions: [
      {
        title: ["Güvenlik veritabanında", "Security in the database"],
        text: [
          "Tarayıcı veritabanına doğrudan bağlandığı için kuralların orada olması şart. Satır bazlı güvenlik herkese yalnızca kendi görevlerini gösteriyor.",
          "The browser talks to the database directly, so the rules have to live there. Row-level security shows each user only their own tasks.",
        ],
      },
      {
        title: ["Görseller ayrı depoda", "Images in their own storage"],
        text: [
          "Görev satırında görselin yalnızca adresi var, dosyanın kendisi Supabase Storage'da.",
          "A task row holds only the image address; the file itself is in Supabase Storage.",
        ],
      },
    ],
    timeline: [
      { date: "2026-02-23", text: ["İlk commit.", "First commit."] },
      {
        date: "2026-03-10",
        text: ["Kayıt, giriş ve görevler tamamlandı.", "Sign-up, login and tasks were finished."],
      },
    ],
    limits: [
      ["Görevi düzenleme ve silme yok.", "Tasks can't be edited or deleted."],
      [
        "Çalıştırmak için kendi Supabase projeni açman gerekiyor.",
        "You need your own Supabase project to run it.",
      ],
    ],
    shots: [{ file: "register", size: WIDE, caption: ["Kayıt ekranı.", "The sign-up screen."] }],
    source: OPEN,
  },
  {
    id: "cloudflare-video-demo",
    category: "EducationalApplication",
    languages: ["JavaScript"],
    start: "2026-10-02",
    end: "2026-10-02",
    role: ROLE,
    team: VIDEO_TEAM,
    context: CONTEXT,
    overview: [
      [
        "Cloudflare Workers'ı anlatırken tek dosyada biten bir örnek istedim. Ortaya resmî dokümanları listeleyen küçük bir rehber çıktı. Sayfayı da veriyi de aynı Worker gönderiyor.",
        "I wanted a Cloudflare Workers example that fits in one file. The result is a small guide to official docs, where the same Worker sends both the page and the data.",
      ],
    ],
    decisions: [
      {
        title: ["İki adres, tek Worker", "Two addresses, one Worker"],
        text: [
          "Ana adres HTML, /api/resources ise JSON döndürüyor. Bir sunucunun aynı anda ikisini de yapabildiği tek bakışta görülüyor.",
          "The root address returns HTML and /api/resources returns JSON, so you see at a glance that one server can do both.",
        ],
      },
      {
        title: ["Framework yok", "No framework"],
        text: [
          "Kurulacak paket az, derleme adımı hiç yok. Kodu okuyan kişi yalnızca Worker'ın kendisini görüyor.",
          "There is little to install and nothing to build. Anyone reading the code sees only the Worker itself.",
        ],
      },
    ],
    timeline: [{ date: "2026-10-02", text: ["Proje hazırlandı.", "The project was made."] }],
    limits: [
      [
        "Kaynak listesi kodun içinde, yeni kaynak eklemek için yeniden yayınlamak gerekiyor.",
        "The list is in the code, so adding a resource means deploying again.",
      ],
      ["Veritabanı ve kullanıcı girişi yok.", "It has no database and no login."],
    ],
    shots: [
      {
        file: "guide",
        size: WIDE,
        caption: [
          "Arama ve filtreyle kaynak listesi.",
          "The resource list with search and filters.",
        ],
      },
    ],
    source: OPEN,
  },
  {
    id: "sunucu-nedir",
    category: "EducationalApplication",
    languages: ["Python"],
    technologies: ["Python", "Flask", "SQLite", "Docker", "Caddy"],
    start: "2026-12-13",
    end: "2026-12-13",
    role: ROLE,
    team: VIDEO_TEAM,
    context: CONTEXT,
    overview: [
      [
        "Sunucunun ne işe yaradığını en kolay iki telefonla göstermek mümkün. QR kodu okutuyorsun, birinde sayıyı artırıyorsun, diğerinde de artıyor. Çünkü sayı telefonda değil, sunucuda.",
        "The easiest way to show what a server does is with two phones. Scan the QR code, raise the number on one and it goes up on the other, because the number is on the server and not on the phone.",
      ],
      [
        "Önce kendi bilgisayarında, aynı Wi-Fi'da deniyorsun. Sonra aynı kodu gerçek bir sunucuya taşıyorsun ve dünyanın her yerinden açılıyor.",
        "You try it on your own computer first, over the same Wi-Fi. Then you move the same code to a real server and it opens from anywhere.",
      ],
    ],
    decisions: [
      {
        title: ["Bağlantı kopunca çift saymamak", "No double counting after a dropped connection"],
        text: [
          "Tekrar bağlanınca uygulama yalnızca sayıyı okuyor, son tıklamayı yeniden göndermiyor. Yoksa cevap kaybolduğunda sayı iki kez artabilirdi.",
          "When it reconnects, the app only reads the number and does not resend the last click. Otherwise a lost reply could count twice.",
        ],
      },
      {
        title: ["Sayı dosyada", "The number is in a file"],
        text: [
          "SQLite kullanıldığı için program kapanıp açılsa da sayaç kaldığı yerden devam ediyor.",
          "Because it uses SQLite, the counter carries on where it was even after a restart.",
        ],
      },
    ],
    timeline: [{ date: "2026-12-13", text: ["Proje hazırlandı.", "The project was made."] }],
    limits: [
      [
        "Herkes aynı sayıyı artırıyor, kullanıcı ayrımı yok.",
        "Everyone raises the same number; there are no separate users.",
      ],
      [
        "Sayı ekranda anında değil, istek gidince yenileniyor.",
        "The number refreshes with a request rather than through a live connection.",
      ],
    ],
    shots: [
      {
        file: "counter",
        size: PHONE,
        caption: ["Telefondaki ortak sayaç.", "The shared counter on a phone."],
      },
    ],
    source: OPEN,
  },
  {
    id: "tek-sunucuda-kac-proje",
    category: "EducationalApplication",
    languages: ["Python"],
    start: "2026-12-13",
    end: "2026-12-13",
    role: ROLE,
    team: VIDEO_TEAM,
    context: CONTEXT,
    overview: [
      [
        "Küçük bir sunucu kiralayan herkesin sorusu bu: içine kaç proje sığar? Tahmin etmek yerine ölçtüm. Panel beş küçük uygulamayı sırayla açıyor: portföy, sayaç, notlar, galeri ve bağlantı kısaltıcı.",
        "Everyone who rents a small server asks how many projects fit in it. I measured instead of guessing. The panel starts five small apps one by one: a portfolio, counter, notes, gallery and link shortener.",
      ],
      [
        "Üzerine sekiz sayaç daha eklenebiliyor, toplam 13 uygulama. Bu sırada RAM, CPU ve disk kullanımı ekranda.",
        "You can add eight more counters for 13 apps in total, with RAM, CPU and disk use on screen.",
      ],
    ],
    decisions: [
      {
        title: ["Her uygulama ayrı süreç", "Each app is its own process"],
        text: [
          "Gerçek hayatta da projeler birbirinden bağımsız çalışır. Hepsini tek programa koymak RAM sonucunu olduğundan iyi gösterirdi.",
          "Real projects run separately from each other. Putting them in one program would make the RAM result look better than it is.",
        ],
      },
      {
        title: [
          "Ölçümde neyin başarı olduğu baştan belli",
          "What counts as success is set beforehand",
        ],
        text: [
          "15 saniye ısınma, 60 saniye ölçüm. İsteklerin en az yüzde 95'i bir saniyenin altında cevap alırsa o sayı geçiyor.",
          "There are 15 seconds of warm-up and 60 of measuring. A number passes if at least 95 percent of requests are answered within a second.",
        ],
      },
    ],
    timeline: [{ date: "2026-12-13", text: ["Proje hazırlandı.", "The project was made."] }],
    limits: [
      [
        "Aynı anda kaç ziyaretçi kaldırdığını ölçmüyor, yalnızca kaç projenin birlikte çalıştığını.",
        "It measures how many projects run together, not how many visitors they can take at once.",
      ],
      [
        "Uygulamalar küçük. Büyük bir projede sayı düşer.",
        "The apps are small. With a large project the number drops.",
      ],
    ],
    shots: [
      {
        file: "panel",
        size: WIDE,
        caption: [
          "Kendi bilgisayarımda beş uygulama açıkken panel.",
          "The panel with five apps running on my own computer.",
        ],
      },
    ],
    source: OPEN,
  },
  {
    id: "cicd-video-demo",
    category: "EducationalApplication",
    languages: ["JavaScript"],
    start: "2026-09-26",
    end: "2026-09-26",
    role: ROLE,
    team: VIDEO_TEAM,
    context: CONTEXT,
    overview: [
      [
        "CI/CD'yi anlatmak için küçük bir indirim hesaplayıcı yaptım. Asıl konu hesaplayıcı değil, kodu gönderdikten sonra olanlar: GitHub Actions testleri çalıştırıyor, sayfayı derliyor ve sunucuya koyuyor.",
        "I made a small discount calculator to explain CI/CD. The point is not the calculator but what follows a push: GitHub Actions runs the tests, builds the page and puts it on the server.",
      ],
    ],
    decisions: [
      {
        title: ["Test geçmezse yayın yok", "No release without passing tests"],
        text: [
          "Altı test var. Birini bilerek bozduğunda yayın adımı hiç başlamıyor. Videoda da tam olarak bunu gösteriyorum.",
          "There are six tests. Break one on purpose and the release step never starts, which is what I show in the video.",
        ],
      },
      {
        title: ["Sunucuda yalnızca hazır dosyalar", "Only finished files on the server"],
        text: [
          "Derleme GitHub'ın makinesinde yapılıyor. Sunucuda Node.js yok, yalnızca Nginx ve çıkan dosyalar var.",
          "The build happens on GitHub's machine. The server has no Node.js, only Nginx and the output.",
        ],
      },
      {
        title: ["Sunucunun kimliği sabit", "The server's identity is pinned"],
        text: [
          "Bağlanılacak sunucunun anahtarı önceden kayıtlı. Başka bir makine araya girerse dosyalar gönderilmiyor. Yeni sürüm açılmazsa betik bir öncekine dönüyor.",
          "The server's key is saved in advance, so files are not sent if another machine gets in the way. If the new release doesn't open, the script goes back to the previous one.",
        ],
      },
    ],
    timeline: [{ date: "2026-09-26", text: ["Proje hazırlandı.", "The project was made."] }],
    limits: [
      [
        "Tek sunucu var, ayrı bir test ortamı yok.",
        "There is one server and no separate test environment.",
      ],
    ],
    shots: [
      {
        file: "calculator",
        size: WIDE,
        caption: ["Yayınlanan hesaplayıcı.", "The calculator that gets released."],
      },
    ],
    source: OPEN,
  },
  {
    id: "supabase-notlar",
    category: "EducationalApplication",
    languages: ["TypeScript"],
    start: "2026-10-31",
    end: "2026-10-31",
    role: ROLE,
    team: VIDEO_TEAM,
    context: CONTEXT,
    overview: [
      [
        "Supabase'i kendi sunucuna kurabiliyorsun ama kurulumdan sonra gerçekten çalıştığını görmek istiyorsun. Bu küçük not uygulaması tam bunun için: not ekliyorsun, sayfayı yenilediğinde hâlâ orada.",
        "You can host Supabase on your own server, but after the setup you want to see it working. This small notes app is for that: add a note, refresh the page and it is still there.",
      ],
    ],
    decisions: [
      {
        title: ["Aynı sunucu, ayrı adresler", "Same server, separate addresses"],
        text: [
          "Uygulama ve Supabase Docker'da yan yana duruyor. Caddy gelen isteği adrese göre yönlendiriyor ve sertifikaları kendisi alıyor.",
          "The app and Supabase sit side by side in Docker. Caddy routes requests by address and gets the certificates itself.",
        ],
      },
      {
        title: ["Bulut sürümüyle aynı kod", "The same code as the cloud version"],
        text: [
          "Uygulama yalnızca bir adres ve anahtar biliyor. Kendi sunucun yerine Supabase'in bulutunu yazarsan kod değişmeden çalışıyor.",
          "The app knows only an address and a key. Point it at Supabase's cloud instead of your server and it works with no code changes.",
        ],
      },
    ],
    timeline: [{ date: "2026-10-31", text: ["Proje hazırlandı.", "The project was made."] }],
    limits: [
      [
        "Notlar herkese açık. Giriş yok, güvenlik kuralları demo için bilerek gevşek. Gerçek bir uygulamada böyle bırakma.",
        "Notes are open to everyone. There is no login and the security rules are loose on purpose. Don't leave it like this in a real app.",
      ],
    ],
    source: OPEN,
  },
  {
    id: "frontend-testing",
    category: "EducationalApplication",
    languages: ["TypeScript"],
    start: "2026-04-24",
    end: "2026-04-24",
    role: ROLE,
    team: VIDEO_TEAM,
    context: [
      "Sponsorlu YouTube videosunun örnek projesi",
      "The sample project of a sponsored YouTube video",
    ],
    overview: [
      [
        "Unit, integration ve E2E testlerin farkını tanımla değil, aynı projede üçünü de yazarak anlattım. Küçük bir mağaza var: ürünler, sepet hesabı ve bülten formu.",
        "I explained the difference between unit, integration and E2E tests by writing all three in one project instead of defining them. It is a small shop with products, a cart calculation and a newsletter form.",
      ],
    ],
    decisions: [
      {
        title: ["Unit: sepet hesabı", "Unit: the cart calculation"],
        text: [
          "Toplam, KDV ve fiyat biçimi düz fonksiyonlar. Vitest boş sepeti ve eksi fiyatı da deniyor.",
          "Subtotal, VAT and price formatting are plain functions. Vitest also tries an empty cart and a negative price.",
        ],
      },
      {
        title: ["Integration: bülten formu", "Integration: the newsletter form"],
        text: [
          "React Testing Library kullanıcı gibi yazıyor ve düğmeye basıyor, sonra ekranda başarı mesajını arıyor.",
          "React Testing Library types and clicks like a user, then looks for the success message on screen.",
        ],
      },
      {
        title: ["E2E: baştan sona bir gezinti", "E2E: one visit from start to finish"],
        text: [
          "Playwright gerçek bir tarayıcı açıp siteyi ziyaretçi gibi kullanıyor. En yavaş test bu olduğu için bir tane var.",
          "Playwright opens a real browser and uses the site like a visitor. It is the slowest kind, so there is just one.",
        ],
      },
    ],
    timeline: [{ date: "2026-04-24", text: ["Proje hazırlandı.", "The project was made."] }],
    limits: [
      [
        "Mağaza gerçek değil: ödeme yok, bülten formu bir yere kayıt göndermiyor.",
        "The shop is not real: there is no payment, and the form does not send anything.",
      ],
      ["Video TestSprite sponsorluğunda hazırlandı.", "The video was sponsored by TestSprite."],
    ],
    shots: [
      {
        file: "newsletter",
        size: WIDE,
        caption: [
          "Integration testinin aradığı başarı mesajı.",
          "The success message the integration test looks for.",
        ],
      },
      { file: "products", size: WIDE, caption: ["Ürünler sayfası.", "The products page."] },
    ],
    source: OPEN,
  },
  {
    id: "edit-flow",
    category: "MultimediaApplication",
    start: "2026-11-12",
    end: "2026-11-12",
    role: ["Akış tasarımı", "Workflow design"],
    team: VIDEO_TEAM,
    context: [
      "Kendi videolarımda kullandığım çalışma alanı",
      "The workspace I use for my own videos",
    ],
    overview: [
      [
        "Videolarımı klasik bir kurgu programıyla değil, kodla editliyorum. Ham kaydı klasöre koyuyorum; Claude Code tekrarları ve boşlukları ayıklıyor, altyazıyı hazırlıyor ve sahneleri yazıyor.",
        "I edit my videos with code rather than a classic editor. I put the raw recording in a folder, and Claude Code finds retakes and silences, prepares captions and writes the scenes.",
      ],
      [
        "Her sahne bir HTML sayfası. Hareketleri GSAP yapıyor, HyperFrames de sayfayı kare kare videoya çeviriyor. Bir yazıyı düzeltmek için satırı değiştirmek yetiyor.",
        "Each scene is an HTML page. GSAP moves it and HyperFrames turns the page into video frame by frame. Fixing a caption means changing a line.",
      ],
    ],
    decisions: [
      {
        title: ["Stil kuralları dosyada", "Style rules in a file"],
        text: [
          "Renk, yazı tipi ve hareket kuralları projede yazılı. Ajan her videoda aynı dosyayı okuduğu için videolar birbirine benziyor.",
          "Colour, type and motion rules are written in the project. The agent reads the same file each time, so the videos match.",
        ],
      },
      {
        title: ["Ham kayıtlar depoda yok", "No raw footage in the repository"],
        text: [
          "Ham videoları ve yüz referanslarını bilerek koymadım. Depodaki şey akışın kendisi.",
          "I left out raw videos and face references on purpose. What is in the repository is the workflow itself.",
        ],
      },
    ],
    timeline: [
      {
        date: "2026-11-12",
        text: ["Çalışma alanı herkese açıldı.", "The workspace was made public."],
      },
    ],
    limits: [
      [
        "Tek tuşla video çıkarmıyor. Kesimleri ve son hâli ben kontrol ediyorum.",
        "It does not make a video with one click. I check the cuts and the final result.",
      ],
      [
        "Benim videolarıma göre ayarlı, kendi stilin için kuralları değiştirmen gerekiyor.",
        "It is set up for my videos, so you need to change the rules for your own style.",
      ],
    ],
    source: OPEN,
  },
];
