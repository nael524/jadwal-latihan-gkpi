import React, { useState, useEffect } from 'react';
import logo from "../src/assets/Logo.png";
import AttendancePage from './assets/pages/AttendancePage';
import { supabase } from './supabaseClient'; // Sesuaikan path ini dengan lokasi file supabaseClient kamu
import {
  Clock,
  Utensils,
  X,
  Sparkles,
  Filter,
  CalendarDays,
  Droplets,
  Bell,
  MapPin,
  Calendar,
  Music,
  Home,
  User,
  CheckCircle2,
  ShieldCheck,
  LogIn,
  ExternalLink,
  AlertCircle,
  BookOpen,
  Users,
  UserCheck,
  Wallet,
  Receipt,
  Plus,
  Trash2,
  Loader2,
  Image as ImageIcon
} from 'lucide-react';

const SCHEDULE_DATA = [
  // OKTOBER 2026
  {
    id: 1,
    day: 'MINGGU',
    date: '11, Oktober 2026',
    time: '14.00 Siang',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Disediakan Air Mineral Clean Q oleh Panitia'
  },
  {
    id: 2,
    day: 'JUMAT',
    date: '16, Oktober 2026',
    time: '18.30 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Disediakan Air Mineral Clean Q oleh Panitia'
  },
  {
    id: 3,
    day: 'SENIN',
    date: '19, Oktober 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q) + Roti',
    snackNote: 'Disediakan Air Mineral Clean Q oleh Panitia'
  },
  {
    id: 4,
    day: 'SELASA',
    date: '20, Oktober 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral + Roti',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 5,
    day: 'SABTU',
    date: '24, Oktober 2026',
    time: '20.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Makan Roti & Minum Bandrek',
    snackNote: 'Spesial Minggu Ketiga: Makan Roti & Bandrek Panas + Clean Q'
  },
  {
    id: 6,
    day: 'MINGGU',
    date: '25, Oktober 2026',
    time: '14.00 Siang',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: true,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },

  {
    id: 7,
    day: 'SABTU',
    date: '31, Oktober 2026',
    time: '20.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: true,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 8,
    day: 'MINGGU',
    date: '01, November 2026',
    time: '14.00 Siang',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 9,
    day: 'JUMAT',
    date: '6 November 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 10,
    day: 'SABTU',
    date: '7 November 2026',
    time: '20.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 11,
    day: 'MINGGU',
    date: '8 November 2026',
    time: '15.00 Siang',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 12,
    day: 'JUMAT',
    date: '13 November 2026',
    time: '18.30 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 13,
    day: 'Sabtu',
    date: '14 November 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clear Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 14,
    day: 'Senin',
    date: '16 November 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 15,
    day: 'Kamis',
    date: '19 November 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },

  // DESEMBER 2026
  {
    id: 16,
    day: 'Jumat',
    date: '20 November 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: true,
    snackTitle: 'Makan Roti & Minum Bandrek',
    snackNote: 'Makan Roti & Minum Bandrek dan Lainnya Disediakan Panitia'
  },
  {
    id: 17,
    day: 'Sabtu',
    date: '21, November 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 18,
    day: 'Senin',
    date: '23 November 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 19,
    day: 'Rabu',
    date: '25 November 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 20,
    day: 'Kamis',
    date: '26 November 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Pasang Pohon Natal',
    hasSpecialSnack: true,
    snackTitle: 'Makan Roti & Minum Bandrek',
    snackNote: 'Makan Roti & Minum Bandrek dan Lainnya Ditanggung Gereja'
  },
  {
    id: 21,
    day: 'Sabtu',
    date: '28 November 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 22,
    day: 'Minggu',
    date: '29 November 2026',
    time: '14.00 Siang',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  }
];

// DATA PETUGAS KEGIATAN NATAL
const NATAL_ROLES_DATA = [
  {
    title: 'MC (Master of Ceremony)',
    members: ['Sari', 'Doli']
  },
  {
    title: 'PROSESI DAN TARI LILIN',
    members: ['Cindy', 'May', 'Juli', 'Novi', 'Ketty']
  },
  {
    title: 'PENCIPTAAN (Ayat Alkitab)',
    members: [
      'Martin',
      'Lia Pakpahan',
      'Natasya',
      'Lia',
      'Doli',
      'Lina',
      'Misel'
    ]
  },
  {
    title: 'VOCAL SOLO Penciptaan',
    members: ['Keti']
  },
  {
    title: 'FRAGMEN MANUSIA JATUH DALAM DOSA',
    members: [
      'Roni',
      'Kriston',
      'Martin',
      'Timoti',
      'Tasya',
      'Lia Sianturi', 'Ester'
    ]
  },
  {
    title: 'VOCAL SOLO Fragmen Manusia Jatuh dalam Dosa',
    members: ['Amanda Panjaitan']
  }, {
    title: 'VOCAL SOLO Janji Keselamatan',
    members: ['Annisa Simanungkalit']
  }, {
    title: 'Janji Keselamatan',
    members: ['Roni', 'Axsel', 'Cia', 'Timoti', 'Juli', 'Ester', 'Boy']
  },
  {
    title: 'Litugri Kelahiran',
    members: ['Ketty', 'Annisa Simanungkalit']
  },
  {
    title: 'PEMBAWA PERSEMBAHAN',
    members: ['Ester', 'Lia Pakpahan', 'Roni', 'Kriston', 'Cia']
  },
  {
    title: 'OPERATOR Lampu',
    members: ['Axel', 'Jona']
  },
  {
    title: 'INFOKUS',
    members: ['Mino', 'Erika']
  }
];

const parseScheduleDate = (dateStr) => {
  if (!dateStr || dateStr === 'STAY TUNED') return null;

  const monthMap = {
    'oktober': 9,
    'november': 10,
    'desember': 11
  };

  const cleanStr = dateStr.replace(',', '').trim();
  const parts = cleanStr.split(' ');
  if (parts.length < 2) return null;

  const day = parseInt(parts[0], 10);
  const monthName = parts[1].toLowerCase();
  const year = parts[2] ? parseInt(parts[2], 10) : 2026;

  const month = monthMap[monthName];
  if (month === undefined || isNaN(day) || isNaN(year)) return null;

  return new Date(year, month, day, 0, 0, 0);
};

const getDaysDifference = (targetDate) => {
  if (!targetDate) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const target = new Date(targetDate);
  target.setHours(0, 0, 0, 0);

  const diffTime = target.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

const playCuteNotificationSound = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    const playTone = (freq, type, startTime, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, startTime + duration);

      gain.gain.setValueAtTime(0.15, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    const now = ctx.currentTime;
    playTone(1046.50, 'sine', now, 0.12);
    playTone(1567.98, 'triangle', now + 0.1, 0.2);
  } catch (e) {
    console.log('Audio error:', e);
  }
};

const GKPILoader = () => (
  <div className="fixed inset-0 bg-white text-slate-900 z-50 flex flex-col items-center justify-center p-4 font-sans">
    <div className="relative flex flex-col items-center max-w-sm w-full text-center space-y-6">
      <div className="relative flex items-center justify-center">
        <div className="w-28 h-28 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin"></div>
        <div className="absolute w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 p-2">
          <img
            src={logo}
            alt="Logo GKPI"
            className="w-full h-full object-contain drop-shadow-md animate-pulse"
          />
        </div>
      </div>
      <div className="space-y-1">
        <h2 className="text-xl font-black text-slate-900 tracking-wider uppercase">
          GKPI IMMANUEL
        </h2>
        <p className="text-xs font-semibold text-emerald-600 tracking-widest uppercase">
          Resort Tanjung Mulia • Medan
        </p>
      </div>
    </div>
  </div>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [filterDay, setFilterDay] = useState('SEMUA');
  const [filterMonth, setFilterMonth] = useState('SEMUA');
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [nextSchedule, setNextSchedule] = useState(null);
  const [daysRemaining, setDaysRemaining] = useState(null);
  const [showNotice, setShowNotice] = useState(false);

  // Modal Uang Natal
  const [showUangNatalModal, setShowUangNatalModal] = useState(false);

  // Data Uang Natal dari Supabase Realtime
  const [paidList, setPaidList] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State Input Pembayaran Baru
  const [newPaidName, setNewPaidName] = useState('');
  const [newPaidCategory, setNewPaidCategory] = useState('pemuda');

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('gkpi_isLoggedIn') === 'true';
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const VALID_USERNAME = 'pemuda';
  const VALID_PASSWORD = 'natal2026';
  const REDIRECT_URL = 'https://dokumentasi-orcin.vercel.app/';

  // Fetch Data Awal & Subskripsi Realtime dari Supabase
  useEffect(() => {
    const fetchPaidData = async () => {
      const { data, error } = await supabase
        .from('uang_natal')
        .select('*')
        .order('created_at', { ascending: true });

      if (!error && data) {
        setPaidList(data);
      }
    };

    fetchPaidData();

    // Setup Realtime Listener
    const channel = supabase
      .channel('uang_natal_realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'uang_natal' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setPaidList((prev) => [...prev, payload.new]);
          } else if (payload.eventType === 'DELETE') {
            setPaidList((prev) => prev.filter((item) => item.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const timer = setTimeout(() => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const upcomingSchedule = SCHEDULE_DATA.find((item) => {
        const scheduleDate = parseScheduleDate(item.date);
        return scheduleDate && scheduleDate >= today;
      });

      if (upcomingSchedule) {
        const parsedDate = parseScheduleDate(upcomingSchedule.date);
        const diff = getDaysDifference(parsedDate);
        setNextSchedule(upcomingSchedule);
        setDaysRemaining(diff);
        setShowNotice(true);
        setTimeout(() => {
          playCuteNotificationSound();
        }, 400);
      } else {
        setNextSchedule(SCHEDULE_DATA[SCHEDULE_DATA.length - 1]);
        setDaysRemaining(0);
      }

      setIsLoading(false);
    }, 1200);

    return () => {
      clearTimeout(timer);
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
    };
  }, []);

  const handleAccountTabClick = () => {
    if (!isLoggedIn) {
      setLoginError('');
      setShowLoginModal(true);
    } else {
      setActiveTab('account');
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();

    if (usernameInput.trim().toLowerCase() === VALID_USERNAME && passwordInput === VALID_PASSWORD) {
      setIsLoggedIn(true);
      localStorage.setItem('gkpi_isLoggedIn', 'true');
      setShowLoginModal(false);
      setLoginError('');
      setActiveTab('account');
    } else {
      setLoginError('Username atau password salah! Coba periksa kembali.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('gkpi_isLoggedIn');
    setActiveTab('home');
  };

  const handleCloseScheduleNotice = () => {
    playCuteNotificationSound();
    setShowNotice(false);
  };

  // Tambah Anggota Pembayaran Natal (Supabase Insert)
  const handleAddPaidMember = async (e) => {
    e.preventDefault();
    if (!newPaidName.trim() || isSubmitting) return;

    setIsSubmitting(true);
    const { error } = await supabase.from('uang_natal').insert([
      { name: newPaidName.trim(), category: newPaidCategory }
    ]);

    setIsSubmitting(false);
    if (!error) {
      setNewPaidName('');
    }
  };

  // Hapus Anggota Pembayaran Natal (Supabase Delete)
  const handleRemovePaidMember = async (id) => {
    await supabase.from('uang_natal').delete().eq('id', id);
  };

  const pemudaList = paidList.filter((item) => item.category === 'pemuda');
  const remajaList = paidList.filter((item) => item.category === 'remaja');

  const filteredSchedule = SCHEDULE_DATA.filter((item) => {
    const matchDay = filterDay === 'SEMUA' || item.day.includes(filterDay);
    const matchMonth = filterMonth === 'SEMUA' || item.date.includes(filterMonth);
    return matchDay && matchMonth;
  });

  if (activeTab === 'attendance_page') {
    return (
      <AttendancePage
        scheduleData={SCHEDULE_DATA}
        onBack={() => setActiveTab('account')}
      />
    );
  }

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-blue-600 selection:text-white pb-24 relative font-sans"
    >
      {isLoading && <GKPILoader />}

      {/* HEADER UTAMA */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center p-1 shadow-xs border border-slate-100">
              <img src={logo} alt="Logo GKPI" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-slate-900 leading-tight uppercase tracking-wide">
                GKPI IMMANUEL
              </h1>
              <p className="text-[11px] font-semibold text-blue-600">
                Resort Tanjung Mulia &bull; Medan
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowNotice(true)}
            className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 transition-colors text-slate-700 cursor-pointer"
            title="Pemberitahuan Latihan"
          >
            <Bell className="w-4 h-4" />
            {nextSchedule && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-white animate-pulse"></span>
            )}
          </button>
        </div>
      </header>

      {/* KONTEN UTAMA */}
      <main className="max-w-md mx-auto px-4 pt-5 w-full flex-1">
        {/* TAB 1: BERANDA */}
        {activeTab === 'home' && (
          <div className="space-y-5">
            {/* HERO BANNER DENGAN LAYOUT HORIZONTAL BERSIH */}
            <div className="bg-gradient-to-br from-blue-600 to-sky-400 rounded-2xl p-5 text-white shadow-lg shadow-blue-500/20 relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="flex items-start justify-between gap-4 relative z-10">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-xs px-2.5 py-1 rounded-lg text-sky-50 text-[11px] font-semibold border border-white/20">
                    <Sparkles className="w-3.5 h-3.5 text-sky-200" />
                    <span>Shalom, Pemuda-Pemudi</span>
                  </div>
                  <h2 className="text-lg font-extrabold leading-snug tracking-tight pt-0.5">
                    Jadwal & Info Latihan Natal 2026
                  </h2>
                  <p className="text-xs text-sky-100/90 leading-relaxed font-normal">
                    Persiapkan pelayanan terbaik kita untuk menyambut hari kelahiran Sang Juruselamat.
                  </p>
                </div>
              </div>
            </div>

            {/* KARTU AGENDA LATIHAN TERDEKAT (DIPOSISIKAN SEBAGAI PRIORITAS UTAMA) */}
            {nextSchedule && (
              <div className="bg-white rounded-2xl border border-blue-200/90 shadow-xs overflow-hidden relative">
                <div className="bg-slate-50/80 px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-blue-600 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Latihan Terdekat
                  </span>
                  <span className="bg-gradient-to-r from-blue-600 to-sky-400 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
                    {daysRemaining === 0 ? 'Hari Ini' : `${daysRemaining} Hari Lagi`}
                  </span>
                </div>

                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0 flex-1">
                    <h3 className="font-extrabold text-slate-900 text-sm truncate">
                      {nextSchedule.day}, {nextSchedule.date}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 flex items-center gap-1.5">
                      <Music className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{nextSchedule.activity}</span>
                    </p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{nextSchedule.location} &bull; {nextSchedule.time}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedSchedule(nextSchedule)}
                    className="shrink-0 bg-slate-100 hover:bg-gradient-to-r hover:from-blue-600 hover:to-sky-400 hover:text-white text-slate-800 font-bold text-[11px] px-3.5 py-2.5 rounded-xl transition-all flex flex-col items-center justify-center gap-1 cursor-pointer border border-slate-200/70"
                  >
                    <Utensils className="w-4 h-4 text-blue-600 group-hover:text-white" />
                    <span>Konsumsi</span>
                  </button>
                </div>
              </div>
            )}

            {/* MENU AKSES CEPAT (3 KOLOM SIMETRIS) */}
            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={() => setActiveTab('schedule')}
                className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs text-center hover:border-blue-300 transition-all group cursor-pointer flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xs text-slate-900">Jadwal</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">22 Agenda</p>
              </button>

              <button
                onClick={() => setActiveTab('roles')}
                className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs text-center hover:border-sky-300 transition-all group cursor-pointer flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xs text-slate-900">Petugas</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Susunan Natal</p>
              </button>

              <button
                onClick={() => setShowUangNatalModal(true)}
                className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs text-center hover:border-emerald-300 transition-all group cursor-pointer flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <Wallet className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xs text-slate-900">Kas Natal</h4>
                <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">{paidList.length} Lunas</p>
              </button>
            </div>

            {/* RINGKASAN PEMBAYARAN UANG NATAL */}
            <div
              onClick={() => setShowUangNatalModal(true)}
              className="bg-gradient-to-br from-emerald-500 to-teal-400 backdrop-blur-md rounded-2xl p-4 text-white shadow-lg shadow-emerald-500/20 cursor-pointer hover:scale-[1.01] transition-all relative overflow-hidden group border border-white/30"
            >
              <div className="absolute -right-8 -top-8 w-28 h-28 bg-white/20 rounded-full blur-2xl pointer-events-none group-hover:bg-white/30 transition-all"></div>

              <div className="flex items-center justify-between mb-3 relative z-10">
                <div className="flex items-center gap-2 text-emerald-50 text-xs font-extrabold uppercase tracking-wider">
                  <Wallet className="w-4 h-4 text-white" />
                  <span>Informasi Iuran Natal</span>
                </div>
                <span className="text-[10px] bg-white/20 hover:bg-white/30 transition-colors px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 uppercase tracking-wider backdrop-blur-md border border-white/40">
                  Daftar Lunas <Receipt className="w-3 h-3" />
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 relative z-10">
                <div className="bg-white/15 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/30 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-emerald-100 font-semibold uppercase tracking-wide">Pemuda/i</p>
                    <p className="font-extrabold text-sm">Rp 60.000</p>
                  </div>
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-md font-bold">
                    {pemudaList.length} Org
                  </span>
                </div>
                <div className="bg-white/15 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/30 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-emerald-100 font-semibold uppercase tracking-wide">Remaja</p>
                    <p className="font-extrabold text-sm">Rp 40.000</p>
                  </div>
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-md font-bold">
                    {remajaList.length} Org
                  </span>
                </div>
              </div>
            </div>

            {/* TATA TERTIB & CATATAN PANITIA */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs space-y-2.5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Ketentuan Latihan
                </h4>
                <span className="text-[10px] font-semibold text-slate-400">Panitia Natal</span>
              </div>
              <ul className="text-xs text-slate-600 space-y-2 pl-4 list-disc font-medium leading-relaxed">
                <li>Harap hadir 10 menit sebelum jadwal latihan dimulai.</li>
                <li>Air mineral Clean Q disediakan oleh panitia pada setiap sesi latihan.</li>
                <li>Jadwal dengan tanda khusus menyediakan konsumsi tambahan berupa Roti dan Bandrek Hangat.</li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 2: JADWAL LENGKAP */}
        {activeTab === 'schedule' && (
          <div className="space-y-4">
            {/* FILTER BAR */}
            <div className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-xs space-y-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none text-xs font-semibold">
                <span className="text-slate-400 shrink-0 text-[11px] font-bold mr-1 flex items-center gap-1">
                  <Filter className="w-3 h-3" /> Hari:
                </span>
                {['SEMUA', 'MINGGU', 'JUMAT', 'SENIN', 'KAMIS', 'SABTU'].map((day) => (
                  <button
                    key={day}
                    onClick={() => setFilterDay(day)}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all cursor-pointer ${filterDay === day
                      ? 'bg-gradient-to-r from-blue-600 to-sky-400 text-white font-bold shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                      }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-semibold pt-2 border-t border-slate-100">
                <span className="text-slate-400 shrink-0 text-[11px] font-bold mr-1">Bulan:</span>
                {['SEMUA', 'Oktober', 'November', 'Desember'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setFilterMonth(m)}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all cursor-pointer ${filterMonth === m
                      ? 'bg-slate-900 text-white font-bold shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                      }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* DAFTAR KARTU JADWAL */}
            <div className="space-y-3">
              {filteredSchedule.map((item) => {
                const isSunday = item.day === 'MINGGU';
                const isNextUpcoming = nextSchedule && nextSchedule.id === item.id;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl p-4 transition-all flex items-center justify-between gap-3 relative overflow-hidden ${isNextUpcoming
                      ? 'bg-gradient-to-r from-blue-600 to-sky-400 text-white shadow-lg ring-2 ring-blue-500 ring-offset-2'
                      : 'bg-white text-slate-900 border border-slate-200/90 shadow-xs hover:border-blue-300'
                      }`}
                  >
                    {isNextUpcoming && (
                      <span className="absolute top-2.5 right-3 bg-white/20 backdrop-blur-md text-white border border-white/30 font-extrabold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-2xs">
                        <Sparkles className="w-2.5 h-2.5 text-sky-200" />
                        {daysRemaining === 0 ? 'Hari Ini' : `${daysRemaining} Hari Lagi`}
                      </span>
                    )}

                    <div className="flex items-center gap-3.5 min-w-0 flex-1 pt-1 sm:pt-0">
                      <div
                        className={`px-3 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider flex flex-col items-center justify-center min-w-[72px] text-center shrink-0 border ${isNextUpcoming
                          ? 'bg-white/20 text-white border-white/30 backdrop-blur-xs'
                          : 'bg-blue-50 text-blue-700 border-blue-100'
                          }`}
                      >
                        <span>{item.day.split(' ')[0]}</span>
                        <span className={`text-[10px] font-semibold mt-0.5 ${isNextUpcoming ? 'text-sky-100' : 'text-blue-500'}`}>
                          {isSunday ? '14.00' : item.day === 'JUMAT' ? '18.30' : '19.00'}
                        </span>
                      </div>

                      <div className="space-y-1 min-w-0 flex-1">
                        <div className={`font-extrabold text-xs truncate ${isNextUpcoming ? 'text-white' : 'text-slate-900'}`}>
                          {item.date}
                        </div>
                        <div className={`text-[11px] font-semibold flex items-center gap-1.5 truncate ${isNextUpcoming ? 'text-sky-100' : 'text-blue-600'}`}>
                          <Music className="w-3 h-3 shrink-0" />
                          <span className="truncate">{item.activity}</span>
                        </div>
                        <div className={`text-[10px] font-medium ${isNextUpcoming ? 'text-sky-100/85' : 'text-slate-400'}`}>
                          {item.time} &bull; {item.location}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedSchedule(item)}
                      className={`font-bold text-[11px] px-3 py-2 rounded-xl uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${isNextUpcoming
                        ? 'bg-white text-blue-700 hover:bg-blue-50 shadow-xs'
                        : 'bg-slate-100 hover:bg-gradient-to-r hover:from-blue-600 hover:to-sky-400 hover:text-white text-slate-700'
                        }`}
                    >
                      <Utensils className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Konsumsi</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB KEGIATAN NATAL & TUGAS LITURGI */}
        {activeTab === 'roles' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-600 to-sky-400 rounded-2xl p-4 text-white shadow-md flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-100 uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5 text-white" /> Susunan & Petugas Natal
                </div>
                <h3 className="font-extrabold text-base">Pembagian Tugas Pelayanan</h3>
                <p className="text-[11px] text-sky-100/90 font-medium">
                  Daftar petugas liturgi, fragmen, vokal solo, dan panitia teknis.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {NATAL_ROLES_DATA.map((role, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <h4 className="font-extrabold text-xs text-blue-900 uppercase tracking-wide flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{role.title}</span>
                    </h4>
                    <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-full shrink-0">
                      {role.members.length} Petugas
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {role.members.map((member, mIdx) => (
                      <div
                        key={mIdx}
                        className="text-xs text-slate-700 font-semibold bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
                        <span className="truncate">{member}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: AKUN SAYA */}
        {activeTab === 'account' && (
          <div className="space-y-4">
            {/* PROFIL HEADER HORIZONTAL */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center p-2 shadow-xs border border-slate-100 shrink-0">
                  <img src={logo} alt="Logo GKPI" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">Pemuda GKPI Immanuel</h3>
                  <p className="text-[11px] text-slate-500 font-medium">Sektor Pemuda-Pemudi</p>
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1">
                    <CheckCircle2 className="w-3 h-3" /> Sesi Terautentikasi
                  </span>
                </div>
              </div>
            </div>

            {/* MODUL ADMINISTRASI UTAMA (2 KOLOM SEJAJAR) */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gradient-to-br from-emerald-600 to-green-500 rounded-2xl p-4 text-white shadow-md shadow-emerald-600/20 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-100 font-bold text-[10px] uppercase tracking-wider">
                    <UserCheck className="w-3.5 h-3.5 text-white" /> Presensi
                  </div>
                  <h4 className="font-extrabold text-xs leading-snug">
                    Sistem Absensi Latihan
                  </h4>
                </div>

                <button
                  onClick={() => setActiveTab('attendance_page')}
                  className="w-full bg-white text-emerald-800 hover:bg-emerald-50 font-extrabold text-[11px] py-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Buka Absensi</span>
                </button>
              </div>

              <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-4 text-white shadow-md shadow-orange-500/20 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-100 font-bold text-[10px] uppercase tracking-wider">
                    <ImageIcon className="w-3.5 h-3.5 text-white" /> Galeri
                  </div>
                  <h4 className="font-extrabold text-xs leading-snug">
                    Dokumentasi Kegiatan
                  </h4>
                </div>

                <a
                  href={REDIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white text-orange-600 hover:bg-orange-50 font-extrabold text-[11px] py-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Buka Galeri</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* MANAJEMEN PEMBAYARAN UANG NATAL */}
            <div className="bg-gradient-to-br from-emerald-50 via-teal-50/40 to-white rounded-2xl p-4 border border-emerald-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-200/60 pb-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-2xs">
                    <Wallet className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-wide">
                      Kelola Pembayaran Natal
                    </h4>
                    <p className="text-[10px] text-emerald-700 font-medium">Pembaruan status pelunasan</p>
                  </div>
                </div>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-emerald-200">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Realtime
                </span>
              </div>

              <form onSubmit={handleAddPaidMember} className="space-y-2.5 text-xs">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Masukkan nama anggota..."
                    value={newPaidName}
                    onChange={(e) => setNewPaidName(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-emerald-200/90 focus:outline-none focus:border-emerald-600 bg-white font-semibold text-xs text-slate-800 placeholder-slate-400 shadow-2xs"
                  />
                  <select
                    value={newPaidCategory}
                    onChange={(e) => setNewPaidCategory(e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-emerald-200/90 focus:outline-none focus:border-emerald-600 font-bold text-xs bg-white text-slate-800 cursor-pointer shadow-2xs"
                  >
                    <option value="pemuda">Pemuda/i (Rp 60k)</option>
                    <option value="remaja">Remaja (Rp 40k)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-extrabold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-sm shadow-emerald-600/20 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                      <span>Tambah Pembayar Lunas</span>
                    </>
                  )}
                </button>
              </form>

              {/* LIST ANGGOTA PEMBAYAR */}
              <div className="space-y-3 pt-1">
                <div className="bg-white/90 rounded-xl p-3 border border-emerald-100 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-[11px] font-extrabold text-emerald-900 border-b border-emerald-50 pb-1.5">
                    <span>Seksi Pemuda/i</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded-full font-extrabold">
                      {pemudaList.length} Lunas
                    </span>
                  </div>
                  {pemudaList.length === 0 ? (
                    <p className="text-[10px] text-slate-400 italic">Belum ada data pembayar</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {pemudaList.map((item) => (
                        <span key={item.id} className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-900 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-emerald-200/80">
                          {item.name}
                          <button
                            onClick={() => handleRemovePaidMember(item.id)}
                            className="text-rose-400 hover:text-rose-600 cursor-pointer transition-colors"
                            title="Hapus Nama"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-white/90 rounded-xl p-3 border border-teal-100 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-[11px] font-extrabold text-teal-900 border-b border-teal-50 pb-1.5">
                    <span>Seksi Remaja</span>
                    <span className="bg-teal-100 text-teal-800 text-[10px] px-2 py-0.5 rounded-full font-extrabold">
                      {remajaList.length} Lunas
                    </span>
                  </div>
                  {remajaList.length === 0 ? (
                    <p className="text-[10px] text-slate-400 italic">Belum ada data pembayar</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {remajaList.map((item) => (
                        <span key={item.id} className="inline-flex items-center gap-1.5 bg-teal-50 text-teal-900 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-teal-200/80">
                          {item.name}
                          <button
                            onClick={() => handleRemovePaidMember(item.id)}
                            className="text-rose-400 hover:text-rose-600 cursor-pointer transition-colors"
                            title="Hapus Nama"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* INFORMASI GEREJA & TOMBOL KELUAR */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs divide-y divide-slate-100 text-xs font-medium text-slate-700">
              <div className="p-3.5 flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-600" /> Gereja
                </span>
                <span className="font-bold text-slate-900">GKPI Immanuel</span>
              </div>
              <div className="p-3.5 flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" /> Resort
                </span>
                <span className="font-bold text-slate-900">Tanjung Mulia - Medan</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs py-3 rounded-xl transition-all cursor-pointer"
            >
              Keluar dari Sesi
            </button>
          </div>
        )}
      </main>

      {/* BOTTOM NAVIGATION BAR */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-40 py-2 px-4">
        <div className="max-w-md mx-auto flex items-center justify-around">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors cursor-pointer ${activeTab === 'home' ? 'text-blue-600 font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px]">Beranda</span>
          </button>

          <button
            onClick={() => setActiveTab('schedule')}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors cursor-pointer ${activeTab === 'schedule' ? 'text-blue-600 font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
          >
            <Calendar className="w-5 h-5" />
            <span className="text-[10px]">Jadwal</span>
          </button>

          <button
            onClick={() => setActiveTab('roles')}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors cursor-pointer ${activeTab === 'roles' ? 'text-blue-600 font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px]">Kegiatan</span>
          </button>

          <button
            onClick={handleAccountTabClick}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors cursor-pointer ${activeTab === 'account' ? 'text-blue-600 font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px]">Akun</span>
          </button>
        </div>
      </nav>

      {/* MODAL LOGIN */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl relative border border-slate-100 space-y-4">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto p-1.5 shadow-md border border-slate-100">
                <img src={logo} alt="Logo GKPI" className="w-full h-full object-contain" />
              </div>
              <h3 className="font-extrabold text-base text-slate-900 uppercase tracking-wide">
                Login Anggota Pemuda
              </h3>
              <p className="text-xs text-slate-500">
                Masukkan kredensial resmi pemuda untuk mengakses halaman administrasi.
              </p>
            </div>

            {loginError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Username</label>
                <input
                  type="text"
                  required
                  placeholder="Masukkan username"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="Masukkan password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-sky-400 hover:from-blue-700 hover:to-sky-500 text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 mt-2 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Masuk & Buka Akses</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* POPUP NOTIFIKASI DINAMIS */}
      {!isLoading && showNotice && nextSchedule && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl text-center space-y-4 relative border border-slate-100">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
              <Bell className="w-6 h-6 animate-bounce" />
            </div>

            <div>
              <span className="inline-block bg-blue-50 text-blue-700 text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider mb-1">
                {daysRemaining === 0 ? 'Hari Ini' : `${daysRemaining} Hari Lagi`}
              </span>
              <h3 className="font-extrabold text-base text-slate-900 uppercase tracking-wide">
                Pemberitahuan Latihan
              </h3>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 text-left space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-bold text-blue-600">{nextSchedule.day}</span>
                <span className="text-slate-500 font-semibold">{nextSchedule.time}</span>
              </div>
              <p className="font-bold text-slate-800">{nextSchedule.date}</p>
              <p className="text-slate-600 flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-blue-600" /> {nextSchedule.activity}
              </p>
            </div>

            <button
              onClick={handleCloseScheduleNotice}
              className="w-full bg-gradient-to-r from-blue-600 to-sky-400 hover:from-blue-700 hover:to-sky-500 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md shadow-blue-500/20 cursor-pointer"
            >
              Konfirmasi Kehadiran
            </button>
          </div>
        </div>
      )}

      {/* MODAL DATA UANG NATAL (LIST YANG SUDAH LUNAS) */}
      {showUangNatalModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all">
          <div className="bg-gradient-to-br from-emerald-50/95 to-teal-50/95 backdrop-blur-xl w-full max-w-sm rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden border border-white/60 text-slate-800 flex flex-col max-h-[85vh]">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-500 backdrop-blur-md text-white p-4 flex items-center justify-between shrink-0 border-b border-white/20">
              <div className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-emerald-100" />
                <h3 className="font-extrabold text-sm uppercase tracking-wide text-white">
                  Data Pelunasan Iuran Natal
                </h3>
              </div>
              <button
                onClick={() => setShowUangNatalModal(false)}
                className="p-1.5 rounded-full bg-white/20 text-white hover:bg-white/30 backdrop-blur-md cursor-pointer transition-colors border border-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-4 bg-transparent">
              {/* Seksi Pemuda */}
              <div className="space-y-3 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-emerald-100 shadow-xs">
                <div className="flex items-center justify-between border-b border-emerald-200/60 pb-2">
                  <div>
                    <h4 className="font-extrabold text-xs text-emerald-950 uppercase">Seksi Pemuda/i</h4>
                    <p className="text-[10px] text-emerald-700 font-bold">Nominal: Rp 60.000</p>
                  </div>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2.5 py-1 rounded-full border border-emerald-200">
                    {pemudaList.length} Orang
                  </span>
                </div>
                {pemudaList.length === 0 ? (
                  <p className="text-[11px] text-slate-400 italic text-center">Belum ada data pelunasan</p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {pemudaList.map((item) => (
                      <div key={item.id} className="bg-white/95 border border-emerald-100 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 flex items-center gap-2 shadow-2xs hover:border-emerald-300 transition-all">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="truncate">{item.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Seksi Remaja */}
              <div className="space-y-3 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-teal-100 shadow-xs">
                <div className="flex items-center justify-between border-b border-teal-200/60 pb-2">
                  <div>
                    <h4 className="font-extrabold text-xs text-teal-950 uppercase">Seksi Remaja</h4>
                    <p className="text-[10px] text-teal-700 font-bold">Nominal: Rp 40.000</p>
                  </div>
                  <span className="text-[10px] bg-teal-100 text-teal-800 font-extrabold px-2.5 py-1 rounded-full border border-teal-200">
                    {remajaList.length} Orang
                  </span>
                </div>
                {remajaList.length === 0 ? (
                  <p className="text-[11px] text-slate-400 italic text-center">Belum ada data pelunasan</p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {remajaList.map((item) => (
                      <div key={item.id} className="bg-white/95 border border-teal-100 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 flex items-center gap-2 shadow-2xs hover:border-teal-300 transition-all">
                        <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                        <span className="truncate">{item.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-3.5 bg-white/70 backdrop-blur-md border-t border-emerald-100 shrink-0 text-right">
              <button
                onClick={() => setShowUangNatalModal(false)}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-extrabold px-5 py-3 rounded-xl text-xs cursor-pointer transition-all shadow-md shadow-emerald-600/20"
              >
                Tutup Jendela
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DETAIL KONSUMSI */}
      {selectedSchedule && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-sm rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden border border-slate-200 text-slate-800">
            <div className="bg-gradient-to-r from-blue-600 to-sky-500 text-white p-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-sky-200 uppercase">
                  {selectedSchedule.day} &bull; {selectedSchedule.time}
                </span>
                <h3 className="font-extrabold text-sm text-white">
                  {selectedSchedule.date}
                </h3>
              </div>
              <button
                onClick={() => setSelectedSchedule(null)}
                className="p-1.5 rounded-full bg-white/20 text-white hover:bg-white/30 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 text-xs">
              {selectedSchedule.hasSpecialSnack ? (
                <div className="bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-200 rounded-2xl p-4 text-center space-y-2">
                  <Sparkles className="w-6 h-6 text-blue-600 mx-auto" />
                  <h4 className="font-bold text-blue-950 text-sm uppercase tracking-wide">
                    Konsumsi Khusus
                  </h4>
                  <div className="bg-white border border-blue-200 rounded-xl p-2.5 font-bold text-blue-800 shadow-2xs">
                    MAKAN ROTI & MINUM BANDREK
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-3 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> Disediakan oleh Panitia
                  </span>
                </div>
              ) : (
                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-center space-y-2">
                  <Droplets className="w-6 h-6 text-blue-600 mx-auto" />
                  <h4 className="font-bold text-blue-900 text-sm uppercase tracking-wide">
                    Air Mineral Clean Q
                  </h4>
                  <p className="text-slate-600 text-[11px]">
                    {selectedSchedule.snackNote}
                  </p>
                </div>
              )}
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-100 text-right">
              <button
                onClick={() => setSelectedSchedule(null)}
                className="bg-slate-900 text-white font-bold px-5 py-2 rounded-xl text-xs cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}