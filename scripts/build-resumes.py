# Generates the one-page TR/EN resumes with ReportLab (Calibri, Letter).
# Usage: python scripts/build-resumes.py <out-dir>  -> copy resume-tr.pdf / resume-en.pdf to public/tr|en/resume.pdf

from pathlib import Path
import sys
from xml.sax.saxutils import escape
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from reportlab.lib.colors import HexColor

OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)
for face, filename in [('CV','calibri.ttf'),('CV-Bold','calibrib.ttf'),('CV-Italic','calibrii.ttf'),('CV-BoldItalic','calibriz.ttf')]:
    pdfmetrics.registerFont(TTFont(face, 'C:/Windows/Fonts/' + filename))
pdfmetrics.registerFontFamily('CV', normal='CV', bold='CV-Bold', italic='CV-Italic', boldItalic='CV-BoldItalic')

def link(label, url):
    return f'<link href="{escape(url)}" color="#0056bc"><u>{escape(label)}</u></link>'

CK = link('commitkingdom.com', 'https://commitkingdom.com')

DATA = {
'tr': {
 'about': 'Küçük yaştan beri yazılım ve teknolojiyle ilgilenen bir yazılım mühendisi adayıyım. 2025’ten bu yana LinkedIn, YouTube ve Instagram’da teknoloji, Linux, self-hosting, yapay zeka ve yazılım üzerine içerik üretiyorum. İşimi severek, özenle ve ayrıntılara dikkat ederek yapıyorum.',
 'sections': ['Eğitim','Beceriler','Topluluk & Gönüllülük','Deneyim','Projeler','Başarılar','Sertifikalar'],
 'education': ('OSTİM Teknik Üniversitesi - Yazılım Mühendisliği Lisans', '2024 - Devam Ediyor'),
 'edu_extra': 'GPA: 3.17 | Huawei Öğrenci Geliştiriciler Topluluğu - Proje ve Yazılım Lideri | Münazara Kulübü - Kurucu',
 'skills': [
 ('Ön Yüz', 'React.js, Next.js, Angular, React Native, Electron.js, Tailwind CSS, Bootstrap, Redux, Zustand'),
 ('Arka Yüz', '.NET 10, Node.js, REST API, JWT Auth, EF Core, Prisma, Mongoose, Socket.io'),
 ('Programlama Dilleri', 'JavaScript (orta), TypeScript (orta), C#'),
 ('Veritabanı, Tasarım ve Araçlar', 'PostgreSQL, MongoDB, Firebase, Supabase, Docker, Figma, Git, GitHub, Vercel AI SDK, Postman')],
 'community': [
 ('Münazara Kulübü - Kurucu Başkan:', '100 kişilik toplulukta 20+ etkinlik düzenledim; 3+ turnuvaya katıldım.', '2024-2026'),
 ('Ottoqua Teknoloji Takımı - Yazılım Takım Lideri:', '7 kişilik ekibe liderlik ederek yazılım projeleri geliştirdim.', '2024-2025'),
 ('Google Developers Group - Çekirdek Ekip:', '3 hackathon düzenledim ve katılımcılara mentorluk yaptım.', '2024-2025'),
 ('Huawei Student Developers - Çekirdek Ekip:', 'Proje komite liderliği yaptım; 3 etkinlik ve 1 hackathon düzenledik.', '2024-2025'),
 ('Shipin - Teknik Çekirdek Ekip ve Sosyal Medya Yöneticisi:', 'Teknik operasyonları ve sosyal medyayı yönettim.', '2026-2026')],
 'jobs': [
 ('Teknoloji İçerik Üreticisi, Hosting Dünyam Bilişim Teknolojileri - Uzaktan (Sözleşmeli)', 'Aralık 2026 - Devam Ediyor', [
 'Her hafta self-hosting, sunucu, bulut ve yapay zeka temalı eğitici içerikler hazırlıyorum.']),
 ('Full Stack Geliştirici, Omedya Bilişim A.Ş. - Ankara', 'Temmuz 2025 - Devam Ediyor', [
 'Clevio.kids için 50+ oyun içeren monorepo mobil uygulama projesinde yer aldım; React Native ile 30+ oyunun mantığını geliştirdim.',
 'OSTİM, 7 sanayi kümesi, OSTİM İstihdam ve Dış Ticaret portallarında görev aldım; 6.500+ firma ve 10.000+ kullanıcının kullandığı sistemler geliştirdim. Yapay zeka ajanları ve otomasyon servisleri geliştirdim.',
 '<b>Teknolojiler:</b> React Native, Angular, Astro.js, Tailwind CSS, Material UI, C# / .NET 10, PostgreSQL, MongoDB.']),
 ('Yarı Zamanlı Full Stack Geliştirici, ARC Dış Ticaret - Ankara', 'Şubat 2025 - Haziran 2025', [
 '10+ firmanın web sitesini tamamladım; 250+ kişinin kullandığı Gemini tabanlı RAG chatbot geliştirdim. UI/UX ve uçtan uca geliştirme süreçlerini yönettim. <b>Teknolojiler:</b> React, Next.js, Express.js, Supabase, Firebase, MongoDB.']),
 ('Stajyer Full Stack Geliştirici, Tarvina Yazılım Teknolojileri', 'Ekim 2024 - Aralık 2024', [
 '8 kişilik ekipte Agile/Scrum ile çalıştım; 3+ web uygulaması ve kullanıcı akışı tasarladım. Next.js, Express.js ve MongoDB ile yorum yanıtlama, beğeni ve istatistik özellikleri içeren uçtan uca bir blog geliştirdim.'])],
 'projects': [
 ('Commit Kingdom - Geliştiriciler için Strateji/RPG Oyunu | ' + CK, 'Ekim 2026 - Devam Ediyor', [
 'Kurucu ve tek geliştirici olarak; VS Code/JetBrains eklentileri ve Electron masaüstü uygulamasıyla doğrulanan kodlama emeğini enerji, XP ve altına çeviren 2D strateji oyununu uçtan uca geliştiriyorum.',
 'iOS, Android ve web tek React Native kod tabanından (react-native-web, Phaser 3 oyun dünyası); .NET 10 modüler monolit, EF Core + PostgreSQL ve transactional outbox; Angular zoneless yönetim paneli, Astro sitesi, Go tabanlı açık kaynak Tracker, RevenueCat, Docker ve Cloudflare.']),
 ('OSTİM + 7 Sanayi Kümesi - Çok Kiracılı Dijital Platform', 'Temmuz 2025 - Mayıs 2026', [
 'OSTİM ve ARUS, HTK, ENERJİK, İSİM, KAUÇUK, MEDİKAL, OSSA için alan adına göre kiracı belirleyen ortak platform geliştirdim. OmdCore, .NET 10, EF Core ve PostgreSQL ile veri izolasyonu, yetkili çapraz kiracı yönetimi ve kuruma özel marka desteği sağladım.',
 'Angular 20 zoneless yönetim paneli; dinamik CRUD, rol tabanlı yetkilendirme, içerik, firma dizini ve raporlama modülleri geliştirdim. Astro temalarını Liquid/Fluid ile .NET üzerinde sunucu tarafında işleyerek çok dilli, SEO uyumlu web siteleri sundum.']),
 ('OSTİM İstihdam - İstihdam ve İşe Alım Platformu', '', [
 'OmdCore, .NET 10, EF Core, PostgreSQL ve Angular 20 ile ilan, başvuru, aday takibi ve raporlama modülleri geliştirdim; İŞKUR senkronizasyonu, Gemini içerik denetimi ve e-posta/SMS bildirimlerini entegre ettim. Aynı kod tabanından OSTİM ve CV Sağlık kurulumlarını sundum.'])],
 'all_projects': 'Tüm projeler:', 'projects_label': 'poyrazavsever.com/tr/projects', 'projects_url': 'https://www.poyrazavsever.com/tr/projects',
 'achievements': [
 ('Growth Circuit 2026 - Elginkan Vakfı Büyük Ödülü:', 'Targiz ekibiyle ODTÜ Teknokent hızlandırma programında 1.500.000 TL’lik büyük ödülü kazandık.'),
 ('Growth Circuit 2026 - OSTİM Teknopark Özel Ödülü:', 'Aynı Demo Day’de Targiz ile OSTİM Teknopark ve OSTİM GSYF’nin özel ödülünü de aldık.'),
 ('ODTÜ Edu Hackathon 2026 - ODTÜ Özel Ödülü:', 'Klasik sınav kâğıtlarını okuyup öğretmene puan önerisi sunan Twicely ile ödül aldık.'),
 ('OstimTech Proje Pazarı - 2.’lik Ödülü:', 'Targiz projesiyle 200+ başvurudan ve 7 finalistten 2. olduk.'),
 ('SİBA’25 Proje Pazarı - 2.’lik Ödülü:', 'Targiz projesiyle 50+ takımdan finale kalarak 2. olduk.'),
 ('LIFTZONE IDEACUBE - OSTİMTECH Hackathon 1.’liği:', '15 takım arasından 24 saat içinde geliştirdiğimiz proje ile 1. olduk.')],
 'certificates': [
 ('Scrimba:', 'The Tricky Parts of JavaScript, Learn JavaScript, Learn CSS Animations, Learn CSS Grid, Learn HTML + CSS', 'Haz - Tem 2026'),
 ('Turkcell Geleceği Yazanlar:', 'JavaScript 301, HTML - CSS 201, HTML 101 (eğitim ve sınavlar)', 'Haziran 2026'),
 ('Udemy:', 'Uygulamalı React Native Eğitimi - Android ve iOS için mobil uygulama geliştirme', 'Haziran 2025'),
 ('BTK Akademi:', 'REACT ile Web Programcılığı, Node.js ile Web Programcılığı, Versiyon Kontrol: Git & GitHub', '2024')],
 'all_certs': 'Tüm sertifikaları görüntüle:', 'certs_label': 'poyrazavsever.com/tr/about', 'certs_url': 'https://www.poyrazavsever.com/tr/about',
},
'en': {
 'about': 'Aspiring software engineer with a passion for software and technology since childhood. Since 2025, I have created content on technology, Linux, self-hosting, AI and software across LinkedIn, YouTube and Instagram. I approach my work with enthusiasm, care and attention to detail.',
 'sections': ['Education','Skills','Community & Volunteering','Experience','Projects','Achievements','Certificates'],
 'education': ('OSTİM Technical University - BS in Software Engineering', '2024 - Present'),
 'edu_extra': 'GPA: 3.17 | Huawei Student Developers Community - Project & Software Lead | Debate Club - Founder',
 'skills': [
 ('Frontend', 'React.js, Next.js, Angular, React Native, Electron.js, Tailwind CSS, Bootstrap, Redux, Zustand'),
 ('Backend', '.NET 10, Node.js, REST APIs, JWT Auth, EF Core, Prisma, Mongoose, Socket.io'),
 ('Languages', 'JavaScript (intermediate), TypeScript (intermediate), C#'),
 ('Databases, Design & Tools', 'PostgreSQL, MongoDB, Firebase, Supabase, Docker, Figma, Git, GitHub, Vercel AI SDK, Postman')],
 'community': [
 ('Debate Club - Founding President:', 'Organized 20+ events for a 100-person community; competed in 3+ tournaments.', '2024-2026'),
 ('Ottoqua Tech Team - Software Team Lead:', 'Led a team of 7 to deliver multiple software projects.', '2024-2025'),
 ('Google Developers Group - Core Team:', 'Organized 3 hackathons and mentored participants.', '2024-2025'),
 ('Huawei Student Developers - Core Team:', 'Led the project committee; organized 3 events and 1 hackathon.', '2024-2025'),
 ('Shipin - Technical Core Team & Social Media Manager:', 'Managed technical operations and social media.', '2026-2026')],
 'jobs': [
 ('Technology Content Creator, Hosting Dünyam Bilişim Teknolojileri - Remote (Contract)', 'Dec 2026 - Present', [
 'Create weekly educational content on self-hosting, servers, cloud and AI.']),
 ('Full Stack Developer, Omedya Bilişim A.Ş. - Ankara', 'July 2025 - Present', [
 'Contributed to the Clevio.kids monorepo mobile app with 50+ games; developed the logic for 30+ games using React Native.',
 'Worked on the OSTİM, 7 industrial cluster, OSTİM İstihdam and Foreign Trade portals; built systems used by 6,500+ companies and 10,000+ users. Developed AI agents and automation services.',
 '<b>Technologies:</b> React Native, Angular, Astro.js, Tailwind CSS, Material UI, C# / .NET 10, PostgreSQL, MongoDB.']),
 ('Part-Time Full Stack Developer, ARC Foreign Trade - Ankara', 'Feb 2025 - June 2025', [
 'Delivered websites for 10+ companies and a Gemini-based RAG chatbot used by 250+ people. Owned UI/UX and end-to-end development. <b>Technologies:</b> React, Next.js, Express.js, Supabase, Firebase, MongoDB.']),
 ('Intern Full Stack Developer, Tarvina Software Technologies', 'Oct 2024 - Dec 2024', [
 'Worked in an 8-person Agile/Scrum team; designed 3+ web applications and user flows. Built an end-to-end blog with Next.js, Express.js and MongoDB, including comment replies, likes and analytics.'])],
 'projects': [
 ('Commit Kingdom - Strategy/RPG Game for Developers | ' + CK, 'Oct 2026 - Present', [
 'As founder and solo developer, building end to end a 2D strategy game that turns coding effort verified through VS Code/JetBrains plugins and an Electron desktop app into energy, XP and gold.',
 'iOS, Android and web from one React Native codebase (react-native-web, Phaser 3 game world); .NET 10 modular monolith with EF Core + PostgreSQL and a transactional outbox; Angular zoneless admin panel, Astro site, open-source Go Tracker, RevenueCat, Docker and Cloudflare.']),
 ('OSTİM + 7 Industrial Clusters - Multi-Tenant Digital Platform', 'July 2025 - May 2026', [
 'Built a hostname-based platform for OSTİM and ARUS, HTK, ENERJİK, İSİM, KAUÇUK, MEDİKAL and OSSA. Used OmdCore, .NET 10, EF Core and PostgreSQL for tenant isolation, permissioned cross-tenant administration and tenant-specific branding.',
 'Delivered an Angular 20 zoneless admin panel with dynamic CRUD, role-based access, content, company directory and reporting modules. Rendered Astro-generated Liquid themes server-side in .NET via Fluid for localized, SEO-ready public websites.']),
 ('OSTİM İstihdam - Employment & Recruitment Platform', '', [
 'Built job listings, applications, candidate tracking and reporting with OmdCore, .NET 10, EF Core, PostgreSQL and Angular 20; integrated İŞKUR sync, Gemini moderation and email/SMS notifications. Shipped OSTİM and CV Sağlık deployments from one codebase.'])],
 'all_projects': 'All projects:', 'projects_label': 'poyrazavsever.com/en/projects', 'projects_url': 'https://www.poyrazavsever.com/en/projects',
 'achievements': [
 ('Growth Circuit 2026 - Elginkan Foundation Grand Prize:', 'Won the ₺1,500,000 grand prize with the Targiz team at ODTÜ Teknokent’s accelerator Demo Day.'),
 ('Growth Circuit 2026 - OSTİM Teknopark Special Award:', 'Also received the OSTİM Teknopark & OSTİM GSYF special award with Targiz at the same event.'),
 ('ODTÜ Edu Hackathon 2026 - ODTÜ Special Award:', 'Awarded for Twicely, which reads handwritten exam papers and suggests scores to teachers.'),
 ('OstimTech Project Market - 2nd Place:', 'Placed 2nd with Targiz out of 200+ applicants and 7 finalists.'),
 ('SİBA’25 Project Market - 2nd Place:', 'Placed 2nd with Targiz among 50+ teams after reaching the final.'),
 ('LIFTZONE IDEACUBE - OSTİMTECH Hackathon 1st Place:', 'Ranked 1st among 15 teams, delivering our project within 24 hours.')],
 'certificates': [
 ('Scrimba:', 'The Tricky Parts of JavaScript, Learn JavaScript, Learn CSS Animations, Learn CSS Grid, Learn HTML + CSS', 'June - July 2026'),
 ('Turkcell Geleceği Yazanlar:', 'JavaScript 301, HTML - CSS 201, HTML 101 (training and exams)', 'June 2026'),
 ('Udemy:', 'Practical React Native Training - mobile app development for Android and iOS', 'June 2025'),
 ('BTK Akademi:', 'Web Programming with React, Web Programming with Node.js, Version Control: Git & GitHub', '2024')],
 'all_certs': 'See all certificates:', 'certs_label': 'poyrazavsever.com/en/about', 'certs_url': 'https://www.poyrazavsever.com/en/about',
}}

class Resume:
    def __init__(self, lang, size=9, leading=10.45):
        self.lang=lang; self.size=size; self.leading=leading
        self.path=OUT/('resume-'+lang+'.pdf')
        self.c=canvas.Canvas(str(self.path), pagesize=(612,792))
        self.c.setTitle('Poyraz Avsever - '+('Türkçe Özgeçmiş' if lang=='tr' else 'English Resume'))
        self.c.setAuthor('Poyraz Avsever'); self.y=768; self.x=22; self.w=568
    def para(self, text, size=None, leading=None, indent=0, width=None, after=0):
        text=text.replace('–','-').replace('—','-')
        style=ParagraphStyle('p',fontName='CV',fontSize=size or self.size,leading=leading or self.leading,textColor=HexColor('#282828'))
        p=Paragraph(text,style)
        _,h=p.wrap(width or self.w-indent,800)
        p.drawOn(self.c,self.x+indent,self.y-h)
        self.y-=h+after
        return h
    def section(self,title):
        self.y-=5
        self.para('<b>'+escape(title)+'</b>',10,11)
        self.y-=2
        self.c.setStrokeColor(HexColor('#929292')); self.c.setLineWidth(.45)
        self.c.line(self.x,self.y,self.x+self.w,self.y)
        self.y-=3
    def row(self,left,right='',bold=True):
        y=self.y
        rw=pdfmetrics.stringWidth(right,'CV',8.5)+10 if right else 0
        h=self.para(('<b>'+left+'</b>') if bold else left,width=self.w-rw)
        if right:
            self.c.setFont('CV',8.5); self.c.setFillColor(HexColor('#555555'))
            self.c.drawRightString(self.x+self.w,y-8.5,right)
        return h
    def bullet(self,t):
        y=self.y
        self.para(t,indent=10)
        self.c.setFillColor(HexColor('#282828')); self.c.circle(self.x+4,y-5,1.25,fill=1,stroke=0)
    def build(self):
        d=DATA[self.lang]
        self.para('<b>Poyraz Avsever</b>',17,20,after=3)
        contacts=[('poyrazavsever@gmail.com','mailto:poyrazavsever@gmail.com'),('poyrazavsever.com','https://www.poyrazavsever.com'),('github.com/poyrazavsever','https://github.com/poyrazavsever'),('linkedin.com/in/poyrazavsever','https://www.linkedin.com/in/poyrazavsever'),('poyrazavsever.com/links','https://www.poyrazavsever.com/links')]
        self.para(' | '.join(link(*v) for v in contacts),8.25,10,after=5)
        self.para(escape(d['about']))
        self.section(d['sections'][0]); self.row(escape(d['education'][0]),d['education'][1]); self.bullet(escape(d['edu_extra']))
        self.section(d['sections'][1])
        for label,values in d['skills']: self.para('<b>'+escape(label)+':</b> '+escape(values))
        self.section(d['sections'][2])
        for role, desc, date in d['community']: self.row('<b>'+escape(role)+'</b> '+escape(desc),date,bold=False)
        self.section(d['sections'][3])
        for i,(title,date,bullets) in enumerate(d['jobs']):
            if i: self.y-=2
            self.row(escape(title),date)
            for b in bullets: self.bullet(b)
        self.section(d['sections'][4])
        for i,(title,date,bullets) in enumerate(d['projects']):
            if i: self.y-=2
            self.row(title,date)  # title may contain a link
            for b in bullets: self.bullet(escape(b))
        self.para('<i>'+d['all_projects']+'</i> '+link(d['projects_label'],d['projects_url']))
        self.section(d['sections'][5])
        for head, body in d['achievements']:
            self.para('<b>'+escape(head)+'</b> '+escape(body))
        self.section(d['sections'][6])
        for head, body, date in d['certificates']:
            h=self.row('<b>'+escape(head)+'</b> '+escape(body),date,bold=False)
            assert h < self.leading*1.5, f'{self.lang}: certificate wraps: {head}'
        self.para('<i>'+escape(d['all_certs'])+'</i> '+link(d['certs_label'],d['certs_url']))
        assert self.y>=20, f'{self.lang}: bottom overflow {self.y}'
        self.c.showPage(); self.c.save()
        print(self.lang,'bottom',round(self.y,2),'file',self.path)

if __name__=='__main__':
    for lang in ['tr','en']: Resume(lang).build()
