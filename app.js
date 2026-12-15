(() => {
  "use strict";

  const STORAGE_KEY = "za_lang";

  const I18N = {
    en: {
      meta_title: "Zafer Avcı — Programmatic 3D Video Engineer & Full-Stack AI Developer",
      meta_desc:
        "Programmatic 3D video pipelines (Remotion 4, React Three Fiber, Three.js, whisper.cpp, FFmpeg) and production full-stack / AI automation systems (Next.js, TypeScript, Python, FastAPI, LangGraph, SwiftUI).",
      skip_link: "Skip to content",

      nav_kit: "Starter Kit",
      nav_bench: "Benchmarks",
      nav_work: "Work",
      nav_services: "Services",
      nav_contact: "Contact",
      nav_cta: "Starter Kit · $49",

      hero_eyebrow: "Programmatic 3D Video · Full-Stack & AI Systems",
      hero_h1: "Deterministic 3D video pipelines & production AI workflows.",
      hero_lead:
        "I build code-driven 3D video engines with <strong>Remotion 4, React Three Fiber, Three.js, whisper.cpp &amp; FFmpeg</strong> — alongside human-in-the-loop AI agents and full-stack platforms in <strong>Next.js, TypeScript, Python, FastAPI, LangGraph &amp; SwiftUI</strong>.",
      hero_cta_kit: "Explore Starter Kit — $49",
      hero_cta_contra: "Hire on Contra (0% Fee)",
      hero_loc: "Turkey · Remote Worldwide",

      reel_topbar_badge: "100% CODE-RENDERED",
      reel_topbar_file: "remotion-showreel.mp4 · 22s · 1280×720",
      reel_click_hint: "Click for cinema view",
      reel_btn_pause: "Pause",
      reel_btn_play: "Play",
      reel_btn_expand: "Expand",
      reel_metric_1_val: "67 ms/frame",
      reel_metric_1_lbl: "Ubuntu Linux Vulkan/EGL (2GB GPU)",
      reel_metric_2_val: "11.2× faster",
      reel_metric_2_lbl: "vs Swangle CPU software WebGL",
      reel_metric_3_val: "JSON → MP4",
      reel_metric_3_lbl: "Deterministic 3D + .SRT + cover PNG",

      kit_eyebrow: "Flagship Digital Product",
      kit_section_h2: "Remotion 4 + Three.js + whisper.cpp Linux Reels Starter Kit",
      kit_section_lead:
        "A deterministic React + TypeScript + Remotion 4 + Three.js + whisper.cpp developer boilerplate (.zip) built for headless Linux (Vulkan/EGL or Swangle) and macOS.",
      kit_chip_type: "Developer Boilerplate (.zip)",
      kit_h3: "Compile structured JSON scripts into frame-accurate 1080×1920 Reels & 16:9 videos.",
      kit_desc:
        "Zero manual timeline editing and zero fragile browser hacks. Drop in a typed JSON script, run one CLI command, and output deterministic 3D scenes, loudness-normalized narration, word-synced captions, .srt files, and cover thumbnails.",
      kit_f1: "React Three Fiber scenes with automatic camera framing & frame-locked useCurrentFrame() animation",
      kit_f2: "Two-pass FFmpeg -16 LUFS broadcast loudness normalization & audio ducking",
      kit_f3: "Local whisper.cpp + Needleman-Wunsch alignment for word-level caption timing & .srt export",
      kit_f4: "Verified headless Linux (Vulkan/EGL + Swangle fallback) & macOS CLI scripts + 1:1 / 9:16 cover export",
      kit_price_note: "One-time purchase · Full TypeScript source (.zip)",
      kit_buy_cta: "Buy Starter Kit — $49",
      kit_bench_link: "Read Linux vs M3 Benchmark →",
      kit_zoom_hint: "Click to inspect",

      reels_title: "Live 9:16 Programmatic 3D Outputs",
      reels_hint: "Hover to preview · Click to watch full-size",
      clip_1_title: "Chess Engine Search Tree",
      clip_1_desc: "Procedural 3D tree expansion & kinetic typography driven by JSON.",
      clip_2_title: "Offside Multi-Camera 3D",
      clip_2_desc: "12-camera orbital tracking ring & 29-point pose model in React Three Fiber.",
      clip_3_title: "Vector Search Space (HNSW)",
      clip_3_desc: "3D geometric highway & neighborhood traversal explainer.",
      clip_4_title: "Automated Brand Reel",
      clip_4_desc: "Hybrid footage, syntax-highlighted code cards & timed captions.",
      clip_pill_hover: "9:16 · Preview",
      clip_pill_playing: "Playing · Click to expand",

      bench_eyebrow: "Verified Engineering Benchmark",
      bench_h2: "Real headless Three.js rendering numbers on Linux vs Apple M3.",
      bench_p:
        "Before shipping the Linux Reels Starter Kit, I benchmarked the exact same Remotion 4 + Three.js 3D composition across headless Ubuntu Linux (entry-level 2GB NVIDIA MX130 via Vulkan/EGL vs CPU Swangle) and Apple M3 Silicon. Proper GPU/EGL setup turns a 23-minute Linux render into 1m 46s.",
      bench_cta: "Read full benchmark on Dev.to",
      bench_r1_name: "Apple M3 (macOS · Metal)",
      bench_r1_stat: "37s total",
      bench_r1_sub: "Reference Apple Silicon workstation baseline",
      bench_r2_name: "Ubuntu Linux · MX130 2GB (Vulkan/EGL)",
      bench_r2_stat: "67 ms/frame · 1m 46s",
      bench_r2_sub: "11.2× faster than Swangle on an entry-level 2GB laptop GPU",
      bench_r3_name: "Ubuntu Linux · Swangle (CPU WebGL)",
      bench_r3_stat: "750 ms/frame · 22m 50s",
      bench_r3_sub: "Software rasterizer fallback without GPU acceleration",

      work_eyebrow: "Selected Systems & Architecture",
      work_h2: "Shipped engineering work — real screens, real architecture.",
      work_lead:
        "From human-in-the-loop ERP automation and B2B platforms to native SwiftUI apps and open-source ML tools. Client names omitted for confidentiality.",

      ai_chip_1: "Production Architecture",
      ai_h3: "Human-in-the-Loop AI Workflow Agents & B2B Web Platforms",
      ai_desc:
        "Reliable business automation where LLMs parse unstructured emails and PDFs, deterministic Python/SQL verification guards the database, and operators approve flagged rows in one click inside Next.js.",
      ai_b1: "<strong>Email-to-ERP Order Agent:</strong> LangGraph + Pydantic extraction validated against live SQL Server tables with human review queue.",
      ai_b2: "<strong>7-Language B2B Catalog &amp; RTL:</strong> Legacy PHP rebuilt into Next.js + TypeScript with cross-reference search &amp; Arabic RTL.",
      ai_b3: "<strong>European Quoting &amp; Swiss QR-Bill App:</strong> Next.js + Prisma + PostgreSQL with automated German PDF &amp; QR-bill generation.",
      ai_b4: "<strong>Edge AI Proxy &amp; Admin Dashboards:</strong> Cloudflare Workers + Durable Objects atomic quotas &amp; HMAC-SHA256 signing.",

      ios_chip_1: "Native iOS · v3.0",
      ios_h3: "Cat Name Studio (iOS)",
      ios_desc:
        "Native SwiftUI + SwiftData iOS app in 8 languages featuring photo-based cat name discovery, local-first cat profiles, weekly community contests, vaccination/health tracking, and reminders.",
      ios_b1: "<strong>On-Device Validation:</strong> Apple Vision framework verifies cat photos locally before hitting the API.",
      ios_b2: "<strong>Monetization &amp; Storage:</strong> Native StoreKit 2 in-app purchases paired with local-first SwiftData persistence.",
      ios_b3: "<strong>Edge Security:</strong> HMAC-SHA256 signed Cloudflare Worker gateway with atomic per-device rate limits.",

      repo_private: "Private repo",
      repo_public: "Public repo",
      r1_title: "Education Management Platform (Monorepo)",
      r1_desc:
        "Full-stack monorepo for exam-prep institutions featuring student analytics, question bank, tutoring scheduling, notifications, and gamification modules.",
      r1_detail: "Express API, Prisma, PostgreSQL, Next.js 15 admin panel, and Expo mobile app unified in one product architecture.",
      r1_link: "Open live demo →",

      r2_title: "TurkishPetitionInsights",
      r2_desc:
        "NLP document analysis app extracting structured entities—names, dates, addresses, institutions, requests, topics, and tone—from Turkish petition PDFs.",
      r2_detail: "Modular extractor pipeline combining RegEx, dateparser, Hugging Face Transformers, PyTorch, and a Streamlit UI.",
      r2_link: "View on GitHub →",

      r3_title: "ChessAgent",
      r3_desc:
        "Reinforcement learning chess agent encoding board states as 16-plane bitboards and training via DQN and Q-learning.",
      r3_detail: "Combines Stockfish-guided reward shaping, experience replay buffers, and tactical mate evaluation in C++ and Python.",
      r3_link: "View on GitHub →",

      r4_title: "Spotify Taşıyıcı (iOS)",
      r4_desc:
        "SwiftUI iOS utility that reads liked Spotify tracks, matches them against the Apple Music catalog, and builds synced playlists automatically.",
      r4_detail: "Dedicated TransferManager, Spotify & Apple Music API clients, and persistent local transfer state.",
      r4_link: "View on GitHub →",

      srv_eyebrow: "Available for Contract & Product Builds",
      srv_h2: "Work with me directly — 0% platform commission on Contra.",
      srv_lead:
        "Need a custom programmatic video pipeline or a production AI/Next.js system shipped cleanly in TypeScript and Python? Hire directly with zero freelancer marketplace markups.",
      srv1_num: "01 / VIDEO ENGINEERING",
      srv1_h3: "Custom Programmatic 3D Video Pipelines",
      srv1_p:
        "Turn your product data, scripts, or articles into automated 1080p Reels, Shorts, and 16:9 explainers built 100% in code.",
      srv1_l1: "Custom Remotion 4 + React Three Fiber scene templates matched to your brand system",
      srv1_l2: "Automated whisper.cpp word-level captions, TTS audio leveling (-16 LUFS), and .SRT export",
      srv1_l3: "Headless Linux / Docker rendering setup tuned for fast GPU/Vulkan or cloud batch runs",
      srv1_cta: "Book on Contra (0% Fee)",

      srv2_num: "02 / AI AGENTS & FULL-STACK",
      srv2_h3: "Human-in-the-Loop AI Workflows & Web Apps",
      srv2_p:
        "Replace manual email, PDF, and spreadsheet bottlenecks with typed AI pipelines backed by SQL validation and clean operator dashboards.",
      srv2_l1: "Python + FastAPI + LangGraph workflows with strict Pydantic schemas and live DB cross-checks",
      srv2_l2: "Next.js + TypeScript + Prisma / PostgreSQL portals, review queues, and automated PDF exports",
      srv2_l3: "Native SwiftUI iOS apps & Cloudflare Workers edge APIs with full source ownership",
      srv2_cta: "Discuss a project",

      contact_eyebrow: "Direct Channels",
      contact_h2: "Have a pipeline, product, or AI workflow to build?",
      contact_p:
        "Reach out via email or book directly through Contra (0% commission). I respond with concrete architecture options and clear timelines.",
      contact_email_btn: "Send Email",
      contact_copy_btn: "Copy Email",
      contact_copied: "Copied!",
      contact_lbl_email: "Email",
      contact_lbl_contra: "Contra · 0% Commission",
      contact_lbl_github: "GitHub",
      contact_lbl_devto: "Dev.to · Technical Articles",
      contact_lbl_linkedin: "LinkedIn",

      footer_copy: "© 2026 Zafer Avcı · Programmatic 3D Video & Full-Stack AI Engineering.",
      footer_top: "Back to top ↑",

      lb_close: "Close",
      lb_prev: "Prev",
      lb_next: "Next",
      cap_kit_cover: "Remotion 4 + Three.js Linux Reels Starter Kit — Overview",
      cap_kit_arch: "End-to-End JSON-to-MP4 Automated Pipeline Architecture",
      cap_kit_outputs: "4 Programmatic Video Styles Rendered via CLI",
      cap_kit_demo: "Starter Kit 3D Launch Cover (Rendered via Remotion + Three.js)",
      cap_ai_cover: "AI Workflow Agents & Business Web Apps — Operator Review Queue",
      cap_ai_arch: "5-Stage Human-in-the-Loop Automation Architecture (LangGraph + SQL)",
      cap_ai_cases: "Shipped Production Systems Overview (Client Names Omitted)",
      cap_ios_1: "Cat Name Studio v3 — Photo-Based Name Discovery (SwiftUI + Vision)",
      cap_ios_2: "Cat Name Studio v3 — Saved Favorites & Meanings",
      cap_ios_3: "Cat Name Studio v3 — Weekly Community Cat Contest",
      cap_ios_4: "Cat Name Studio v3 — Local-First Cat Profiles & Care (SwiftData)",
      cap_showreel: "22s Programmatic 3D Remotion Showreel — 100% Code-Rendered",

      aria_nav: "Primary navigation",
      aria_home: "Zafer Avcı home",
      aria_lang: "Language switcher",
      aria_showreel_expand: "Expand 3D Remotion showreel in cinema view",
      aria_showreel_seek: "Seek showreel playback",
      aria_metrics: "Verified engineering highlights",
      aria_clip_1: "Play Chess Engine Search Tree 9:16 clip",
      aria_clip_2: "Play Offside Multi-Camera 3D 9:16 clip",
      aria_clip_3: "Play Vector Search Space 9:16 clip",
      aria_clip_4: "Play Automated Brand Reel 9:16 clip",
      aria_bench: "Headless render time comparison",
      aria_ios_gallery: "Cat Name Studio iOS screenshots",
      aria_contact_links: "Contact and profile links"
    },
    tr: {
      meta_title: "Zafer Avcı — Programatik 3D Video Mühendisi & Full-Stack AI Geliştiricisi",
      meta_desc:
        "Remotion 4, React Three Fiber, Three.js, whisper.cpp ve FFmpeg ile deterministik 3D video motorları; Next.js, TypeScript, Python, FastAPI, LangGraph ve SwiftUI ile full-stack / AI otomasyon sistemleri.",
      skip_link: "İçeriğe geç",

      nav_kit: "Starter Kit",
      nav_bench: "Benchmark",
      nav_work: "Projeler",
      nav_services: "Hizmetler",
      nav_contact: "İletişim",
      nav_cta: "Starter Kit · $49",

      hero_eyebrow: "Programatik 3D Video · Full-Stack & AI Sistemleri",
      hero_h1: "Deterministik 3D video motorları ve üretim seviyesi AI iş akışları.",
      hero_lead:
        "<strong>Remotion 4, React Three Fiber, Three.js, whisper.cpp ve FFmpeg</strong> ile kod tabanlı 3D video üretim hatları; <strong>Next.js, TypeScript, Python, FastAPI, LangGraph ve SwiftUI</strong> ile insan onaylı AI ajanları ve full-stack ürünler geliştiriyorum.",
      hero_cta_kit: "Starter Kit'i İncele — $49",
      hero_cta_contra: "Contra'da Çalışalım (%0 Komisyon)",
      hero_loc: "Türkiye · Global Remote",

      reel_topbar_badge: "%100 KODLA RENDER",
      reel_topbar_file: "remotion-showreel.mp4 · 22 sn · 1280×720",
      reel_click_hint: "Tam ekran için tıkla",
      reel_btn_pause: "Duraklat",
      reel_btn_play: "Oynat",
      reel_btn_expand: "Büyüt",
      reel_metric_1_val: "67 ms/kare",
      reel_metric_1_lbl: "Ubuntu Linux Vulkan/EGL (2GB GPU)",
      reel_metric_2_val: "11.2× daha hızlı",
      reel_metric_2_lbl: "Swangle CPU yazılım WebGL'e göre",
      reel_metric_3_val: "JSON → MP4",
      reel_metric_3_lbl: "Deterministik 3D + .SRT + kapak PNG",

      kit_eyebrow: "Öne Çıkan Dijital Ürün",
      kit_section_h2: "Remotion 4 + Three.js + whisper.cpp Linux Reels Starter Kit",
      kit_section_lead:
        "Headless Linux (Vulkan/EGL veya Swangle) ve macOS üzerinde çalışan deterministik React + TypeScript + Remotion 4 + Three.js + whisper.cpp geliştirici boilerplate paketi (.zip).",
      kit_chip_type: "Geliştirici Boilerplate (.zip)",
      kit_h3: "JSON senaryolarını tek CLI komutuyla kare hassasiyetinde 1080×1920 Reels ve 16:9 videolara derleyin.",
      kit_desc:
        "Manuel timeline kurgusu ve kırılgan tarayıcı yamaları olmadan; tipli JSON senaryosunu verin, deterministik 3D sahneler, ses seviyesi dengelenmiş anlatım, kelime bazlı altyazılar, .srt dosyası ve kapak görseli otomatik üretilsin.",
      kit_f1: "Otomatik kamera çerçevelemeli React Three Fiber sahneleri ve kare kilitli useCurrentFrame() animasyonları",
      kit_f2: "İki geçişli FFmpeg -16 LUFS yayın standardı ses normalizasyonu ve audio ducking",
      kit_f3: "Yerel whisper.cpp + Needleman-Wunsch hizalama ile kelime bazlı altyazı zamanlaması ve .srt dışa aktarımı",
      kit_f4: "Doğrulanmış headless Linux (Vulkan/EGL + Swangle yedeği) ve macOS CLI betikleri + 1:1 / 9:16 kapak üretimi",
      kit_price_note: "Tek seferlik ödeme · Tam TypeScript kaynak kodu (.zip)",
      kit_buy_cta: "Starter Kit Satın Al — $49",
      kit_bench_link: "Linux vs M3 Benchmark'ı Oku →",
      kit_zoom_hint: "Büyütmek için tıkla",

      reels_title: "Canlı 9:16 Programatik 3D Çıktılar",
      reels_hint: "Önizleme için üzerine gel · Tam ekran için tıkla",
      clip_1_title: "Satranç Motoru Arama Ağacı",
      clip_1_desc: "JSON verisiyle sürülen prosedürel 3D ağaç yapısı ve kinetik tipografi.",
      clip_2_title: "Ofsayt Çoklu Kamera 3D",
      clip_2_desc: "React Three Fiber ile 12 kameralı yörünge takibi ve 29 noktalı poz modeli.",
      clip_3_title: "Vektör Arama Uzayı (HNSW)",
      clip_3_desc: "3D geometrik otoyol ve komşuluk geçişi anlatımı.",
      clip_4_title: "Otomatik Marka Reels'i",
      clip_4_desc: "Hibrit görseller, kod kartları ve senkronize altyazı katmanı.",
      clip_pill_hover: "9:16 · Önizle",
      clip_pill_playing: "Oynuyor · Büyütmek için tıkla",

      bench_eyebrow: "Doğrulanmış Teknik Kanıt",
      bench_h2: "Linux Vulkan/EGL vs Apple M3 gerçek headless Three.js benchmark verileri.",
      bench_p:
        "Linux Reels Starter Kit'i yayınlamadan önce birebir aynı Remotion 4 + Three.js 3D kompozisyonunu headless Ubuntu Linux (giriş seviyesi 2GB NVIDIA MX130 Vulkan/EGL vs CPU Swangle) ve Apple M3 üzerinde ölçtüm. Doğru GPU/EGL yapılandırmasıyla 23 dakikalık Linux render süresi 1 dk 46 sn'ye iniyor.",
      bench_cta: "Dev.to'daki tam benchmark yazısını oku",
      bench_r1_name: "Apple M3 (macOS · Metal)",
      bench_r1_stat: "37 sn toplam",
      bench_r1_sub: "Apple Silicon referans iş istasyonu ölçümü",
      bench_r2_name: "Ubuntu Linux · MX130 2GB (Vulkan/EGL)",
      bench_r2_stat: "67 ms/kare · 1 dk 46 sn",
      bench_r2_sub: "Giriş seviyesi 2GB laptop GPU ile Swangle'dan 11.2× daha hızlı",
      bench_r3_name: "Ubuntu Linux · Swangle (CPU WebGL)",
      bench_r3_stat: "750 ms/kare · 22 dk 50 sn",
      bench_r3_sub: "GPU hızlandırması olmadan yazılım rasterizer darboğazı",

      work_eyebrow: "Seçili Sistemler & Mimari",
      work_h2: "Üretime çıkmış işler — gerçek ekranlar, gerçek mimari.",
      work_lead:
        "İnsan onaylı ERP otomasyonları ve B2B platformlarından native SwiftUI iOS uygulamalarına ve açık kaynak ML araçlarına uzanan seçki. Müşteri isimleri gizlilik gereği yer almaz.",

      ai_chip_1: "Üretim Mimarisi",
      ai_h3: "Human-in-the-Loop AI İş Akışı Ajanları & B2B Web Platformları",
      ai_desc:
        "LLM'lerin yapılandırılmamış e-posta ve PDF'leri ayrıştırdığı, deterministik Python/SQL doğrulamasının veritabanını koruduğu ve operatörlerin işaretlenen satırları Next.js arayüzünde tek tıkla onayladığı güvenilir iş otomasyonları.",
      ai_b1: "<strong>E-postadan ERP'ye Sipariş Ajanı:</strong> Canlı SQL Server tablolarıyla doğrulanan LangGraph + Pydantic çıkarımı ve operatör onay kuyruğu.",
      ai_b2: "<strong>7 Dilli B2B Katalog &amp; RTL:</strong> Eski PHP altyapısının çapraz parça aramalı, Arapça RTL destekli Next.js + TypeScript platformuna dönüşümü.",
      ai_b3: "<strong>Avrupa Teklif, Fatura &amp; İsviçre QR-Bill:</strong> Next.js + Prisma + PostgreSQL ile otomatik Almanca PDF ve uyumlu QR-bill üretimi.",
      ai_b4: "<strong>Edge AI Proxy &amp; Yönetim Panelleri:</strong> Cloudflare Workers + Durable Objects ile atomik kota ve HMAC-SHA256 istek imzalama.",

      ios_chip_1: "Native iOS · v3.0",
      ios_h3: "Cat Name Studio (iOS)",
      ios_desc:
        "8 dilde kedi fotoğrafından isim keşfi, yerel öncelikli kedi profilleri, haftalık topluluk yarışması, aşı/sağlık kayıtları ve hatırlatıcılar sunan native SwiftUI + SwiftData iOS uygulaması.",
      ios_b1: "<strong>Cihaz İçi Doğrulama:</strong> Apple Vision çerçevesi API çağrısından önce kedi fotoğraflarını cihazda doğrular.",
      ios_b2: "<strong>Gelir &amp; Yerel Veri:</strong> Native StoreKit 2 uygulama içi satın almaları ve SwiftData yerel öncelikli veri katmanı.",
      ios_b3: "<strong>Edge Güvenlik:</strong> HMAC-SHA256 imzalı Cloudflare Worker geçidi ve atomik cihaz bazlı hız sınırlandırma.",

      repo_private: "Özel repo",
      repo_public: "Açık repo",
      r1_title: "Dershane Takip Platformu (Monorepo)",
      r1_desc:
        "LGS/YKS odaklı eğitim kurumları için öğrenci analitiği, soru havuzu, etüt randevuları, bildirimler ve oyunlaştırma modülleri içeren full-stack monorepo platform.",
      r1_detail: "Express API, Prisma, PostgreSQL, Next.js 15 yönetim paneli ve Expo mobil uygulama tek ürün mimarisinde birleşiyor.",
      r1_link: "Canlı demoyu aç →",

      r2_title: "TurkishPetitionInsights",
      r2_desc:
        "Türkçe dilekçe PDF'lerinden isim, tarih, adres, kurum, talep, konu ve ton gibi yapılandırılmış alanları çıkaran NLP tabanlı analiz uygulaması.",
      r2_detail: "Modüler extractor sınıfları, RegEx, dateparser, Hugging Face Transformers, PyTorch ve Streamlit arayüzü.",
      r2_link: "GitHub'da incele →",

      r3_title: "ChessAgent",
      r3_desc:
        "Satranç pozisyonlarını 16 katmanlı bitboard temsiliyle işleyen, DQN ve Q-learning yaklaşımıyla eğitilen pekiştirmeli öğrenme ajanı.",
      r3_detail: "C++ ve Python ile Stockfish rehberli ödül şekillendirme, deneyim tekrarı ve taktik mat değerlendirmesi.",
      r3_link: "GitHub'da incele →",

      r4_title: "Spotify Taşıyıcı (iOS)",
      r4_desc:
        "Spotify beğenilen şarkılarını Apple Music kataloğunda eşleştirip otomatik çalma listesi oluşturan SwiftUI iOS uygulaması.",
      r4_detail: "TransferManager, Spotify & Apple Music API yöneticileri ve yerel aktarım durumu takibi.",
      r4_link: "GitHub'da incele →",

      srv_eyebrow: "Sözleşmeli & Ürün Odaklı Geliştirme",
      srv_h2: "Doğrudan birlikte çalışalım — Contra üzerinden %0 platform komisyonu.",
      srv_lead:
        "Özel bir programatik video üretim hattına veya temiz TypeScript/Python ile üretime çıkacak bir AI/Next.js sistemine mi ihtiyacınız var? Aracı komisyonu olmadan doğrudan iletişime geçin.",
      srv1_num: "01 / VİDEO MÜHENDİSLİĞİ",
      srv1_h3: "Özel Programatik 3D Video Üretim Hatları",
      srv1_p:
        "Ürün verilerinizi, senaryolarınızı veya makalelerinizi %100 kodla üretilen 1080p Reels, Shorts ve 16:9 açıklayıcı videolara dönüştürün.",
      srv1_l1: "Marka kimliğinize uygun özel Remotion 4 + React Three Fiber 3D sahne şablonları",
      srv1_l2: "Otomatik whisper.cpp kelime bazlı altyazı, TTS ses seviyeleme (-16 LUFS) ve .SRT dışa aktarımı",
      srv1_l3: "Hızlı GPU/Vulkan veya bulut toplu render için headless Linux / Docker kurulumu",
      srv1_cta: "Contra'da Talep Aç (%0 Komisyon)",

      srv2_num: "02 / AI AJANLARI & FULL-STACK",
      srv2_h3: "Human-in-the-Loop AI İş Akışları & Web Uygulamaları",
      srv2_p:
        "Manuel e-posta, PDF ve tablo darboğazlarını SQL doğrulamalı tipli AI hatları ve temiz operatör panelleriyle değiştirin.",
      srv2_l1: "Katı Pydantic şemaları ve canlı veritabanı kontrolüyle Python + FastAPI + LangGraph akışları",
      srv2_l2: "Next.js + TypeScript + Prisma / PostgreSQL panelleri, onay kuyrukları ve otomatik PDF çıktıları",
      srv2_l3: "Tam kaynak kod sahipliğiyle native SwiftUI iOS uygulamaları ve Cloudflare Workers edge API'leri",
      srv2_cta: "Projeni konuşalım",

      contact_eyebrow: "Doğrudan İletişim",
      contact_h2: "Kurulacak bir video hattı, ürün veya AI iş akışınız mı var?",
      contact_p:
        "E-posta ile yazın ya da Contra (%0 komisyon) üzerinden doğrudan proje başlatın. Somut mimari yaklaşım ve net takvimle dönüş yaparım.",
      contact_email_btn: "E-posta Gönder",
      contact_copy_btn: "E-postayı Kopyala",
      contact_copied: "Kopyalandı!",
      contact_lbl_email: "E-posta",
      contact_lbl_contra: "Contra · %0 Komisyon",
      contact_lbl_github: "GitHub",
      contact_lbl_devto: "Dev.to · Teknik Yazılar",
      contact_lbl_linkedin: "LinkedIn",

      footer_copy: "© 2026 Zafer Avcı · Programatik 3D Video & Full-Stack AI Mühendisliği.",
      footer_top: "Başa dön ↑",

      lb_close: "Kapat",
      lb_prev: "Önceki",
      lb_next: "Sonraki",
      cap_kit_cover: "Remotion 4 + Three.js Linux Reels Starter Kit — Genel Bakış",
      cap_kit_arch: "Uçtan Uca JSON'dan MP4'e Otomatik Üretim Hattı Mimarisi",
      cap_kit_outputs: "CLI ile Render Edilen 4 Programatik Video Stili",
      cap_kit_demo: "Starter Kit 3D Lansman Kapağı (Remotion + Three.js Çıktısı)",
      cap_ai_cover: "AI İş Akışı Ajanları & İş Web Uygulamaları — Operatör Onay Kuyruğu",
      cap_ai_arch: "5 Aşamalı Human-in-the-Loop Otomasyon Mimarisi (LangGraph + SQL)",
      cap_ai_cases: "Üretime Çıkmış Sistemler Özeti (Müşteri İsimleri Gizlidir)",
      cap_ios_1: "Cat Name Studio v3 — Fotoğraftan İsim Keşfi (SwiftUI + Vision)",
      cap_ios_2: "Cat Name Studio v3 — Favori İsimler ve Anlamları",
      cap_ios_3: "Cat Name Studio v3 — Haftalık Topluluk Kedi Yarışması",
      cap_ios_4: "Cat Name Studio v3 — Yerel Öncelikli Kedi Profilleri ve Bakım (SwiftData)",
      cap_showreel: "22 sn Programatik 3D Remotion Showreel — %100 Kodla Render",

      aria_nav: "Ana gezinme menüsü",
      aria_home: "Zafer Avcı ana sayfa",
      aria_lang: "Dil seçici",
      aria_showreel_expand: "3D Remotion showreel videosunu tam ekran aç",
      aria_showreel_seek: "Showreel oynatma zaman çubuğu",
      aria_metrics: "Doğrulanmış mühendislik göstergeleri",
      aria_clip_1: "Satranç Motoru Arama Ağacı 9:16 klibini oynat",
      aria_clip_2: "Ofsayt Çoklu Kamera 3D 9:16 klibini oynat",
      aria_clip_3: "Vektör Arama Uzayı 9:16 klibini oynat",
      aria_clip_4: "Otomatik Marka Reels 9:16 klibini oynat",
      aria_bench: "Headless render süresi karşılaştırması",
      aria_ios_gallery: "Cat Name Studio iOS ekran görüntüleri",
      aria_contact_links: "İletişim ve profil bağlantıları"
    }
  };

  let currentLang = "en";

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get("lang") || "").toLowerCase();
      if (urlLang === "en" || urlLang === "tr") return urlLang;
    } catch (_) {}

    try {
      const stored = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (stored === "en" || stored === "tr") return stored;
    } catch (_) {}

    const navLang = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    return navLang.startsWith("tr") ? "tr" : "en";
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function applyLanguage(lang, persist = false) {
    currentLang = lang === "tr" ? "tr" : "en";
    document.documentElement.lang = currentLang;
    document.documentElement.dataset.lang = currentLang;

    document.title = t("meta_title");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta_desc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang-target") === currentLang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Update dynamic showreel play/pause label
    syncShowreelPlayLabel();

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, currentLang);
      } catch (_) {}
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", currentLang);
        window.history.replaceState({}, "", url.toString());
      } catch (_) {}
    }
  }

  // =========================================
  // HERO SHOWREEL PLAYER
  // =========================================
  const showreelVideo = document.getElementById("showreel-video");
  const showreelToggle = document.getElementById("showreel-toggle");
  const showreelExpand = document.getElementById("showreel-expand");
  const showreelViewport = document.getElementById("showreel-viewport");
  const showreelProgress = document.getElementById("showreel-progress");
  const showreelProgressBar = document.getElementById("showreel-progress-bar");
  const showreelTime = document.getElementById("showreel-time");

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function syncShowreelPlayLabel() {
    if (!showreelVideo || !showreelToggle) return;
    showreelToggle.textContent = showreelVideo.paused ? t("reel_btn_play") : t("reel_btn_pause");
  }

  function initShowreel() {
    if (!showreelVideo) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      showreelVideo.removeAttribute("autoplay");
      showreelVideo.pause();
    } else {
      const playPromise = showreelVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }

    showreelVideo.addEventListener("play", syncShowreelPlayLabel);
    showreelVideo.addEventListener("pause", syncShowreelPlayLabel);

    showreelVideo.addEventListener("timeupdate", () => {
      const dur = Number.isFinite(showreelVideo.duration) && showreelVideo.duration > 0 ? showreelVideo.duration : 22;
      const cur = showreelVideo.currentTime || 0;
      const pct = Math.min(100, Math.max(0, (cur / dur) * 100));
      if (showreelProgressBar) showreelProgressBar.style.width = `${pct}%`;
      if (showreelTime) showreelTime.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
      if (showreelProgress) {
        showreelProgress.setAttribute("aria-valuemax", String(Math.round(dur)));
        showreelProgress.setAttribute("aria-valuenow", String(Math.round(cur)));
      }
    });

    if (showreelToggle) {
      showreelToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        if (showreelVideo.paused) {
          showreelVideo.play().catch(() => {});
        } else {
          showreelVideo.pause();
        }
      });
    }

    if (showreelProgress) {
      showreelProgress.addEventListener("click", (e) => {
        const rect = showreelProgress.getBoundingClientRect();
        if (rect.width <= 0) return;
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        if (Number.isFinite(showreelVideo.duration) && showreelVideo.duration > 0) {
          showreelVideo.currentTime = ratio * showreelVideo.duration;
        }
      });

      showreelProgress.addEventListener("keydown", (e) => {
        const dur = Number.isFinite(showreelVideo.duration) && showreelVideo.duration > 0 ? showreelVideo.duration : 0;
        if (!dur) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          showreelVideo.currentTime = Math.min(dur, showreelVideo.currentTime + 2);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          showreelVideo.currentTime = Math.max(0, showreelVideo.currentTime - 2);
        } else if (e.key === "Home") {
          e.preventDefault();
          showreelVideo.currentTime = 0;
        } else if (e.key === "End") {
          e.preventDefault();
          showreelVideo.currentTime = dur;
        }
      });
    }

    const openShowreelModal = () => {
      openLightbox(
        [
          {
            type: "video",
            src: "assets/remotion-showreel.mp4",
            poster: "assets/remotion-showreel-poster.webp",
            captionKey: "cap_showreel"
          }
        ],
        0
      );
    };

    if (showreelViewport) {
      showreelViewport.addEventListener("click", openShowreelModal);
      showreelViewport.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openShowreelModal();
        }
      });
    }
    if (showreelExpand) {
      showreelExpand.addEventListener("click", openShowreelModal);
    }
  }

  // =========================================
  // 9:16 REELS HOVER PREVIEW + CLICK MODAL
  // =========================================
  function initReelsPreview() {
    const cards = Array.from(document.querySelectorAll(".reel-card"));
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const clipItems = cards.map((card) => ({
      type: "video",
      src: card.getAttribute("data-video-src"),
      poster: card.getAttribute("data-video-poster"),
      captionKey: card.getAttribute("data-caption-key")
    }));

    cards.forEach((card, idx) => {
      const video = card.querySelector("video");
      const trigger = card.querySelector(".reel-preview");
      const pill = card.querySelector(".reel-play-pill");

      if (video && !prefersReduced) {
        card.addEventListener("mouseenter", () => {
          if (video.getAttribute("preload") === "none") {
            video.setAttribute("preload", "metadata");
          }
          const p = video.play();
          if (p && typeof p.then === "function") {
            p.then(() => {
              card.classList.add("is-playing");
              if (pill) pill.textContent = t("clip_pill_playing");
            }).catch(() => {});
          }
        });

        card.addEventListener("mouseleave", () => {
          video.pause();
          video.currentTime = 0;
          card.classList.remove("is-playing");
          if (pill) pill.textContent = t("clip_pill_hover");
        });
      }

      if (trigger) {
        trigger.addEventListener("click", () => {
          openLightbox(clipItems, idx);
        });
      }
    });
  }

  // =========================================
  // UNIFIED LIGHTBOX (IMAGES + VIDEOS)
  // =========================================
  const lightbox = document.getElementById("lightbox");
  const lbStage = document.getElementById("lightbox-stage");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  const lbClose = document.getElementById("lightbox-close");

  let lbItems = [];
  let lbIndex = 0;
  let lastFocused = null;
  let resumeShowreelAfterClose = false;

  function clearLightboxStage() {
    if (!lbStage) return;
    const activeVid = lbStage.querySelector("video");
    if (activeVid) {
      activeVid.pause();
      activeVid.removeAttribute("src");
      activeVid.load();
    }
    lbStage.innerHTML = "";
  }

  function renderLightboxItem() {
    if (!lbStage || !lbItems.length) return;
    const item = lbItems[lbIndex];
    clearLightboxStage();

    if (item.type === "video") {
      const vid = document.createElement("video");
      vid.src = item.src;
      if (item.poster) vid.poster = item.poster;
      vid.controls = true;
      vid.autoplay = true;
      vid.loop = true;
      vid.playsInline = true;
      // Unmuted by default when opened explicitly by user click (plays sound if track exists)
      vid.muted = false;
      lbStage.appendChild(vid);
      vid.play().catch(() => {
        vid.muted = true;
        vid.play().catch(() => {});
      });
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.captionKey ? t(item.captionKey) : item.alt || "";
      lbStage.appendChild(img);
    }

    if (lbCaption) {
      lbCaption.textContent = item.captionKey ? t(item.captionKey) : item.alt || "";
    }

    const multi = lbItems.length > 1;
    if (lbCounter) {
      lbCounter.textContent = multi ? `${lbIndex + 1} / ${lbItems.length}` : "";
    }
    if (lbPrev) {
      lbPrev.hidden = !multi;
      lbPrev.disabled = lbIndex === 0;
    }
    if (lbNext) {
      lbNext.hidden = !multi;
      lbNext.disabled = lbIndex === lbItems.length - 1;
    }
  }

  function openLightbox(items, index = 0) {
    if (!lightbox || !items.length) return;
    lastFocused = document.activeElement;
    if (showreelVideo && !showreelVideo.paused) {
      resumeShowreelAfterClose = true;
      showreelVideo.pause();
    } else {
      resumeShowreelAfterClose = false;
    }
    lbItems = items;
    lbIndex = Math.max(0, Math.min(index, items.length - 1));
    renderLightboxItem();
    lightbox.inert = false;
    lightbox.removeAttribute("inert");
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    void lightbox.offsetWidth;
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.inert = true;
    document.body.style.overflow = "";
    clearLightboxStage();
    if (resumeShowreelAfterClose && showreelVideo) {
      showreelVideo.play().catch(() => {});
    }
    resumeShowreelAfterClose = false;
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function initLightbox() {
    if (!lightbox) return;

    // Group image triggers by data-gallery
    const groups = new Map();
    document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
      const group = el.getAttribute("data-gallery") || "default";
      if (!groups.has(group)) groups.set(group, []);
      const list = groups.get(group);
      const idx = list.length;
      list.push({
        type: "image",
        src: el.getAttribute("data-lightbox-src"),
        captionKey: el.getAttribute("data-caption-key"),
        alt: el.querySelector("img") ? el.querySelector("img").alt : ""
      });

      el.addEventListener("click", () => {
        openLightbox(list, idx);
      });
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener("click", () => {
        if (lbIndex > 0) {
          lbIndex -= 1;
          renderLightboxItem();
        }
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", () => {
        if (lbIndex < lbItems.length - 1) {
          lbIndex += 1;
          renderLightboxItem();
        }
      });
    }

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft" && lbIndex > 0) {
        lbIndex -= 1;
        renderLightboxItem();
      } else if (e.key === "ArrowRight" && lbIndex < lbItems.length - 1) {
        lbIndex += 1;
        renderLightboxItem();
      } else if (e.key === "Tab") {
        const focusables = Array.from(
          lightbox.querySelectorAll('button:not([disabled]):not([hidden]), [href], video[controls], [tabindex]:not([tabindex="-1"])')
        ).filter((el) => getComputedStyle(el).display !== "none" && getComputedStyle(el).visibility !== "hidden");
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  // =========================================
  // COPY EMAIL UTILITY
  // =========================================
  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;
    let timer = null;

    btn.addEventListener("click", async () => {
      const email = "zaferavci89@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const ta = document.createElement("textarea");
          ta.value = email;
          ta.setAttribute("readonly", "");
          ta.style.position = "absolute";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        btn.textContent = t("contact_copied");
        clearTimeout(timer);
        timer = setTimeout(() => {
          btn.textContent = t("contact_copy_btn");
        }, 2000);
      } catch (_) {}
    });
  }

  // =========================================
  // BOOTSTRAP
  // =========================================
  function init() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-lang-target");
        if (target && target !== currentLang) {
          applyLanguage(target, true);
        }
      });
    });

    applyLanguage(detectInitialLang(), false);
    initShowreel();
    initReelsPreview();
    initLightbox();
    initCopyEmail();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
