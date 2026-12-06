import React, { useState, useEffect } from 'react';
import logo from "../src/assets/Logo.png";
import AttendancePage from './assets/pages/AttendancePage';
import { supabase } from './supabaseClient';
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
  Plus,
  Trash2,
  Loader2,
  Image as ImageIcon,
  ChevronRight,
  Star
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
  },{
    id: 23,
    day: 'Jumat',
    date: '04 Desember 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },
  {
    id: 24,
    day: 'Minggu',
    date: '06 Desember 2026',
    time: '14.00 Siang',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  }, {
    id: 25,
    day: 'Selasa',
    date: '08 Desember 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  }, {
    id: 26,
    day: 'Rabu',
    date: '09 Desember 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Kegiatan Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  }, {
    id: 27,
    day: 'Kamis',
    date: '10 Desember 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Koor Natal',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  },{
    id: 28,
    day: 'Jumat',
    date: '11 Desember 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Latihan Gabungan',
    hasSpecialSnack: false,
    snackTitle: 'Air Mineral (Clean Q)',
    snackNote: 'Air Mineral Clean Q Disediakan Panitia'
  }
  ,{
    id: 29,
    day: 'Selasa',
    date: '15 Desember 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'Pra JR',
    hasSpecialSnack: true,
    snackTitle: 'Makan Roti & Minum Bandrek,Kopi',
    snackNote: 'Makan Roti & Minum Bandrek dan Lainnya Ditanggung Gereja'
  }
  ,{
    id: 30,
    day: 'Kamis',
    date: '17 Desember 2026',
    time: '19.00 Malam',
    location: 'Gereja GKPI Immanuel',
    activity: 'JR Bersih',
    hasSpecialSnack: true,
    snackTitle: 'Makan Roti & Minum Bandrek,Kopi',
    snackNote: 'Makan Roti & Minum Bandrek dan Lainnya Ditanggung Gereja'
  }
];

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
    members: ['Martin', 'Lia Pakpahan', 'Natasya', 'Lia', 'Doli', 'Lina', 'Misel']
  },
  {
    title: 'VOCAL SOLO Penciptaan',
    members: ['Keti']
  },
  {
    title: 'FRAGMEN MANUSIA JATUH DALAM DOSA',
    members: ['Roni', 'Kriston', 'Martin', 'Timoti', 'Tasya', 'Lia Sianturi', 'Ester']
  },
  {
    title: 'VOCAL SOLO Fragmen Manusia Jatuh dalam Dosa',
    members: ['Amanda Panjaitan']
  },
  {
    title: 'VOCAL SOLO Janji Keselamatan',
    members: ['Annisa Simanungkalit']
  },
  {
    title: 'Janji Keselamatan',
    members: ['Roni', 'Axsel', 'Cia', 'Timoti', 'Juli', 'Ester', 'Boy']
  },
  {
    title: 'Liturgi Kelahiran',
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

      gain.gain.setValueAtTime(0.12, startTime);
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

// LOADER ELEGAN: PECAHAN LOGO MENYATU TANPA PERSENTASE (#0C44D3 -> #00E1FF)
const GKPILoader = ({ isExiting }) => {
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    const assembleTimer = setTimeout(() => {
      setAssembled(true);
    }, 180);
    return () => clearTimeout(assembleTimer);
  }, []);

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #061b59 0%, #0C44D3 52%, #00E1FF 100%)'
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-white transition-all duration-700 ease-out ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Soft Ambient Light Orbs */}
      <div
        style={{ backgroundColor: '#00E1FF' }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 opacity-25 rounded-full blur-[100px] pointer-events-none"
      ></div>
      <div
        style={{ backgroundColor: '#0C44D3' }}
        className="absolute bottom-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-72 h-72 opacity-40 rounded-full blur-[90px] pointer-events-none"
      ></div>

      <div className="relative flex flex-col items-center max-w-xs w-full text-center space-y-7 z-10">
        {/* Shattered-to-Whole Logo Stage */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Halo Glow saat Logo Menyatu */}
          <div
            className={`absolute inset-0 rounded-full bg-white/30 blur-xl transition-all duration-1000 ease-out ${
              assembled ? 'scale-110 opacity-90' : 'scale-50 opacity-0'
            }`}
          ></div>

          {/* Wadah Kaca Lingkaran Putih */}
          <div
            className={`relative w-28 h-28 rounded-full bg-white/95 backdrop-blur-md shadow-[0_12px_40px_rgba(12,68,211,0.45)] border-2 border-white flex items-center justify-center overflow-visible transition-transform duration-1000 ease-out ${
              assembled ? 'scale-100' : 'scale-90'
            }`}
          >
            <div className="relative w-20 h-20">
              {/* Pecahan 1: Kiri Atas */}
              <img
                src={logo}
                alt=""
                style={{
                  clipPath: 'polygon(0 0, 50% 0, 50% 50%, 0 50%)',
                  transform: assembled
                    ? 'translate(0px, 0px) rotate(0deg) scale(1)'
                    : 'translate(-28px, -28px) rotate(-22deg) scale(0.8)',
                  opacity: assembled ? 1 : 0.25
                }}
                className="absolute inset-0 w-full h-full object-contain transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />

              {/* Pecahan 2: Kanan Atas */}
              <img
                src={logo}
                alt=""
                style={{
                  clipPath: 'polygon(50% 0, 100% 0, 100% 50%, 50% 50%)',
                  transform: assembled
                    ? 'translate(0px, 0px) rotate(0deg) scale(1)'
                    : 'translate(28px, -28px) rotate(22deg) scale(0.8)',
                  opacity: assembled ? 1 : 0.25
                }}
                className="absolute inset-0 w-full h-full object-contain transition-all duration-1000 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />

              {/* Pecahan 3: Kiri Bawah */}
              <img
                src={logo}
                alt=""
                style={{
                  clipPath: 'polygon(0 50%, 50% 50%, 50% 100%, 0 100%)',
                  transform: assembled
                    ? 'translate(0px, 0px) rotate(0deg) scale(1)'
                    : 'translate(-28px, 28px) rotate(22deg) scale(0.8)',
                  opacity: assembled ? 1 : 0.25
                }}
                className="absolute inset-0 w-full h-full object-contain transition-all duration-1000 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />

              {/* Pecahan 4: Kanan Bawah */}
              <img
                src={logo}
                alt="Logo GKPI Immanuel"
                style={{
                  clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)',
                  transform: assembled
                    ? 'translate(0px, 0px) rotate(0deg) scale(1)'
                    : 'translate(28px, 28px) rotate(-22deg) scale(0.8)',
                  opacity: assembled ? 1 : 0.25
                }}
                className="absolute inset-0 w-full h-full object-contain transition-all duration-1000 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
            </div>
          </div>
        </div>

        {/* Typography Bersih & Elegan */}
        <div
          className={`space-y-1.5 transition-all duration-1000 delay-300 ${
            assembled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <h2 className="text-2xl font-extrabold tracking-wider text-white uppercase drop-shadow-xs">
            GKPI IMMANUEL
          </h2>
          <p className="text-xs font-semibold text-cyan-100 tracking-[0.22em] uppercase">
            Resort Tanjung Mulia &bull; Medan
          </p>
        </div>

        {/* Indikator Titik Halus (Bukan Persentase) */}
        <div className="flex items-center justify-center gap-2 pt-1">
          <span className="w-2 h-2 rounded-full bg-white/90 animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-2 h-2 rounded-full bg-cyan-200 animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-2 h-2 rounded-full bg-white/90 animate-bounce"></span>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isExitingLoader, setIsExitingLoader] = useState(false);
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
    link.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes fadeSlideUp {
        from { opacity: 0; transform: translateY(14px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes modalGlassPop {
        0% { opacity: 0; transform: scale(0.92) translateY(16px); }
        100% { opacity: 1; transform: scale(1) translateY(0); }
      }
      .animate-fade-up {
        animation: fadeSlideUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .animate-glass-pop {
        animation: modalGlassPop 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .bg-gkpi-gradient {
        background: linear-gradient(135deg, #0C44D3 0%, #00E1FF 100%);
      }
      .bg-gkpi-gradient-soft {
        background: linear-gradient(135deg, rgba(12, 68, 211, 0.08) 0%, rgba(0, 225, 255, 0.12) 100%);
      }
    `;
    document.head.appendChild(style);

    const exitTimer = setTimeout(() => {
      setIsExitingLoader(true);
    }, 1900);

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
    }, 2500);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(timer);
      if (document.head.contains(link)) document.head.removeChild(link);
      if (document.head.contains(style)) document.head.removeChild(style);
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

  const handleRemovePaidMember = async (id) => {
    await supabase.from('uang_natal').delete().eq('id', id);
  };

  const pemudaList = paidList.filter((item) => item.category === 'pemuda');
  const remajaList = paidList.filter((item) => item.category === 'remaja');

  const filteredSchedule = SCHEDULE_DATA.filter((item) => {
    const matchDay = filterDay === 'SEMUA' || item.day.toUpperCase().includes(filterDay);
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
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      className="min-h-screen bg-[#f4f8ff] text-slate-900 flex flex-col justify-between selection:bg-[#0C44D3] selection:text-white pb-24 relative"
    >
      {isLoading && <GKPILoader isExiting={isExitingLoader} />}

      {/* HEADER UTAMA - GLASSMORPHISM */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-blue-100/80 px-4 py-3 transition-all">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center p-1.5 shadow-xs border border-blue-100">
              <img src={logo} alt="Logo GKPI" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-sm font-extrabold text-slate-900 leading-tight uppercase tracking-wide">
                  GKPI IMMANUEL
                </h1>
                <span
                  style={{ backgroundColor: '#00E1FF' }}
                  className="w-2 h-2 rounded-full shadow-[0_0_8px_#00E1FF]"
                ></span>
              </div>
              <p style={{ color: '#0C44D3' }} className="text-[11px] font-bold">
                Resort Tanjung Mulia &bull; Medan
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowNotice(true)}
            className="relative p-2.5 rounded-xl bg-blue-50/80 hover:bg-blue-100/80 active:scale-95 transition-all text-[#0C44D3] cursor-pointer border border-blue-200/60"
            title="Pemberitahuan Latihan"
          >
            <Bell className="w-4 h-4" />
            {nextSchedule && (
              <span
                style={{ backgroundColor: '#00E1FF' }}
                className="absolute top-2 right-2 w-2 h-2 rounded-full ring-2 ring-white animate-pulse"
              ></span>
            )}
          </button>
        </div>
      </header>

      {/* KONTEN UTAMA */}
      <main className="max-w-md mx-auto px-4 pt-5 w-full flex-1">
        {/* TAB 1: BERANDA */}
        {activeTab === 'home' && (
          <div className="space-y-5 animate-fade-up">
            {/* HERO BANNER - GRADASI #0C44D3 -> #00E1FF */}
            <div className="bg-gkpi-gradient rounded-3xl p-5 text-white shadow-xl shadow-blue-600/20 relative overflow-hidden">
              <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/20 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute -left-8 -bottom-8 w-36 h-36 bg-[#0C44D3]/50 rounded-full blur-2xl pointer-events-none"></div>

              <div className="relative z-10 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-white text-[11px] font-bold border border-white/25">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
                  <span>Shalom, Pemuda-Pemudi</span>
                </div>
                <h2 className="text-xl font-extrabold leading-snug tracking-tight text-white">
                  Jadwal Kegiatan &amp; Latihan Natal 2026
                </h2>
                <p className="text-xs text-blue-50/90 leading-relaxed font-medium">
                  Persiapkan hati dan pelayanan terbaik kita untuk menyambut kelahiran Sang Juruselamat.
                </p>
              </div>
            </div>

            {/* KARTU AGENDA LATIHAN TERDEKAT */}
            {nextSchedule && (
              <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-blue-200/80 shadow-sm overflow-hidden relative group hover:border-[#0C44D3]/50 transition-all">
                <div className="bg-gkpi-gradient-soft px-4 py-2.5 border-b border-blue-100/80 flex items-center justify-between">
                  <span style={{ color: '#0C44D3' }} className="text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Agenda Terdekat
                  </span>
                  <span className="bg-gkpi-gradient text-white text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
                    {daysRemaining === 0 ? 'Hari Ini' : `${daysRemaining} Hari Lagi`}
                  </span>
                </div>

                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <h3 className="font-extrabold text-slate-900 text-sm truncate">
                      {nextSchedule.day}, {nextSchedule.date}
                    </h3>
                    <p style={{ color: '#0C44D3' }} className="text-xs font-bold flex items-center gap-1.5">
                      <Music className="w-3.5 h-3.5 shrink-0 text-cyan-500" />
                      <span className="truncate">{nextSchedule.activity}</span>
                    </p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{nextSchedule.location} &bull; {nextSchedule.time}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedSchedule(nextSchedule)}
                    className="shrink-0 bg-blue-50 hover:bg-gkpi-gradient text-[#0C44D3] hover:text-white font-bold text-[11px] px-3.5 py-2.5 rounded-2xl transition-all flex flex-col items-center justify-center gap-1 cursor-pointer border border-blue-200/70 active:scale-95"
                  >
                    <Utensils className="w-4 h-4" />
                    <span>Konsumsi</span>
                  </button>
                </div>
              </div>
            )}

            {/* MENU AKSES CEPAT */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setActiveTab('schedule')}
                className="bg-white/90 backdrop-blur-md p-3.5 rounded-2xl border border-blue-100 shadow-2xs text-center hover:border-[#0C44D3]/50 hover:-translate-y-0.5 transition-all group cursor-pointer flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0C44D3] flex items-center justify-center mb-2 group-hover:bg-gkpi-gradient group-hover:text-white transition-all">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-xs text-slate-900">Jadwal</h4>
                <p className="text-[10px] text-slate-500 font-medium mt-0.5">22 Sesi</p>
              </button>

              <button
                onClick={() => setActiveTab('roles')}
                className="bg-white/90 backdrop-blur-md p-3.5 rounded-2xl border border-blue-100 shadow-2xs text-center hover:border-[#00E1FF] hover:-translate-y-0.5 transition-all group cursor-pointer flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-2 group-hover:bg-gkpi-gradient group-hover:text-white transition-all">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-xs text-slate-900">Petugas</h4>
                <p className="text-[10px] text-slate-500 font-medium mt-0.5">Liturgi Natal</p>
              </button>

              <button
                onClick={() => setShowUangNatalModal(true)}
                className="bg-white/90 backdrop-blur-md p-3.5 rounded-2xl border border-blue-100 shadow-2xs text-center hover:border-[#0C44D3]/50 hover:-translate-y-0.5 transition-all group cursor-pointer flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-2 group-hover:bg-gkpi-gradient group-hover:text-white transition-all">
                  <Wallet className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-xs text-slate-900">Kas Natal</h4>
                <p style={{ color: '#0C44D3' }} className="text-[10px] font-bold mt-0.5">{paidList.length} Lunas</p>
              </button>
            </div>

            {/* RINGKASAN PEMBAYARAN UANG NATAL */}
            <div
              onClick={() => setShowUangNatalModal(true)}
              className="bg-white/90 backdrop-blur-md rounded-3xl p-4 text-slate-900 shadow-xs cursor-pointer hover:border-[#0C44D3]/50 transition-all relative overflow-hidden group border border-blue-100"
            >
              <div className="flex items-center justify-between mb-3">
                <div style={{ color: '#0C44D3' }} className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#0C44D3] flex items-center justify-center">
                    <Wallet className="w-4 h-4" />
                  </div>
                  <span>Informasi Iuran Natal</span>
                </div>
                <span className="text-[10px] bg-gkpi-gradient text-white px-3 py-1 rounded-full font-bold flex items-center gap-1 uppercase tracking-wider shadow-2xs">
                  Daftar Lunas <ChevronRight className="w-3 h-3" />
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-slate-50/90 px-3.5 py-3 rounded-2xl border border-blue-100/80 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">Pemuda/i</p>
                    <p className="font-extrabold text-sm text-slate-900">Rp 60.000</p>
                  </div>
                  <span className="text-[10px] bg-blue-100 text-[#0C44D3] px-2 py-0.5 rounded-lg font-extrabold">
                    {pemudaList.length} Org
                  </span>
                </div>
                <div className="bg-slate-50/90 px-3.5 py-3 rounded-2xl border border-cyan-100/80 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">Remaja</p>
                    <p className="font-extrabold text-sm text-slate-900">Rp 40.000</p>
                  </div>
                  <span className="text-[10px] bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded-lg font-extrabold">
                    {remajaList.length} Org
                  </span>
                </div>
              </div>
            </div>

            {/* TATA TERTIB & CATATAN PANITIA */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-4 border border-blue-100 shadow-2xs space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-[#0C44D3] fill-[#00E1FF]" /> Ketentuan Latihan
                </h4>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Panitia Natal</span>
              </div>
              <ul className="text-xs text-slate-600 space-y-2 pl-4 list-disc font-medium leading-relaxed">
                <li>Harap hadir <strong className="text-slate-900">10 menit</strong> sebelum jadwal latihan dimulai.</li>
                <li>Air mineral Clean Q disediakan oleh panitia pada setiap sesi latihan.</li>
                <li>Jadwal bertanda khusus menyediakan konsumsi tambahan berupa <strong style={{ color: '#0C44D3' }}>Roti &amp; Bandrek Hangat</strong>.</li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 2: JADWAL LENGKAP */}
        {activeTab === 'schedule' && (
          <div className="space-y-4 animate-fade-up">
            {/* FILTER BAR */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-3.5 border border-blue-100 shadow-xs space-y-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none text-xs font-semibold">
                <span className="text-slate-400 shrink-0 text-[11px] font-bold mr-1 flex items-center gap-1">
                  <Filter className="w-3 h-3 text-[#0C44D3]" /> Hari:
                </span>
                {['SEMUA', 'MINGGU', 'JUMAT', 'SENIN', 'KAMIS', 'SABTU'].map((day) => (
                  <button
                    key={day}
                    onClick={() => setFilterDay(day)}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                      filterDay === day
                        ? 'bg-gkpi-gradient text-white font-bold shadow-xs'
                        : 'text-slate-600 hover:bg-blue-50'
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
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                      filterMonth === m
                        ? 'bg-slate-900 text-white font-bold shadow-xs'
                        : 'text-slate-600 hover:bg-blue-50'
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
                const isSunday = item.day.toUpperCase() === 'MINGGU';
                const isNextUpcoming = nextSchedule && nextSchedule.id === item.id;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl p-4 transition-all flex items-center justify-between gap-3 relative overflow-hidden ${
                      isNextUpcoming
                        ? 'bg-gkpi-gradient text-white shadow-lg shadow-blue-600/20 ring-2 ring-[#00E1FF] ring-offset-2'
                        : 'bg-white/95 text-slate-900 border border-blue-100 shadow-2xs hover:border-[#0C44D3]/40'
                    }`}
                  >
                    {isNextUpcoming && (
                      <span className="absolute top-2.5 right-3 bg-white/20 backdrop-blur-md text-white border border-white/35 font-extrabold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 text-cyan-200" />
                        {daysRemaining === 0 ? 'Hari Ini' : `${daysRemaining} Hari Lagi`}
                      </span>
                    )}

                    <div className="flex items-center gap-3.5 min-w-0 flex-1 pt-1 sm:pt-0">
                      <div
                        className={`px-3 py-2.5 rounded-2xl font-extrabold text-xs uppercase tracking-wider flex flex-col items-center justify-center min-w-[74px] text-center shrink-0 border ${
                          isNextUpcoming
                            ? 'bg-white/20 text-white border-white/30 backdrop-blur-xs'
                            : 'bg-blue-50/80 text-[#0C44D3] border-blue-100'
                        }`}
                      >
                        <span>{item.day.split(' ')[0]}</span>
                        <span
                          className={`text-[10px] font-bold mt-0.5 ${
                            isNextUpcoming ? 'text-cyan-100' : 'text-cyan-600'
                          }`}
                        >
                          {isSunday ? '14.00' : item.day.toUpperCase() === 'JUMAT' ? '18.30' : '19.00'}
                        </span>
                      </div>

                      <div className="space-y-1 min-w-0 flex-1">
                        <div className={`font-extrabold text-xs truncate ${isNextUpcoming ? 'text-white' : 'text-slate-900'}`}>
                          {item.date}
                        </div>
                        <div
                          className={`text-[11px] font-bold flex items-center gap-1.5 truncate ${
                            isNextUpcoming ? 'text-cyan-100' : 'text-[#0C44D3]'
                          }`}
                        >
                          <Music className="w-3 h-3 shrink-0" />
                          <span className="truncate">{item.activity}</span>
                        </div>
                        <div className={`text-[10px] font-medium ${isNextUpcoming ? 'text-blue-100/90' : 'text-slate-400'}`}>
                          {item.time} &bull; {item.location}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedSchedule(item)}
                      className={`font-bold text-[11px] px-3 py-2 rounded-xl uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 cursor-pointer active:scale-95 ${
                        isNextUpcoming
                          ? 'bg-white text-[#0C44D3] hover:bg-blue-50 shadow-xs'
                          : 'bg-slate-100 hover:bg-gkpi-gradient hover:text-white text-slate-700'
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

        {/* TAB 3: KEGIATAN NATAL & TUGAS LITURGI */}
        {activeTab === 'roles' && (
          <div className="space-y-4 animate-fade-up">
            <div className="bg-gkpi-gradient rounded-3xl p-4 text-white shadow-md shadow-blue-600/20">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-cyan-100 uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5 text-white" /> Susunan &amp; Petugas Natal
                </div>
                <h3 className="font-extrabold text-base text-white">Pembagian Tugas Pelayanan</h3>
                <p className="text-[11px] text-blue-50/90 font-medium">
                  Daftar petugas liturgi, fragmen, vokal solo, dan panitia teknis.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {NATAL_ROLES_DATA.map((role, idx) => (
                <div
                  key={idx}
                  className="bg-white/95 rounded-2xl p-4 border border-blue-100 shadow-2xs space-y-3 hover:border-[#0C44D3]/40 transition-colors"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-wide flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-[#0C44D3] shrink-0" />
                      <span>{role.title}</span>
                    </h4>
                    <span className="text-[10px] font-extrabold bg-blue-50 text-[#0C44D3] border border-blue-100 px-2.5 py-0.5 rounded-full shrink-0">
                      {role.members.length} Petugas
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {role.members.map((member, mIdx) => (
                      <div
                        key={mIdx}
                        className="text-xs text-slate-700 font-semibold bg-slate-50/90 px-3 py-2 rounded-xl border border-slate-100 flex items-center gap-2"
                      >
                        <span
                          style={{ background: 'linear-gradient(135deg, #0C44D3, #00E1FF)' }}
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                        ></span>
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
          <div className="space-y-4 animate-fade-up">
            {/* PROFIL HEADER HORIZONTAL */}
            <div className="bg-white/95 rounded-3xl p-4 border border-blue-100 shadow-2xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 bg-blue-50/60 rounded-2xl flex items-center justify-center p-2 shadow-xs border border-blue-100 shrink-0">
                  <img src={logo} alt="Logo GKPI" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">Pemuda GKPI Immanuel</h3>
                  <p className="text-[11px] text-slate-500 font-medium">Sektor Pemuda-Pemudi</p>
                  <span className="inline-flex items-center gap-1 bg-blue-50 text-[#0C44D3] border border-blue-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1">
                    <CheckCircle2 className="w-3 h-3 text-[#0C44D3]" /> Sesi Terautentikasi
                  </span>
                </div>
              </div>
            </div>

            {/* MODUL ADMINISTRASI UTAMA */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gkpi-gradient rounded-3xl p-4 text-white shadow-md shadow-blue-600/20 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-cyan-100 font-bold text-[10px] uppercase tracking-wider">
                    <UserCheck className="w-3.5 h-3.5 text-white" /> Presensi
                  </div>
                  <h4 className="font-extrabold text-xs leading-snug text-white">
                    Sistem Absensi Latihan
                  </h4>
                </div>

                <button
                  onClick={() => setActiveTab('attendance_page')}
                  className="w-full bg-white text-[#0C44D3] hover:bg-blue-50 font-extrabold text-[11px] py-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <span>Buka Absensi</span>
                </button>
              </div>

              <div className="bg-slate-900 rounded-3xl p-4 text-white shadow-md shadow-slate-900/15 flex flex-col justify-between space-y-3 border border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#00E1FF] font-bold text-[10px] uppercase tracking-wider">
                    <ImageIcon className="w-3.5 h-3.5 text-[#00E1FF]" /> Galeri
                  </div>
                  <h4 className="font-extrabold text-xs leading-snug text-white">
                    Dokumentasi Kegiatan
                  </h4>
                </div>

                <a
                  href={REDIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-[11px] py-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <span>Buka Galeri</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* MANAJEMEN PEMBAYARAN UANG NATAL */}
            <div className="bg-white/95 rounded-3xl p-4 border border-blue-100 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gkpi-gradient text-white flex items-center justify-center shadow-2xs">
                    <Wallet className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-wide">
                      Kelola Pembayaran Natal
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium">Pembaruan status pelunasan</p>
                  </div>
                </div>
                <span className="text-[10px] bg-blue-50 text-[#0C44D3] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-blue-200">
                  <span style={{ backgroundColor: '#00E1FF' }} className="w-1.5 h-1.5 rounded-full animate-pulse"></span> Realtime
                </span>
              </div>

              <form onSubmit={handleAddPaidMember} className="space-y-2.5 text-xs">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Masukkan nama anggota..."
                    value={newPaidName}
                    onChange={(e) => setNewPaidName(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0C44D3] bg-slate-50/50 font-semibold text-xs text-slate-800 placeholder-slate-400"
                  />
                  <select
                    value={newPaidCategory}
                    onChange={(e) => setNewPaidCategory(e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0C44D3] font-bold text-xs bg-slate-50/50 text-slate-800 cursor-pointer"
                  >
                    <option value="pemuda">Pemuda/i (Rp 60k)</option>
                    <option value="remaja">Remaja (Rp 40k)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gkpi-gradient hover:opacity-95 text-white font-extrabold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-sm shadow-blue-600/20 cursor-pointer disabled:opacity-50 active:scale-99"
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
                <div className="bg-slate-50/80 rounded-2xl p-3 border border-blue-100/80 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-900 border-b border-slate-200/60 pb-1.5">
                    <span>Seksi Pemuda/i</span>
                    <span className="bg-blue-100 text-[#0C44D3] text-[10px] px-2 py-0.5 rounded-full font-extrabold">
                      {pemudaList.length} Lunas
                    </span>
                  </div>
                  {pemudaList.length === 0 ? (
                    <p className="text-[10px] text-slate-400 italic">Belum ada data pembayar</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {pemudaList.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-1.5 bg-white text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-blue-100 shadow-2xs"
                        >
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

                <div className="bg-slate-50/80 rounded-2xl p-3 border border-cyan-100/80 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-900 border-b border-slate-200/60 pb-1.5">
                    <span>Seksi Remaja</span>
                    <span className="bg-cyan-100 text-cyan-800 text-[10px] px-2 py-0.5 rounded-full font-extrabold">
                      {remajaList.length} Lunas
                    </span>
                  </div>
                  {remajaList.length === 0 ? (
                    <p className="text-[10px] text-slate-400 italic">Belum ada data pembayar</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {remajaList.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-1.5 bg-white text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-cyan-100 shadow-2xs"
                        >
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
            <div className="bg-white/95 rounded-3xl border border-blue-100 shadow-2xs divide-y divide-slate-100 text-xs font-medium text-slate-700">
              <div className="p-3.5 flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0C44D3]" /> Gereja
                </span>
                <span className="font-bold text-slate-900">GKPI Immanuel</span>
              </div>
              <div className="p-3.5 flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cyan-600" /> Resort
                </span>
                <span className="font-bold text-slate-900">Tanjung Mulia - Medan</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/80 font-bold text-xs py-3 rounded-2xl transition-all cursor-pointer"
            >
              Keluar dari Sesi
            </button>
          </div>
        )}
      </main>

      {/* BOTTOM NAVIGATION BAR */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/85 backdrop-blur-xl border-t border-blue-100 z-40 py-2 px-4">
        <div className="max-w-md mx-auto flex items-center justify-around">
          {[
            { id: 'home', icon: Home, label: 'Beranda', onClick: () => setActiveTab('home') },
            { id: 'schedule', icon: Calendar, label: 'Jadwal', onClick: () => setActiveTab('schedule') },
            { id: 'roles', icon: BookOpen, label: 'Kegiatan', onClick: () => setActiveTab('roles') },
            { id: 'account', icon: User, label: 'Akun', onClick: handleAccountTabClick }
          ].map((nav) => {
            const Icon = nav.icon;
            const isActive = activeTab === nav.id;
            return (
              <button
                key={nav.id}
                onClick={nav.onClick}
                className={`flex flex-col items-center gap-1 py-1.5 px-4 rounded-2xl transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gkpi-gradient text-white font-bold shadow-sm shadow-blue-600/20'
                    : 'text-slate-400 hover:text-[#0C44D3]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px]">{nav.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MODAL LOGIN */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white/90 backdrop-blur-2xl w-full max-w-sm rounded-3xl p-6 shadow-2xl relative border border-white space-y-4 animate-glass-pop">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100/80 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto p-2 shadow-sm border border-blue-100">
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200/90 bg-white/80 focus:outline-none focus:border-[#0C44D3] font-medium"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200/90 bg-white/80 focus:outline-none focus:border-[#0C44D3] font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gkpi-gradient hover:opacity-95 text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 mt-2 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Masuk &amp; Buka Akses</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* POPUP NOTIFIKASI DINAMIS - DESAIN GLASSMORPHISM */}
      {!isLoading && showNotice && nextSchedule && (
        <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm animate-glass-pop">
            {/* Ambient Glow Di Belakang Kartu Kaca */}
            <div
              style={{ background: 'linear-gradient(135deg, #0C44D3, #00E1FF)' }}
              className="absolute -inset-1 rounded-[32px] opacity-35 blur-xl pointer-events-none"
            ></div>

            {/* Kartu Utama Glassmorphism */}
            <div className="relative bg-white/80 backdrop-blur-2xl rounded-3xl p-6 shadow-[0_20px_50px_rgba(12,68,211,0.25)] text-center space-y-4 border border-white/90 overflow-hidden">
              {/* Kilau Cahaya Atas */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#00E1FF]/25 rounded-full blur-2xl pointer-events-none"></div>

              <button
                onClick={handleCloseScheduleNotice}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/60 hover:bg-white text-slate-500 hover:text-slate-800 transition-colors cursor-pointer border border-white/80"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-14 h-14 bg-gkpi-gradient text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-blue-600/25 ring-4 ring-white/70">
                <Bell className="w-6 h-6 animate-bounce" />
              </div>

              <div className="space-y-1">
                <span className="inline-block bg-blue-50/90 text-[#0C44D3] border border-blue-200/80 text-[10px] font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
                  {daysRemaining === 0 ? 'Hari Ini' : `${daysRemaining} Hari Lagi`}
                </span>
                <h3 className="font-extrabold text-lg text-slate-900 tracking-tight pt-1">
                  Pengingat Latihan Natal
                </h3>
              </div>

              {/* Kotak Detail Transparan Kaca */}
              <div className="bg-white/65 backdrop-blur-md border border-white/90 rounded-2xl p-4 text-left space-y-2.5 text-xs shadow-2xs">
                <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
                  <span style={{ color: '#0C44D3' }} className="font-extrabold uppercase tracking-wide">
                    {nextSchedule.day}
                  </span>
                  <span className="bg-cyan-50 text-cyan-800 border border-cyan-200/70 px-2.5 py-0.5 rounded-lg font-bold text-[11px]">
                    {nextSchedule.time}
                  </span>
                </div>
                <p className="font-extrabold text-slate-900 text-sm">{nextSchedule.date}</p>
                <div className="space-y-1 pt-0.5">
                  <p className="text-slate-700 flex items-center gap-2 font-semibold">
                    <Music className="w-3.5 h-3.5 text-[#0C44D3] shrink-0" />
                    <span>{nextSchedule.activity}</span>
                  </p>
                  <p className="text-slate-500 flex items-center gap-2 font-medium text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                    <span>{nextSchedule.location}</span>
                  </p>
                </div>
              </div>

              <button
                onClick={handleCloseScheduleNotice}
                className="w-full bg-gkpi-gradient hover:opacity-95 text-white font-extrabold text-xs py-3.5 rounded-2xl transition-all shadow-lg shadow-blue-600/25 cursor-pointer active:scale-98"
              >
                Siap Hadir Latihan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DATA UANG NATAL */}
      {showUangNatalModal && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all">
          <div className="bg-white/90 backdrop-blur-2xl w-full max-w-sm rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden border border-white text-slate-800 flex flex-col max-h-[85vh] animate-glass-pop">
            <div className="bg-gkpi-gradient text-white p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-white" />
                <h3 className="font-extrabold text-sm uppercase tracking-wide text-white">
                  Data Pelunasan Iuran Natal
                </h3>
              </div>
              <button
                onClick={() => setShowUangNatalModal(false)}
                className="p-1.5 rounded-full bg-white/20 text-white hover:bg-white/30 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-4">
              {/* Seksi Pemuda */}
              <div className="space-y-3 bg-white/80 p-4 rounded-2xl border border-blue-100 shadow-2xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900 uppercase">Seksi Pemuda/i</h4>
                    <p style={{ color: '#0C44D3' }} className="text-[10px] font-bold">Nominal: Rp 60.000</p>
                  </div>
                  <span className="text-[10px] bg-blue-100 text-[#0C44D3] font-extrabold px-2.5 py-1 rounded-full">
                    {pemudaList.length} Orang
                  </span>
                </div>
                {pemudaList.length === 0 ? (
                  <p className="text-[11px] text-slate-400 italic text-center">Belum ada data pelunasan</p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {pemudaList.map((item) => (
                      <div
                        key={item.id}
                        className="bg-slate-50/90 border border-blue-100/80 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0C44D3] shrink-0" />
                        <span className="truncate">{item.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Seksi Remaja */}
              <div className="space-y-3 bg-white/80 p-4 rounded-2xl border border-cyan-100 shadow-2xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900 uppercase">Seksi Remaja</h4>
                    <p className="text-[10px] text-cyan-700 font-bold">Nominal: Rp 40.000</p>
                  </div>
                  <span className="text-[10px] bg-cyan-100 text-cyan-800 font-extrabold px-2.5 py-1 rounded-full">
                    {remajaList.length} Orang
                  </span>
                </div>
                {remajaList.length === 0 ? (
                  <p className="text-[11px] text-slate-400 italic text-center">Belum ada data pelunasan</p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {remajaList.map((item) => (
                      <div
                        key={item.id}
                        className="bg-slate-50/90 border border-cyan-100/80 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" />
                        <span className="truncate">{item.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-3.5 bg-white/70 border-t border-slate-100 shrink-0 text-right">
              <button
                onClick={() => setShowUangNatalModal(false)}
                className="w-full bg-gkpi-gradient hover:opacity-95 text-white font-extrabold px-5 py-3 rounded-xl text-xs cursor-pointer transition-all"
              >
                Tutup Jendela
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DETAIL KONSUMSI */}
      {selectedSchedule && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white/90 backdrop-blur-2xl w-full max-w-sm rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden border border-white text-slate-800 animate-glass-pop">
            <div className="bg-gkpi-gradient text-white p-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-cyan-100 uppercase">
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
                <div className="bg-gkpi-gradient-soft border border-blue-200/80 rounded-2xl p-4 text-center space-y-2">
                  <Sparkles className="w-6 h-6 text-[#0C44D3] mx-auto" />
                  <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wide">
                    Konsumsi Khusus
                  </h4>
                  <div className="bg-white/90 border border-blue-200 rounded-xl p-2.5 font-extrabold text-[#0C44D3] shadow-2xs">
                    MAKAN ROTI &amp; MINUM BANDREK
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-cyan-800 bg-cyan-100 px-3 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> Disediakan oleh Panitia
                  </span>
                </div>
              ) : (
                <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-4 text-center space-y-2">
                  <Droplets className="w-6 h-6 text-[#0C44D3] mx-auto" />
                  <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wide">
                    Air Mineral Clean Q
                  </h4>
                  <p className="text-slate-600 text-[11px] font-medium">
                    {selectedSchedule.snackNote}
                  </p>
                </div>
              )}
            </div>

            <div className="p-3 bg-white/60 border-t border-slate-100 text-right">
              <button
                onClick={() => setSelectedSchedule(null)}
                className="bg-gkpi-gradient text-white font-bold px-5 py-2 rounded-xl text-xs cursor-pointer"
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