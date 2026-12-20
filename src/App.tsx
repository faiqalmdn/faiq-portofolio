import { useCallback, useEffect, useState, useRef } from 'react'
import './App.css'
import profileImg from './assets/profile.jpg'
import graduationImg from './assets/graduation.jpg'
import skilvulLogo from './assets/skilvul-logo.jpg'
import ulmLogo from './assets/ulm-logo.png'
import lspMiLogo from './assets/lsp-mi-logo.jpg'
import dprdLogo from './assets/dprd-logo.png'
import smaLogo from './assets/sma-logo.png'
import dicodingLogo from './assets/dicoding-logo.png'

// Web Project 1 - JDIH DPRD
import web1_1 from './assets/projects/jdih/p1.png'
import web1_2 from './assets/projects/jdih/p2.png'
import web1_3 from './assets/projects/jdih/p3.png'
import web1_4 from './assets/projects/jdih/p4.png'
import web1_5 from './assets/projects/jdih/p5.png'
import web1_6 from './assets/projects/jdih/p6.png'
import web1_7 from './assets/projects/jdih/p7.png'
// Web Project 2 - Kitabisa Redesign
import web2_1 from './assets/projects/kitabisa/kb1.png'
import web2_2 from './assets/projects/kitabisa/kb2.jpg'
import web2_3 from './assets/projects/kitabisa/kb3.jpg'
import web2_4 from './assets/projects/kitabisa/kb4.png'
import web2_5 from './assets/projects/kitabisa/kb5.png'
import web2_6 from './assets/projects/kitabisa/kb6.png'

// Web Project 3 - SakinahInvite
import si1 from './assets/projects/sakinah/si1.png'
import si2 from './assets/projects/sakinah/si2.png'
import si3 from './assets/projects/sakinah/si3.png'
import si4 from './assets/projects/sakinah/si4.png'
import si5 from './assets/projects/sakinah/si5.png'
import si6 from './assets/projects/sakinah/si6.png'
import si7 from './assets/projects/sakinah/si7.png'
import si8 from './assets/projects/sakinah/si8.png'

// Web Project 4 - SkillPath LMS
import sp1 from './assets/projects/skillpath/sp1.png'
import sp2 from './assets/projects/skillpath/sp2.png'
import sp3 from './assets/projects/skillpath/sp3.png'
import sp4 from './assets/projects/skillpath/sp4.png'
import sp5 from './assets/projects/skillpath/sp5.png'
import sp6 from './assets/projects/skillpath/sp6.png'
import sp7 from './assets/projects/skillpath/sp7.png'
import sp8 from './assets/projects/skillpath/sp8.png'
import sp9 from './assets/projects/skillpath/sp9.png'
import sp10 from './assets/projects/skillpath/sp10.png'
import spMidtrans from './assets/projects/skillpath/sp_midtrans.jpg'

// Web Project 5 - Yasmine Clara Photo Studio
import yc1 from './assets/projects/yasmine-clara/yc1.png'
import yc2 from './assets/projects/yasmine-clara/yc2.png'
import yc3 from './assets/projects/yasmine-clara/yc3.png'
import yc4 from './assets/projects/yasmine-clara/yc4.png'
import yc5 from './assets/projects/yasmine-clara/yc5.png'
import yc6 from './assets/projects/yasmine-clara/yc6.png'
import yc7 from './assets/projects/yasmine-clara/yc7.png'

// Web Project 6 - E-Surat Internal
import es1 from './assets/projects/e-surat/es1.png'
import es2 from './assets/projects/e-surat/es2.png'
import es3 from './assets/projects/e-surat/es3.png'
import es4 from './assets/projects/e-surat/es4.png'
import es5 from './assets/projects/e-surat/es5.png'
import es6 from './assets/projects/e-surat/es6.png'
import es7 from './assets/projects/e-surat/es7.png'
import es8 from './assets/projects/e-surat/es8.png'

// Graphic Projects - BahanKoe
import g3 from './assets/projects/graphic/g3.png'
import g4 from './assets/projects/graphic/g4.png'
import g5 from './assets/projects/graphic/g5.jpg'
import g6 from './assets/projects/graphic/g6.png'
import g7 from './assets/projects/graphic/g7.jpg'
import g8 from './assets/projects/graphic/g8.jpg'
import g9 from './assets/projects/graphic/g9.jpg'
import g10 from './assets/projects/graphic/g10.png'
import g11 from './assets/projects/graphic/g11.jpg'
import g12 from './assets/projects/graphic/g12.png'
import g13 from './assets/projects/graphic/g13.png'
import g14 from './assets/projects/graphic/g14.jpg'
import g15 from './assets/projects/graphic/g15.jpg'
import canvaLogo from './assets/tools/canva-logo.jpg'
import photoshopIcon from './assets/photoshop.png'
import lightroomIcon from './assets/lightroom.png'
import illustratorIcon from './assets/illustrator.png'
import mysqlIcon from './assets/mysql.png'
import pythonIcon from './assets/python.png'


interface Project {
  id: number;
  category: 'web' | 'graphic';
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  tools?: ('figma' | 'canva' | 'illustrator')[];
  demoUrl?: string;
  demoVideo?: string;
}

const projectData: Project[] = [
  {
    id: 19,
    category: 'web',
    title: 'E-Surat Internal',
    subtitle: 'Web App Administrasi & Generator Surat Otomatis',
    demoVideo: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/videos/esurat-demo.mp4`,
    description: 'Pengembangan aplikasi Web App administrasi dan generator surat internal berbasis Google Apps Script (GAS), HTML5, Tailwind CSS, Google Sheets, Google Docs, dan Google Drive untuk kebutuhan operasional perusahaan. Sistem ini mendukung penomoran surat otomatis yang aman dari duplikasi menggunakan LockService dengan format dinamis serta mode reset tahunan atau bulanan (konversi bulan angka ke angka Romawi otomatis). Aplikasi menyediakan 5 template surat resmi ber-kop perusahaan lengkap dengan logo (Surat Tugas, Surat Pengantar, Surat Undangan, Surat Perjalanan Dinas, dan Surat Keterangan) yang otomatis dicetak ke Google Docs, diekspor ke PDF, dan diarsipkan terstruktur ke subfolder Google Drive per Tahun/Bulan. Fitur utama lainnya mencakup Dashboard & Buku Agenda dengan KPI harian/bulanan/tahunan, pencarian dan filter real-time, form Surat Tugas dengan pilihan pegawai dari dropdown Master Pegawai maupun mode Tulis Manual, opsi tanda tangan bertingkat (Kepala Bagian dan Direktur Utama), autentikasi peran Admin vs Staf, caching data master berbasis CacheService, serta panel Pengaturan & Master Pegawai khusus Admin.',
    images: [es1, es2, es3, es4, es5, es6, es7, es8]
  },
  {
    id: 18,
    category: 'web',
    title: 'Yasmine Clara Studio',
    subtitle: 'Company Profile — Photo Studio',
    demoUrl: 'https://yasmine-clara-studio.vercel.app/',
    description: 'Pengembangan website Company Profile responsif untuk Yasmine Clara Photo Studio (Malang) yang dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript dengan arsitektur ringan, animasi reveal yang halus, serta tampilan editorial bernuansa olive dan krem. Website ini menyajikan halaman utama dengan trust card rating klien dan marquee layanan, profil studio, katalog 9 kategori layanan fotografi (Engagement, Maternity, Portrait, Family, Graduation, Product, Wedding, Event, dan Self Photo Studio), galeri Momen Pilihan dan behind-the-scenes studio, daftar harga interaktif lengkap dengan modal rincian paket, galeri konsep, serta FAQ. Untuk reservasi, tersedia formulir booking online yang terintegrasi dengan Vercel Serverless Function, webhook Google Sheets (Apps Script) untuk pencatatan otomatis, serta tombol pemesanan langsung via WhatsApp.',
    images: [yc1, yc2, yc3, yc4, yc5, yc6, yc7]
  },
  {
    id: 17,
    category: 'web',
    title: 'SkillPath LMS',
    subtitle: 'Full-Stack Learning Management System',
    demoUrl: 'https://skillpath-lms-demo.netlify.app',
    demoVideo: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/videos/skillpath-demo.mp4`,
    description: 'Pengembangan platform Learning Management System (LMS) full-stack berbasis web bernama SkillPath LMS yang dibangun menggunakan Laravel 13, PHP 8.3, Inertia.js, React.js, Tailwind CSS, Headless UI, MySQL, dan Vite, serta DomPDF untuk penerbitan sertifikat kelulusan PDF secara otomatis. Sistem pembayaran terintegrasi dengan Midtrans (Midtrans Snap) sebagai payment gateway yang mendukung QRIS, GoPay, Virtual Account (BCA, BNI, BRI, Mandiri, Permata), Kartu Kredit, hingga gerai retail, lengkap dengan validasi kupon diskon/beasiswa dan pemantauan webhook transaksi. Untuk kemudahan akses pengguna, tersedia fitur daftar dan masuk menggunakan akun Google melalui integrasi langsung Google OAuth 2.0 API selain pendaftaran email standar. Fitur utama lainnya mencakup katalog Learning Path terstruktur, ruang belajar interaktif dengan kuis dan ujian akhir, forum diskusi, portal verifikasi sertifikat publik, dashboard progres siswa, serta panel analitik admin.',
    images: [sp1, sp2, sp3, sp4, sp5, sp6, spMidtrans, sp7, sp8, sp9, sp10]
  },
  {
    id: 16,
    category: 'web',
    title: 'SakinahInvite',
    subtitle: 'Full-Stack Digital Wedding Invitation',
    demoUrl: 'https://sakinah-invite.netlify.app',
    demoVideo: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/videos/sakinah-demo.mp4`,
    description: 'Pengembangan platform manajemen undangan pernikahan digital full-stack bernama SakinahInvite yang dibangun menggunakan Next.js 16 (App Router), React 19, TypeScript, dan Tailwind CSS 4, dengan penyimpanan data berbasis Netlify Database (PostgreSQL) serta manajemen audio unggahan menggunakan Netlify Blobs. Aplikasi ini menghadirkan katalog publik berisi 4 tema undangan mobile-first interaktif (Floral Romance, Tradisional Javanese, Modern Editorial, dan Olive Garden) lengkap dengan live preview dan tombol pemesanan langsung via WhatsApp Admin. Setiap undangan mendukung personalisasi nama tamu melalui parameter URL (?to=), pemutar musik latar otomatis (preset maupun unggahan MP3), hitung mundur acara, integrasi lokasi Google Maps, amplop digital dengan tombol salin nomor rekening/e-wallet, serta form konfirmasi kehadiran (RSVP) dan ucapan doa real-time. Dilengkapi pula autentikasi berbasis sesi untuk Dashboard Pembeli (manajemen daftar tamu, generator link personal & template pesan WhatsApp, rekap statistik RSVP, moderasi komentar) dan Dashboard Admin (pengaturan harga katalog & WhatsApp Admin, pembuatan akun pembeli, serta editor penuh konten undangan dan musik latar).',
    images: [si1, si2, si3, si4, si5, si6, si7, si8]
  },
  {
    id: 1,
    category: 'web',
    title: 'Company Profile',
    subtitle: 'CRUD Web Design with Admin Dashboard',
    description: 'Pengembangan sistem informasi Jaringan Dokumentasi dan Informasi Hukum (JDIH) untuk DPRD Kota Banjarbaru. sistem ini menggunakan laravel 11 dan react.js yang dihubungkan dengan RESTful API. Laravel berperan sebagi backend dan dashboard admin, sedangkan react.js untuk public dashboard',
    images: [web1_1, web1_3, web1_4, web1_7, web1_5, web1_2, web1_6]
  },
  {
    id: 2,
    category: 'web',
    title: 'UI/UX Study Case: Redesign',
    subtitle: 'Kitabisa Challenge',
    description: 'Proyek redesign aplikasi Kitabisa yang berfokus pada peningkatan user experience dan antarmuka pengguna. Mencakup pembuatan design system yang komprehensif, proses wireframing, hingga hasil akhir high-fidelity design yang lebih modern dan intuitif.',
    images: [web2_1, web2_2, web2_3, web2_4, web2_5, web2_6]
  },
  {
    id: 3,
    category: 'graphic',
    title: 'Zeppelin Black Oven',
    subtitle: 'Product Promo Design',
    description: 'Desain promosi produk oven gas Zeppelin dengan highlight potongan harga khusus member. Fokus pada visual produk yang kuat dan informasi promo yang jelas untuk menarik minat pembeli.',
    images: [g3]
  },
  {
    id: 4,
    category: 'graphic',
    title: 'Soft Opening BahanKoe',
    subtitle: 'Event Announcement Design',
    description: 'Desain pengumuman soft opening cabang baru BahanKoe di Martapura. Menggunakan elemen kalender dan pensil untuk menciptakan kesan persiapan dan antusiasme menjelang pembukaan.',
    images: [g4]
  },
  {
    id: 5,
    category: 'graphic',
    title: 'MemberKoe Privilege Card',
    subtitle: 'Branding & Membership Design',
    description: 'Desain kartu member "MemberKoe" dengan karakter maskot yang ceria. Menonjolkan keuntungan menjadi member dan identitas brand BahanKoe yang friendly.',
    images: [g5]
  },
  {
    id: 6,
    category: 'graphic',
    title: 'Lokasi Cabang BahanKoe',
    subtitle: 'Information Design',
    description: 'Desain informatif yang merangkum seluruh lokasi cabang BahanKoe. Memudahkan pelanggan menemukan toko terdekat dengan visualisasi pin map yang modern.',
    images: [g6]
  },
  {
    id: 7,
    category: 'graphic',
    title: 'Marjan Squash Promo',
    subtitle: 'Seasonal Retail Promo',
    description: 'Desain promo musiman untuk produk Marjan Squash di BahanKoe. Menampilkan varian produk dengan tata letak yang bersih dan segar untuk meningkatkan penjualan retail.',
    images: [g7]
  },
  {
    id: 8,
    category: 'graphic',
    title: 'Greeting Card Design',
    subtitle: 'Political Branding',
    description: 'Desain ucapan selamat ulang tahun untuk tokoh pemerintahan dengan layout yang elegan dan proporsional.',
    images: [g8]
  },
  {
    id: 9,
    category: 'graphic',
    title: 'Saraba Murah Promo',
    subtitle: 'Retail Campaign',
    description: 'Desain promo retail "Saraba Murah" dengan komposisi produk yang padat namun tetap teratur, menonjolkan diskon besar untuk menarik pelanggan.',
    images: [g9]
  },
  {
    id: 10,
    category: 'graphic',
    title: 'Hari Bhayangkara Celebration',
    subtitle: 'Commemorative Design',
    description: 'Desain ucapan Hari Bhayangkara ke-79 dengan nuansa merah putih yang kuat, menampilkan tokoh anggota komisi DPRD.',
    images: [g10]
  },
  {
    id: 11,
    category: 'graphic',
    title: 'Idul Adha Greeting',
    subtitle: 'Religious Occasion',
    description: 'Desain ucapan Hari Raya Idul Adha dengan ilustrasi hewan kurban yang ramah dan layout yang bersih serta religius.',
    images: [g11]
  },
  {
    id: 12,
    category: 'graphic',
    title: 'Digital Illustration',
    subtitle: 'Social Commentary Comic',
    description: 'Ilustrasi komik strip digital dengan pesan sosial tentang kepedulian lingkungan. Menunjukkan kemampuan storytelling melalui desain visual.',
    images: [g12],
    tools: ['canva']
  },
  {
    id: 13,
    category: 'graphic',
    title: 'Hari Buruh Nasional',
    subtitle: 'Commemorative Design',
    description: 'Desain ucapan Selamat Memperingati Hari Buruh untuk tokoh anggota DPRD Kota Banjarbaru dengan nuansa kuning emas yang elegan.',
    images: [g13],
    tools: ['canva']
  },
  {
    id: 14,
    category: 'graphic',
    title: 'Hari Jadi Kota Banjarbaru ke-26',
    subtitle: 'Anniversary Celebration',
    description: 'Desain ucapan Hari Jadi ke-26 Kota Banjarbaru dengan tema "Bahimat, Bakuat, Barakat" menampilkan Gedung Balai Kota dan tokoh anggota DPRD.',
    images: [g14],
    tools: ['canva']
  },
  {
    id: 15,
    category: 'graphic',
    title: 'Ucapan Walikota Terpilih',
    subtitle: 'Victory Celebration',
    description: 'Desain ucapan Selamat & Sukses atas terpilihnya Walikota dan Wakil Walikota Kota Banjarbaru versi hitung cepat dengan nuansa emas yang megah.',
    images: [g15],
    tools: ['canva']
  }
];

// Seed tools for graphic projects based on user request
projectData.forEach(p => {
  if (p.category === 'graphic') {
    if (p.id === 3) p.tools = ['figma'];
    else if (p.id === 4) p.tools = ['figma'];
    else if (p.id === 5) p.tools = ['figma'];
    else if (p.id === 6) p.tools = ['figma'];
    else if (p.id === 7) p.tools = ['figma'];
    else if (p.id === 8) p.tools = ['canva'];
    else if (p.id === 9) p.tools = ['figma'];
    else if (p.id === 10) p.tools = ['canva'];
    else if (p.id === 11) p.tools = ['canva'];
    else if (p.id === 12) p.tools = ['illustrator'];
    else if (p.id === 13) p.tools = ['canva'];
    else if (p.id === 14) p.tools = ['canva'];
    else if (p.id === 15) p.tools = ['canva'];
  }
});

type SocialBrand = 'whatsapp' | 'email' | 'github' | 'medium' | 'linkedin';

function ModalVideoSlide({ src, poster, title, active }: { src: string; poster: string; title: string; active: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!active) {
      videoRef.current?.pause();
    }
  }, [active]);

  return (
    <div className="carousel-slide">
      <div className="carousel-video-wrap">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          aria-label={`Video demo ${title}`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <button
            type="button"
            className="carousel-video-play"
            aria-label={`Putar video demo ${title}`}
            onClick={(e) => {
              e.stopPropagation();
              void videoRef.current?.play();
            }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.14v14l11-7-11-7z" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme-v2');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'dark';
  });
  const [hasToggledTheme, setHasToggledTheme] = useState(false);
  const [hideThemeHint, setHideThemeHint] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'web' | 'graphic'>('web');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxImageIndex, setLightboxImageIndex] = useState<number | null>(null);
  const lightboxTouchStartRef = useRef<number | null>(null);
  const lightboxTouchEndRef = useRef<number | null>(null);
  const [highlightSocials, setHighlightSocials] = useState(false);
  const [activeSocial, setActiveSocial] = useState<{
    offset: number;
    brand: SocialBrand;
  } | null>(null);
  const socialsTimerRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const selectedSlideCount = selectedProject
    ? selectedProject.images.length + (selectedProject.demoVideo ? 1 : 0)
    : 0;

  const handleSocialEnter = (
    e: React.MouseEvent<HTMLAnchorElement> | React.FocusEvent<HTMLAnchorElement>,
    brand: SocialBrand
  ) => {
    const icon = e.currentTarget;
    const parent = icon.parentElement;
    if (!parent) return;
    // Hitung posisi relatif terhadap deretan ikon (bukan offsetParent)
    const iconRect = icon.getBoundingClientRect();
    const parentRect = parent.getBoundingClientRect();
    const iconCenter = iconRect.left + iconRect.width / 2;
    const parentCenter = parentRect.left + parentRect.width / 2;
    setActiveSocial({ offset: Math.round(iconCenter - parentCenter), brand });
  };

  const triggerSocialsHighlight = () => {
    setHighlightSocials(true);
    if (socialsTimerRef.current) {
      window.clearTimeout(socialsTimerRef.current);
    }
    socialsTimerRef.current = window.setTimeout(() => {
      setHighlightSocials(false);
    }, 1400);
  };

  useEffect(() => {
    return () => {
      if (socialsTimerRef.current) {
        window.clearTimeout(socialsTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setHideThemeHint(window.scrollY > 140);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('portfolio-theme-v2', next);
      return next;
    });
    setHasToggledTheme(true);
  };

  const scrollProjects = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 250;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd || !selectedProject) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      setCurrentImageIndex((prev) => (prev < selectedSlideCount - 1 ? prev + 1 : 0));
    }
    if (isRightSwipe) {
      setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : selectedSlideCount - 1));
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  // Helper to get projects in active category
  const activeCategoryProjects = projectData.filter(p => p.category === activeCategory);

  const closeProjectModal = () => {
    setLightboxImageIndex(null);
    setSelectedProject(null);
  };

  const stepLightbox = useCallback((delta: 1 | -1) => {
    if (
      !selectedProject ||
      selectedProject.category !== 'web' ||
      lightboxImageIndex === null ||
      selectedProject.images.length <= 1
    ) {
      return;
    }
    const total = selectedProject.images.length;
    const nextIdx = (lightboxImageIndex + delta + total) % total;
    setLightboxImageIndex(nextIdx);
    setCurrentImageIndex(nextIdx + (selectedProject.demoVideo ? 1 : 0));
  }, [selectedProject, lightboxImageIndex]);

  useEffect(() => {
    if (!selectedProject || selectedProject.category !== 'web' || lightboxImageIndex === null) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setLightboxImageIndex(null);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, lightboxImageIndex, stepLightbox]);

  useEffect(() => {
    if (selectedProject) {
      setCurrentImageIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleNextProject = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    const currentIndex = activeCategoryProjects.findIndex(p => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % activeCategoryProjects.length;
    setSelectedProject(activeCategoryProjects[nextIndex]);
  };

  const handlePrevProject = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    const currentIndex = activeCategoryProjects.findIndex(p => p.id === selectedProject.id);
    const prevIndex = (currentIndex - 1 + activeCategoryProjects.length) % activeCategoryProjects.length;
    setSelectedProject(activeCategoryProjects[prevIndex]);
  };

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal, .reveal-up');
    if (typeof IntersectionObserver === 'undefined') {
      revealElements.forEach(el => el.classList.add('active'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        } else {
          entry.target.classList.remove('active');
        }
      });
    }, {
      threshold: 0,
      rootMargin: '-40px 0px -120px 0px'
    });

    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [activeCategory]);

  return (
    <>
      {/* Ambient Monochrome Circular Gradient Background */}
      <div className="bg-orbs" aria-hidden="true">
        <span className="bg-orb orb-1" />
        <span className="bg-orb orb-2" />
        <span className="bg-orb orb-3" />
        <span className="bg-orb orb-4" />
      </div>

      {/* Floating Theme Toggle + Interactive Callout */}
      <div className="theme-widget">
        <button
          type="button"
          className={`theme-toggle ${theme === 'dark' ? 'is-dark' : ''}`}
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
          aria-pressed={theme === 'dark'}
          title={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
        >
          <span className="theme-toggle-thumb" aria-hidden="true" />
          <span className={`theme-toggle-icon sun ${theme === 'light' ? 'active' : ''}`} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          </span>
          <span className={`theme-toggle-icon moon ${theme === 'dark' ? 'active' : ''}`} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </span>
        </button>

        <button
          type="button"
          className={`theme-hint ${hideThemeHint ? 'is-hidden' : ''}`}
          onClick={toggleTheme}
          aria-label="Klik untuk mengganti tema tampilan"
        >
          <span className="theme-hint-text" key={hasToggledTheme ? theme : 'initial'}>
            {!hasToggledTheme ? (
              <>
                <span className="cta-verb-desktop">click</span>
                <span className="cta-verb-mobile">tap</span> to switch
                <br />
                <em>the theme</em>
              </>
            ) : (
              <>
                try <em>{theme === 'dark' ? 'light mode' : 'dark mode'}</em>
              </>
            )}
          </span>
          <svg
            className="theme-hint-arrow"
            viewBox="0 0 116 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              className="theme-hint-curve"
              d="M 6 52 C 32 56, 68 52, 68 36 C 68 20, 44 20, 44 36 C 44 54, 78 46, 108 10"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeDasharray="4.5 4.5"
            />
            <path
              className="theme-hint-head"
              d="M 98.8 13.2 L 108 10 L 106.8 19.6"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="container reveal">
        <div className="name-section">
          <p className="greeting">Hi 👋, my name is</p>
          <h1 className="first-name">M. <span className="nickname-trigger highlight-name">
            Faiq
            <span className="name-popup">my nickname</span>
          </span></h1>
          <h2 className="last-name">Alamudin</h2>
        </div>

        <div className="image-section">
          <img
            src={profileImg}
            alt="Professional Profile"
            className="profile-img"
          />
        </div>

        {/* Floating Icons - Left Side */}
        <div className="floating-icon" style={{ '--x': '20%', '--y': '38%', '--rotate': '-12deg', '--delay': '0s' } as React.CSSProperties}>
          <img src={lightroomIcon} alt="Lightroom" />
          <span className="icon-name">Lightroom</span>
        </div>
        <div className="floating-icon" style={{ '--x': '17%', '--y': '50%', '--rotate': '6deg', '--delay': '1.3s' } as React.CSSProperties}>
          <img src={illustratorIcon} alt="Illustrator" />
          <span className="icon-name">Illustrator</span>
        </div>
        <div className="floating-icon" style={{ '--x': '23%', '--y': '62%', '--rotate': '-6deg', '--delay': '1s' } as React.CSSProperties}>
          <img src={canvaLogo} alt="Canva" />
          <span className="icon-name">Canva</span>
        </div>
        <div className="floating-icon" style={{ '--x': '18%', '--y': '74%', '--rotate': '10deg', '--delay': '1.5s' } as React.CSSProperties}>
          <img src={photoshopIcon} alt="Photoshop" />
          <span className="icon-name">Photoshop</span>
        </div>

        {/* Floating Icons - Right Side */}
        <div className="floating-icon" style={{ '--x': '75%', '--y': '35%', '--rotate': '10deg', '--delay': '0.3s' } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="2.139" fill="#61DAFB" />
            <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#61DAFB" strokeWidth="0.8" />
            <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#61DAFB" strokeWidth="0.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#61DAFB" strokeWidth="0.8" transform="rotate(120 12 12)" />
          </svg>
          <span className="icon-name">React</span>
        </div>
        <div className="floating-icon" style={{ '--x': '79%', '--y': '45.5%', '--rotate': '-8deg', '--delay': '0.5s' } as React.CSSProperties}>
          <svg viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 28.5C19 25.8478 20.0536 23.3043 21.9289 21.4289C23.8043 19.5536 26.3478 18.5 29 18.5C31.6522 18.5 34.1957 19.5536 36.0711 21.4289C37.9464 23.3043 39 25.8478 39 28.5C39 31.1522 37.9464 33.6957 36.0711 35.5711C34.1957 37.4464 31.6522 38.5 29 38.5C26.3478 38.5 23.8043 37.4464 21.9289 35.5711C20.0536 33.6957 19 31.1522 19 28.5Z" fill="#1ABCFE" />
            <path d="M0 47.5C0 44.8478 1.05357 42.3043 2.92893 40.4289C4.8043 38.5536 7.34784 37.5 10 37.5C12.6522 37.5 15.1957 38.5536 17.0711 40.4289C18.9464 42.3043 20 44.8478 20 47.5C20 50.1522 18.9464 52.6957 17.0711 54.5711C15.1957 56.4464 12.6522 57.5 10 57.5C7.34784 57.5 4.8043 56.4464 2.92893 54.5711C1.05357 52.6957 0 50.1522 0 47.5Z" fill="#0ACF83" />
            <path d="M0 28.5C0 25.8478 1.05357 23.3043 2.92893 21.4289C4.8043 19.5536 7.34784 18.5 10 18.5H20V38.5H10C7.34784 38.5 4.8043 37.4464 2.92893 35.5711C1.05357 33.6957 0 31.1522 0 28.5Z" fill="#A259FF" />
            <path d="M0 9.5C0 6.84784 1.05357 4.3043 2.92893 2.42893C4.8043 0.553568 7.34784 -0.5 10 -0.5H20V18.5H10C7.34784 18.5 4.8043 17.4464 2.92893 15.5711C1.05357 13.6957 0 11.1522 0 9.5Z" fill="#F24E1E" />
            <path d="M20 -0.5H30C32.6522 -0.5 35.1957 0.553568 37.0711 2.42893C38.9464 4.3043 40 6.84784 40 9.5C40 12.1522 38.9464 14.6957 37.0711 16.5711C35.1957 18.4464 32.6522 19.5 30 19.5H20V-0.5Z" fill="#FF7262" />
          </svg>
          <span className="icon-name">Figma</span>
        </div>
        <div className="floating-icon" style={{ '--x': '73%', '--y': '56%', '--rotate': '8deg', '--delay': '1.5s' } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" fill="#FF2D20" xmlns="http://www.w3.org/2000/svg">
            <path d="M23.642 5.43a.364.364 0 01.014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.378.378 0 01-.188.326L9.93 23.949a.316.316 0 01-.066.027c-.008.002-.016.008-.024.01a.348.348 0 01-.192 0c-.011-.002-.02-.008-.03-.012-.02-.006-.043-.012-.063-.025L.533 18.755a.376.376 0 01-.189-.326V2.974c0-.033.005-.066.014-.098.003-.012.01-.02.014-.032a.369.369 0 01.023-.058c.004-.013.015-.022.023-.033l.033-.045c.012-.01.025-.018.037-.027.014-.012.027-.024.041-.034h.001L5.044.05a.375.375 0 01.378 0L9.936 2.64h.002c.013.01.027.021.04.033l.038.027c.013.014.02.03.033.045.008.011.02.021.025.033.01.02.017.038.024.058.003.011.01.021.013.032.01.031.014.064.014.098v9.652l3.76-2.164V5.527c0-.033.004-.066.013-.098.003-.01.01-.02.013-.032a.487.487 0 01.024-.059c.007-.012.018-.02.025-.033.012-.015.021-.03.033-.043.012-.012.025-.02.037-.028.014-.01.026-.023.041-.032h.001l4.513-2.598a.377.377 0 01.378 0l4.513 2.598c.016.01.027.021.042.031.012.01.025.018.036.028.013.014.022.03.034.044.008.012.019.021.024.033.011.02.018.04.024.06.006.01.012.021.015.032zm-.74 5.032V6.179l-1.578.908-2.182 1.256v4.283zm-4.514 7.75v-4.287l-2.147 1.225-6.126 3.498v4.325zM1.093 3.624v14.588l8.273 4.761v-4.325l-4.322-2.445-.002-.003-.002-.002c-.014-.01-.025-.021-.04-.031-.012-.01-.025-.018-.035-.027l-.001-.002c-.013-.012-.021-.025-.031-.04-.01-.011-.021-.022-.028-.036h-.002c-.008-.014-.013-.031-.02-.047-.006-.016-.014-.027-.018-.043a.49.49 0 01-.008-.057c-.002-.014-.006-.027-.006-.041V5.789l-2.18-1.257zM5.23.817L1.47 2.974l3.76 2.164 3.758-2.164zm1.956 13.505l2.182-1.256V3.624l-1.58.91-2.182 1.255v9.435zm11.581-10.95l-3.76 2.163 3.76 2.163 3.759-2.164zm-.376 4.978L16.21 7.094l-1.58-.909v4.283l2.182 1.256 1.58.908zm-8.65 9.654l5.514-3.148 2.756-1.572-3.757-2.163-4.323 2.489-3.941 2.27z" />
          </svg>
          <span className="icon-name">Laravel</span>
        </div>
        <div className="floating-icon" style={{ '--x': '79%', '--y': '66.5%', '--rotate': '-10deg', '--delay': '0.8s' } as React.CSSProperties}>
          <img src={mysqlIcon} alt="MySQL" />
          <span className="icon-name">MySQL</span>
        </div>
        <div className="floating-icon" style={{ '--x': '74%', '--y': '77%', '--rotate': '9deg', '--delay': '1.1s' } as React.CSSProperties}>
          <img src={pythonIcon} alt="Python" />
          <span className="icon-name">Python</span>
        </div>

        <div className="hero-socials-wrap reveal-up">
          <div
            className={`social-links hero-socials ${highlightSocials ? 'is-pulsing' : ''}`}
            onMouseLeave={() => setActiveSocial(null)}
          >
            <a
              href="https://wa.me/6281369826980"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon whatsapp"
              onMouseEnter={(e) => handleSocialEnter(e, 'whatsapp')}
              onFocus={(e) => handleSocialEnter(e, 'whatsapp')}
              onBlur={() => setActiveSocial(null)}
            >
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
              <span className="tooltip">WhatsApp</span>
            </a>
            <a
              href="mailto:fqalamudin@gmail.com"
              className="social-icon email"
              onMouseEnter={(e) => handleSocialEnter(e, 'email')}
              onFocus={(e) => handleSocialEnter(e, 'email')}
              onBlur={() => setActiveSocial(null)}
            >
              <svg className="email-svg-mono" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4l-8 5-8-5V6l8 5 8-5v2Z" /></svg>
              <svg className="email-svg-gmail" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M2 9.5V18.5C2 19.33 2.67 20 3.5 20H6.5V11.8L2 8.4V9.5Z" fill="#4285F4" />
                <path d="M17.5 20H20.5C21.33 20 22 19.33 22 18.5V8.4L17.5 11.8V20Z" fill="#34A853" />
                <path d="M17.5 6.2V11.8L22 8.4V6.8C22 5.1 20.22 4.16 18.9 5.15L17.5 6.2Z" fill="#FBBC04" />
                <path d="M6.5 11.8V6.2L12 10.35L17.5 6.2V11.8L12 15.95L6.5 11.8Z" fill="#EA4335" />
                <path d="M2 6.8V8.4L6.5 11.8V6.2L5.1 5.15C3.78 4.16 2 5.1 2 6.8Z" fill="#C5221F" />
              </svg>
              <span className="tooltip">Email</span>
            </a>
            <a
              href="https://github.com/faiqalmdn"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon github"
              onMouseEnter={(e) => handleSocialEnter(e, 'github')}
              onFocus={(e) => handleSocialEnter(e, 'github')}
              onBlur={() => setActiveSocial(null)}
            >
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
              <span className="tooltip">GitHub</span>
            </a>
            <a
              href="https://medium.com/@fqalamudin"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon medium"
              onMouseEnter={(e) => handleSocialEnter(e, 'medium')}
              onFocus={(e) => handleSocialEnter(e, 'medium')}
              onBlur={() => setActiveSocial(null)}
            >
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.41-3.38 6.41s-3.38-2.87-3.38-6.41 1.51-6.41 3.38-6.41 3.38 2.87 3.38 6.41zM24 12c0 3.17-.53 5.75-1.19 5.75s-1.19-2.58-1.19-5.75.53-5.75 1.19-5.75S24 8.83 24 12z" /></svg>
              <span className="tooltip">Medium</span>
            </a>
            <a
              href="https://www.linkedin.com/in/mfaiqalamudin"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon linkedin"
              onMouseEnter={(e) => handleSocialEnter(e, 'linkedin')}
              onFocus={(e) => handleSocialEnter(e, 'linkedin')}
              onBlur={() => setActiveSocial(null)}
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <rect className="linkedin-inner-bg" x="3" y="2.5" width="18" height="18.5" rx="2" fill="#ffffff" />
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span className="tooltip">LinkedIn</span>
            </a>
          </div>

          <div className="socials-pointer-track" aria-hidden="true">
            <div
              className={`socials-pointer-mover ${activeSocial ? `brand-${activeSocial.brand}` : ''}`}
              style={{ '--social-x': `${activeSocial ? activeSocial.offset : 0}px` } as React.CSSProperties}
            >
              <svg
                className="socials-connect-arrow"
                viewBox="0 0 36 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  className="socials-connect-curve"
                  d="M 2.3 36 C 8.1 32.4, 15.9 24.9, 12.1 20.1 C 8.3 15.4, 1.2 21, 4.9 25.8 C 9.1 31.2, 17.5 20.8, 18 3"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeDasharray="4 4"
                />
                <path
                  className="socials-connect-head"
                  d="M 13.8 8.2 L 18 3 L 22.2 8.2"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <button
            type="button"
            className="socials-connect-hint"
            onClick={triggerSocialsHighlight}
            aria-label="Pilih salah satu kontak di atas untuk terhubung"
          >
            <span className="socials-connect-text">
              <span className="cta-verb-desktop">click</span>
              <span className="cta-verb-mobile">tap</span> to <em>connect with me</em>
            </span>
          </button>
        </div>
      </div>

      {/* Biography Section */}
      <section id="bio" className="bio-section">
        <div className="bio-content reveal">
          <div className="bio-title">
            <span className="bio-title-first">Bio</span>
            <span className="bio-title-second">grafi</span>
          </div>

          <div className="bio-image-wrapper">
            <img
              src={graduationImg}
              alt="Graduation Photo"
              className="bio-image"
            />
            <p className="bio-image-caption">Wisuda S1</p>
          </div>

          <p className="bio-text">
            Salah satu lulusan S1 Ilmu Komputer Universitas Lambung Mangkurat
            di Fakultas Matematika dan Ilmu Pengetahuan Alam dengan bekal
            pengalaman aktif dalam kegiatan intra dan ekstrakurikuler kampus,
            mengasah kemampuan interpersonal dan kepemimpinan. Terampil dalam
            kolaborasi tim untuk mencapai tujuan kreatif dan siap berkontribusi
            pada lingkungan kerja yang dinamis.
          </p>
        </div>
      </section>

      {/* Combined Training & Experience Section */}
      <section id="skills" className="skills-section">
        <div className="skills-container">
          {/* Left Column - Training */}
          <div className="skills-column reveal">
            <div className="section-title">
              <span className="section-title-first">Pela</span>
              <span className="section-title-second">tihan</span>
            </div>

            <div className="skills-list">
              {/* Training Item 1 - Coding Camp 2026 */}
              <div className="skills-item">
                <div className="skills-logo skills-logo-dicoding">
                  <img src={dicodingLogo} alt="Dicoding Indonesia Logo" />
                </div>
                <div className="skills-info">
                  <h3 className="skills-name">Coding Camp 2026 Progressive Full-Stack Web Developer</h3>
                  <p className="skills-org">Dicoding Indonesia</p>
                  <p className="skills-period">April 2026 – September 2026</p>
                  <p className="skills-desc">
                    Coding Camp 2026 powered by DBS Foundation merupakan program self-learning berkolaborasi dengan Dicoding Indonesia. Kelas ini dibagi dalam 3 tahap yakni: Belajar Dasar Pemrograman Web, Belajar Dasar Pemrograman JavaScript, dan Belajar Membuat Front-End Web untuk Pemula.
                  </p>
                </div>
              </div>

              {/* Training Item 2 */}
              <div className="skills-item">
                <div className="skills-logo">
                  <img src={skilvulLogo} alt="Skilvul Logo" />
                </div>
                <div className="skills-info">
                  <h3 className="skills-name">Program Skilvul UI/UX Design Mastery</h3>
                  <p className="skills-org">PT. Impactbyte Teknologi Edukasi</p>
                  <p className="skills-period">Agustus – Desember 2022</p>
                  <p className="skills-desc">
                    Mengikuti program intensif UI/UX Design Mastery yang mencakup seluruh siklus desain produk digital, mulai dari riset pengguna hingga prototyping dan pengujian.
                  </p>
                </div>
              </div>

              {/* Training Item 2 */}
              <div className="skills-item">
                <div className="skills-logo">
                  <img src={ulmLogo} alt="ULM Logo" />
                </div>
                <div className="skills-info">
                  <h3 className="skills-name">English Proficiency Test</h3>
                  <p className="skills-org">UPA Bahasa ULM</p>
                  <p className="skills-period">Skor Total: 563</p>
                </div>
              </div>

              {/* Training Item 3 */}
              <div className="skills-item">
                <div className="skills-logo">
                  <img src={lspMiLogo} alt="LSP Media Informatika Logo" />
                </div>
                <div className="skills-info">
                  <h3 className="skills-name">Operator Aplikasi Perkantoran Junior</h3>
                  <p className="skills-org">Lembaga Sertifikasi Profesi Media Informatika</p>
                  <p className="skills-period">No Sertifikat: 62021 3511 1 0010815 2024</p>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column - Experience */}
          <div className="skills-column reveal">
            <div className="section-title">
              <span className="section-title-first">Penga</span>
              <span className="section-title-second">laman</span>
            </div>

            <div className="skills-list">
              {/* Experience Item 1 */}
              <div className="skills-item">
                <div className="skills-logo">
                  <img src={dprdLogo} alt="DPRD Kota Banjarbaru Logo" />
                </div>
                <div className="skills-info">
                  <span className="skills-badge">Magang</span>
                  <h3 className="skills-name">Sekretariat DPRD Kota Banjarbaru</h3>
                  <p className="skills-org">Humas dan Protokol</p>
                  <p className="skills-period">September 2023 – November 2023</p>
                  <p className="skills-desc">
                    Mengembangkan aplikasi web berbasis CRUD menggunakan Laravel 11 dan React JS yang dihubungkan menggunakan RESTful API.
                  </p>
                </div>
              </div>

              {/* Experience Item 2 */}
              <div className="skills-item">
                <div className="skills-logo">
                  <img src={dprdLogo} alt="DPRD Kota Banjarbaru Logo" />
                </div>
                <div className="skills-info">
                  <h3 className="skills-name">Sekretariat DPRD Kota Banjarbaru</h3>
                  <p className="skills-org">Humas dan Protokol</p>
                  <p className="skills-period">Februari 2024 - April 2025</p>
                  <p className="skills-desc">
                    Bertanggung jawab penuh atas liputan dan dokumentasi visual, desain grafis untuk promosi, serta pengelolaan media sosial dan web DPRD.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Education */}
          <div className="skills-column reveal">
            <div className="section-title">
              <span className="section-title-first">Pendi</span>
              <span className="section-title-second">dikan</span>
            </div>

            <div className="skills-list">
              {/* ULM */}
              <div className="skills-item">
                <div className="skills-logo">
                  <img src={ulmLogo} alt="ULM Logo" />
                </div>
                <div className="skills-info">
                  <h3 className="skills-name">S1 Ilmu Komputer</h3>
                  <p className="skills-org">UNIVERSITAS LAMBUNG MANGKURAT</p>
                  <p className="skills-period">2020-2025</p>
                  <p className="skills-desc">IPK : 3.84</p>
                  <div className="edu-publication">
                    <div className="edu-pub-meta">
                      <span className="edu-pub-label">Publikasi</span>
                      <span className="edu-pub-badge">SINTA 2</span>
                    </div>
                    <p className="edu-pub-title">
                      Implementation of the Wasserstein Generative Adversarial Network with Gradient Penalty (WGAN-GP) Method to Address Class Imbalance in Alzheimer&rsquo;s Disease Magnetic Resonance Imaging (MRI) Datasets
                    </p>
                    <p className="edu-pub-venue">
                      Indonesian Journal of Electronics, Electromedical Engineering, and Medical Informatics (IJEEEMI), Vol. 7 No. 3, 2025
                    </p>
                    <div className="edu-pub-skills" aria-label="Skill publikasi">
                      <span>Python</span>
                      <span>TensorFlow</span>
                      <span>Keras</span>
                      <span>Deep Learning</span>
                      <span>Computer Vision</span>
                      <span>Kaggle</span>
                    </div>
                    <a
                      href="https://doi.org/10.35882/ijeeemi.v7i3.109"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="edu-pub-link"
                    >
                      <span>DOI: 10.35882/ijeeemi.v7i3.109</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M17 7H8M17 7V16" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* SMA */}
              <div className="skills-item">
                <div className="skills-logo">
                  <img src={smaLogo} alt="SMA 1 Banjarbaru Logo" />
                </div>
                <div className="skills-info">
                  <h3 className="skills-name">SMA Negeri 1 Banjarbaru</h3>
                  <p className="skills-period">2017-2020</p>
                  <p className="skills-desc">Rata-rata Nilai Ijazah : 89.53</p>
                  <div className="edu-publication">
                    <span className="edu-pub-label">Organisasi</span>
                    <ul className="edu-org-list">
                      <li>Anggota Komisi 3 MPK — mengawasi Sekbid 5 dan 6</li>
                      <li>Koordinator Sekbid 9 — Teknologi Informasi dan Komunikasi</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="projects-container reveal">
          <div className="section-title projects-title reveal-up">
            <span className="section-title-first">My</span>
            <span className="section-title-second">projects</span>
          </div>

          <div className="projects-menu reveal-up">
            <button
              className={`menu-btn ${activeCategory === 'web' ? 'active' : ''}`}
              onClick={() => setActiveCategory('web')}
            >
              Web / UI-UX
            </button>
            <button
              className={`menu-btn ${activeCategory === 'graphic' ? 'active' : ''}`}
              onClick={() => setActiveCategory('graphic')}
            >
              Graphic Design
            </button>
          </div>

          <div className="projects-showcase">
            <button
              type="button"
              className={`projects-callout reveal-up ${activeCategory === 'graphic' ? 'is-graphic' : ''}`}
              onClick={() => {
                if (activeCategoryProjects[0]) {
                  setSelectedProject(activeCategoryProjects[0]);
                }
              }}
              aria-label={
                activeCategory === 'web'
                  ? 'Klik proyek untuk melihat detail lengkap'
                  : 'Klik desain untuk melihat ukuran penuh'
              }
            >
              <span className="projects-callout-text" key={activeCategory}>
                {activeCategory === 'web' ? (
                  <>
                    <span className="cta-verb-desktop">click</span>
                    <span className="cta-verb-mobile">tap</span> any project to
                    <br />
                    <em>explore the details</em>
                  </>
                ) : (
                  <>
                    <span className="cta-verb-desktop">click</span>
                    <span className="cta-verb-mobile">tap</span> any artwork to
                    <br />
                    <em>view in full size</em>
                  </>
                )}
              </span>
              <svg
                className="projects-callout-arrow"
                viewBox="0 0 84 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  className="projects-callout-curve"
                  d="M 4 22 C 20 24, 47 30, 47 18 C 47 5, 29 5, 29 18 C 29 34, 52 34, 72 50"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeDasharray="4.5 4.5"
                />
                <path
                  className="projects-callout-head"
                  d="M 69.2 42 L 72 50 L 63.6 49"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="projects-wrapper">
              {activeCategory === 'graphic' && (
                <button
                  className="scroll-nav-btn prev"
                  onClick={() => scrollProjects('left')}
                >
                  &#10229;
                </button>
              )}
              <div
                ref={activeCategory === 'graphic' ? scrollRef : null}
                className={`projects-grid ${activeCategory === 'graphic' ? 'is-graphic' : ''}`}
              >
                {projectData
                  .filter(project => project.category === activeCategory)
                  .map(project => (
                    <div
                      key={project.id}
                      className="project-card reveal-up"
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                    >
                      <div className="project-image">
                        <img src={project.images[0]} alt={project.title} />
                        <span className="project-card-cta" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 17L17 7M17 7H8M17 7V16" />
                          </svg>
                        </span>
                      </div>
                    <div className="project-info">
                      {activeCategory === 'graphic' ? (
                        <div className="project-tools">
                          {project.tools?.map((tool) => (
                            <div key={tool} className="tool-item">
                              {tool === 'figma' && (
                                <div className="tool-icon figma" title="Figma">
                                  <svg viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M19 28.5C19 25.8478 20.0536 23.3043 21.9289 21.4289C23.8043 19.5536 26.3478 18.5 29 18.5C31.6522 18.5 34.1957 19.5536 36.0711 21.4289C37.9464 23.3043 39 25.8478 39 28.5C39 31.1522 37.9464 33.6957 36.0711 35.5711C34.1957 37.4464 31.6522 38.5 29 38.5C26.3478 38.5 23.8043 37.4464 21.9289 35.5711C20.0536 33.6957 19 31.1522 19 28.5Z" fill="#1ABCFE" />
                                    <path d="M0 47.5C0 44.8478 1.05357 42.3043 2.92893 40.4289C4.8043 38.5536 7.34784 37.5 10 37.5C12.6522 37.5 15.1957 38.5536 17.0711 40.4289C18.9464 42.3043 20 44.8478 20 47.5C20 50.1522 18.9464 52.6957 17.0711 54.5711C15.1957 56.4464 12.6522 57.5 10 57.5C7.34784 57.5 4.8043 56.4464 2.92893 54.5711C1.05357 52.6957 0 50.1522 0 47.5Z" fill="#0ACF83" />
                                    <path d="M0 28.5C0 25.8478 1.05357 23.3043 2.92893 21.4289C4.8043 19.5536 7.34784 18.5 10 18.5H20V38.5H10C7.34784 38.5 4.8043 37.4464 2.92893 35.5711C1.05357 33.6957 0 31.1522 0 28.5Z" fill="#A259FF" />
                                    <path d="M0 9.5C0 6.84784 1.05357 4.3043 2.92893 2.42893C4.8043 0.553568 7.34784 -0.5 10 -0.5H20V18.5H10C7.34784 18.5 4.8043 17.4464 2.92893 15.5711C1.05357 13.6957 0 11.1522 0 9.5Z" fill="#F24E1E" />
                                    <path d="M20 -0.5H30C32.6522 -0.5 35.1957 0.553568 37.0711 2.42893C38.9464 4.3043 40 6.84784 40 9.5C40 12.1522 38.9464 14.6957 37.0711 16.5711C35.1957 18.4464 32.6522 19.5 30 19.5H20V-0.5Z" fill="#FF7262" />
                                  </svg>
                                </div>
                              )}
                              {tool === 'canva' && (
                                <div className="tool-icon canva-img" title="Canva">
                                  <img src={canvaLogo} alt="Canva" />
                                </div>
                              )}
                              {tool === 'illustrator' && (
                                <div className="tool-icon illustrator" title="Adobe Illustrator">
                                  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="100" height="100" rx="15" fill="#330000" />
                                    <path d="M25 70L35 30H45L55 70H45L43 60H32L30 70H25ZM34 50H41L37.5 35L34 50Z" fill="#FF9A00" />
                                    <path d="M65 30H75V40H65V30Z M65 45H75V70H65V45Z" fill="#FF9A00" />
                                  </svg>
                                </div>
                              )}
                              <span className="tool-name">
                                {tool === 'illustrator' ? 'Illustrator' : tool.charAt(0).toUpperCase() + tool.slice(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <>
                          <div className="project-title-row">
                            <h3>{project.title}</h3>
                            {project.demoUrl && (
                              <span className="project-live-badge">
                                <span className="project-live-dot" aria-hidden="true" />
                                <span>Live</span>
                              </span>
                            )}
                          </div>
                          <p>{project.subtitle}</p>
                        </>
                      )}
                    </div>
                  </div>
                ))}
            </div>
            {activeCategory === 'graphic' && (
              <button
                className="scroll-nav-btn next"
                onClick={() => scrollProjects('right')}
              >
                &#10230;
              </button>
            )}
            </div>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={closeProjectModal}>
          {selectedProject.category === 'graphic' ? (
            // Simple photo popup for graphic design
            <div className="graphic-popup" onClick={e => e.stopPropagation()}>
              <button className="popup-close" onClick={closeProjectModal}>&times;</button>
              <img src={selectedProject.images[0]} alt={selectedProject.title} />

              {/* Navigation arrows to switch between projects */}
              {activeCategoryProjects.length > 1 && (
                <>
                  <button className="popup-nav prev" onClick={handlePrevProject}>
                    &#10229;
                  </button>
                  <button className="popup-nav next" onClick={handleNextProject}>
                    &#10230;
                  </button>
                </>
              )}
            </div>
          ) : (
            // Full modal for web projects
            <div className="modal-container" onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={closeProjectModal}>&times;</button>
              <div className="modal-content">
                <div
                  className="modal-images-carousel"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  <div className="carousel-track" style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}>
                    {selectedProject.demoVideo && (
                      <ModalVideoSlide
                        key={selectedProject.demoVideo}
                        src={selectedProject.demoVideo}
                        poster={selectedProject.images[0]}
                        title={selectedProject.title}
                        active={currentImageIndex === 0}
                      />
                    )}
                    {selectedProject.images.map((img, idx) => (
                      <div key={idx} className="carousel-slide">
                        <button
                          type="button"
                          className="carousel-image-btn"
                          onClick={() => setLightboxImageIndex(idx)}
                          aria-label={`Perbesar gambar ${idx + 1} dari ${selectedProject.title}`}
                        >
                          <img src={img} alt={`${selectedProject.title} - Slide ${idx + 1}`} />
                          <span className="carousel-zoom-hint" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="11" cy="11" r="7" />
                              <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
                            </svg>
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>

                  {selectedSlideCount > 1 && (
                    <>
                      <button
                        className="carousel-nav prev"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : selectedSlideCount - 1));
                        }}
                      >
                        &#10229;
                      </button>
                      <button
                        className="carousel-nav next"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentImageIndex((prev) => (prev < selectedSlideCount - 1 ? prev + 1 : 0));
                        }}
                      >
                        &#10230;
                      </button>
                      <div className="carousel-dots">
                        {Array.from({ length: selectedSlideCount }, (_, idx) => (
                          <div
                            key={idx}
                            className={`dot ${currentImageIndex === idx ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentImageIndex(idx);
                            }}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="modal-details">
                  <div className="modal-header">
                    <span className="modal-category">Web / UI-UX</span>
                    <h2 className="modal-title">{selectedProject.title}</h2>
                    <p className="modal-subtitle">{selectedProject.subtitle}</p>
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="modal-demo-link"
                      >
                        <span className="project-live-dot" aria-hidden="true" />
                        <span>
                          {selectedProject.demoUrl.includes('vercel.app')
                            ? 'Live Demo (Vercel)'
                            : selectedProject.demoUrl.includes('netlify.app')
                              ? 'Live Demo (Netlify)'
                              : 'Live Demo'}
                        </span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M7 17L17 7M17 7H8M17 7V16" />
                        </svg>
                      </a>
                    )}
                  </div>
                  <div className="modal-body">
                    <h3>Tentang Proyek</h3>
                    <p>{selectedProject.description}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )
      }

      {selectedProject && selectedProject.category === 'web' && lightboxImageIndex !== null && selectedProject.images[lightboxImageIndex] && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau gambar ${lightboxImageIndex + 1} dari ${selectedProject.title}`}
          onTouchStart={(e) => {
            lightboxTouchStartRef.current = e.targetTouches[0].clientX;
            lightboxTouchEndRef.current = null;
          }}
          onTouchMove={(e) => {
            lightboxTouchEndRef.current = e.targetTouches[0].clientX;
          }}
          onTouchEnd={() => {
            if (lightboxTouchStartRef.current === null || lightboxTouchEndRef.current === null) return;
            const distance = lightboxTouchStartRef.current - lightboxTouchEndRef.current;
            if (distance > 50) stepLightbox(1);
            else if (distance < -50) stepLightbox(-1);
            lightboxTouchStartRef.current = null;
            lightboxTouchEndRef.current = null;
          }}
        >
          <button
            type="button"
            className="lightbox-backdrop"
            aria-label="Tutup pratinjau gambar"
            onClick={() => setLightboxImageIndex(null)}
          />
          <button
            type="button"
            className="lightbox-close"
            aria-label="Tutup pratinjau gambar"
            onClick={() => setLightboxImageIndex(null)}
          >
            &times;
          </button>
          <div className="lightbox-stage">
            <img
              src={selectedProject.images[lightboxImageIndex]}
              alt={`${selectedProject.title} - Gambar ${lightboxImageIndex + 1}`}
            />
          </div>
          {selectedProject.images.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav prev"
                aria-label="Gambar sebelumnya"
                onClick={() => stepLightbox(-1)}
              >
                &#10229;
              </button>
              <button
                type="button"
                className="lightbox-nav next"
                aria-label="Gambar berikutnya"
                onClick={() => stepLightbox(1)}
              >
                &#10230;
              </button>
              <div className="lightbox-counter" aria-live="polite">
                {lightboxImageIndex + 1} / {selectedProject.images.length}
              </div>
            </>
          )}
        </div>
      )}

      {/* Fixed Footer */}
      <div className="fixed-footer">
        <a href="#bio" className="footer-link">
          <span>PORTOFOLIO</span>
          <span>DIGITAL</span>
        </a>
        <div className="scroll-icon">
          {/* Mouse icon for desktop */}
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          {/* Swipe down icon for mobile */}
          <div className="swipe-down">
            <div className="swipe-hand">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 5V19M12 19L6 13M12 19L18 13" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
        <a href="mailto:fqalamudin@gmail.com" className="footer-link">
          <span>HUBUNGI</span>
          <span>SAYA</span>
        </a>
      </div>
    </>
  )
}

export default App
