import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  LabelList
} from "recharts";
import { motion } from "motion/react";
import { Users, MapPin, Activity, Stethoscope, HeartPulse, ArrowRightLeft, FileText, ChevronLeft, LayoutDashboard, ListFilter } from "lucide-react";

// --- Data Preparation ---
const Q1_DATA = [
  { name: "0-5 Hasta", count: 5 },
  { name: "6-15 Hasta", count: 13 },
  { name: "16-25 Hasta", count: 10 },
  { name: "26-40 Hasta", count: 8 },
  { name: "40+ Hasta", count: 13 },
];

const Q2_DATA = [
  { name: "%0-20 (Sevk Eğilimi)", value: 4, color: '#f3f4f6' }, // Açık gri
  { name: "%21-40", value: 11, color: '#d1d5db' }, // Gri
  { name: "%41-60", value: 3, color: '#fca5a5' }, // Açık Kırmızı
  { name: "%61-80", value: 11, color: '#ef4444' }, // Kırmızı
  { name: "%81-100 (Dahiliye)", value: 20, color: '#dc2626' }, // Koyu Kırmızı
];

const Q3_DATA = [
  { name: "%0-20 (Ulaşamıyor)", count: 3 },
  { name: "%21-40", count: 11 },
  { name: "%41-60", count: 11 },
  { name: "%61-80", count: 11 },
  { name: "%81-100 (Ulaşıyor)", count: 13 },
];

const Q4_DATA = [
  { name: "Sıklıkla", count: 6, fill: '#dc2626' },
  { name: "Bazen", count: 17, fill: '#ef4444' },
  { name: "Nadiren", count: 24, fill: '#d1d5db' },
  { name: "Hiçbir zaman", count: 2, fill: '#e5e7eb' },
];

const Q5_DATA = [
  { subject: "%0 - %20 (SUT şartlarını karmaşık buluyorum, bu yüzden reçete etmekten kaçınıyorum.)", count: 15 },
  { subject: "%21 - %40", count: 17 },
  { subject: "%41 - %60 (Kriterleri biliyorum, sadece tam uyumlu vakalarda zahmete girip rapor çıkarıyorum.)", count: 15 },
  { subject: "%61 - %80", count: 1 },
  { subject: "%81 - %100 (Hedef odaklı tedavi için SUT şartlarını tereddütsüz takip ediyor ve öncelikli olarak reçete ediyorum.)", count: 1 },
];

// --- Animasyonlu Sayaç Bileşeni ---
const Counter = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const incrementTime = 20;
    const totalSteps = duration / incrementTime;
    const step = end / totalSteps;

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

// --- Ortak Tooltip Bileşeni ---
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border-l-4 border-red-500 text-sm">
        <p className="font-semibold text-gray-800 mb-1">{label || payload[0]?.payload?.subject}</p>
        <p className="text-gray-600 font-medium">
          Hekim Sayısı: <span className="text-red-600 font-bold text-base">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function App() {
  const [view, setView] = useState<'dashboard' | 'details'>('dashboard');

  return (
    <div className="min-h-screen bg-neutral-50 text-gray-800 font-sans selection:bg-red-200 selection:text-red-900 relative pb-20">
      {/* Header Section */}
      <header className="bg-gradient-to-r from-red-700 to-red-600 text-white py-8 px-6 shadow-md relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-[17px] leading-[30px] font-bold tracking-tight text-red-100/90"
              >
                Akdeniz Bölge Kardio-Pulmoner Grubu
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[29px] md:text-[32px] leading-[34px] md:leading-[1.2] mt-1 font-bold max-w-4xl"
              >
                {view === 'dashboard' ? 'Dahiliye Branşının Hiperlipidemik Hasta Yönetimi ve Tedavi Yaklaşımları Saha Analizi' : 'Anket Soruları ve Katılımcı Yanıt Detayları'}
              </motion.p>
            </div>
            <div className="flex gap-4 md:gap-5 items-center">
              {/* Navigation Buttons - Smaller */}
              <div className="flex bg-white/10 backdrop-blur-md p-1 rounded-lg border border-white/20 mr-1">
                <button
                  onClick={() => setView('dashboard')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-bold transition-all ${
                    view === 'dashboard' ? 'bg-white text-red-600 shadow-sm' : 'text-white hover:bg-white/10'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  Görsel Analiz
                </button>
                <button
                  onClick={() => setView('details')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-bold transition-all ${
                    view === 'details' ? 'bg-white text-red-600 shadow-sm' : 'text-white hover:bg-white/10'
                  }`}
                >
                  <ListFilter className="w-3.5 h-3.5" />
                  Veri Detayı
                </button>
              </div>

              <div className="flex gap-3 md:gap-4 items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-3 border border-white/20 hidden sm:flex"
                >
                  <Users className="w-8 h-8 text-red-200" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs text-red-100 uppercase font-semibold tracking-wider">
                      Toplam Katılımcı
                    </p>
                    <div className="text-3xl font-bold font-mono flex items-baseline gap-1">
                      <Counter end={49} />
                      <span className="text-sm font-sans font-medium text-red-200">HEKİM</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 flex flex-col justify-center border border-white/20 hidden lg:flex"
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-red-200" strokeWidth={1.5} />
                    <p className="text-xs text-red-100 uppercase font-semibold tracking-wider">
                      Kapsam
                    </p>
                  </div>
                  <div className="text-2xl font-bold font-mono mt-1 text-right flex items-baseline justify-end gap-1">
                    <Counter end={8} />
                    <span className="text-sm font-sans font-medium text-red-200">İL</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {view === 'dashboard' ? (
        <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {/* ... existing code for dashboard main content ... */}
        
        {/* Q1: Poliklinik Yoğunluğu */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-50 rounded-lg">
              <Activity className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 leading-tight">
              Poliklinik Hiperlipidemi Hasta Yoğunluğu
            </h2>
          </div>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={Q1_DATA} margin={{ top: 25, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
                <Bar dataKey="count" fill="#dc2626" radius={[4, 4, 0, 0]} animationDuration={1500}>
                  <LabelList dataKey="count" position="top" style={{ fill: '#374151', fontSize: 13, fontWeight: 700 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-gray-600 mt-4 px-3 border-l-4 border-red-500 bg-gray-50 py-2 rounded-r-md">
            Poliklinik rutini yoğun; hekimlerin büyük çoğunluğu haftada <span className="font-semibold text-gray-900">15 ve üzeri</span> hiperlipidemi hastası görüyor.
          </p>
        </motion.div>

        {/* Q2: Dahiliye Takip Oranı */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-50 rounded-lg">
              <Stethoscope className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 leading-tight">
              Dahiliye Bünyesinde Takip Oranı (Sevke Karşı)
            </h2>
          </div>
          <div className="flex-1 flex flex-col justify-center min-h-[280px] mt-2 gap-2">
            <div className="w-full h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={Q2_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius="45%"
                    outerRadius="80%"
                    dataKey="value"
                    animationDuration={1500}
                    stroke="#ffffff"
                    strokeWidth={2}
                    label={false}
                    labelLine={false}
                  >
                    {Q2_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Legend / Kılavuz */}
            <div className="flex flex-wrap flex-row items-center justify-center gap-x-4 gap-y-2 text-[11px] md:text-xs font-medium text-gray-600 px-2 mt-2">
              {Q2_DATA.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full shadow-sm border border-gray-200" style={{ backgroundColor: item.color }}></span>
                  <span className="leading-tight">{item.name} <span className="text-gray-900 font-bold ml-0.5">({item.value})</span></span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-4 px-3 border-l-4 border-red-500 bg-gray-50 py-2 rounded-r-md">
            Hastaların büyük bölümü sevk edilmeyip, doğrudan dahiliye hekimleri tarafından <span className="font-semibold text-gray-900">yoğun bir şekilde</span> izlenmekte.
          </p>
        </motion.div>

        {/* Q3: Hedefe Ulaşma */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-50 rounded-lg">
              <HeartPulse className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 leading-tight">
              Mono Statin ile LDL Hedefine Ulaşma Durumu
            </h2>
          </div>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={Q3_DATA} margin={{ top: 25, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 11 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} animationDuration={1500}>
                  {Q3_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.count >= 10 ? '#b91c1c' : '#d1d5db'} />
                  ))}
                  <LabelList dataKey="count" position="top" style={{ fill: '#374151', fontSize: 13, fontWeight: 700 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-gray-600 mt-4 px-3 border-l-4 border-gray-400 bg-gray-50 py-2 rounded-r-md">
            Mono statin ile LDL hedeflerine ulaşma başarısı <span className="font-semibold text-gray-900">iki uç noktada toplanıyor</span>; ciddi bir kesim kesinlikle hedefe ulaşamıyor.
          </p>
        </motion.div>

        {/* Q4: Kombinasyon Geçiş */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-50 rounded-lg">
              <ArrowRightLeft className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 leading-tight">
              Rosuvastatin + Ezetimib Kombinasyonuna Geçiş Sıklığı
            </h2>
          </div>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={Q4_DATA} margin={{ top: 0, right: 35, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#374151', fontSize: 13, fontWeight: 500 }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} animationDuration={1500}>
                  {Q4_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                  <LabelList dataKey="count" position="right" style={{ fill: '#374151', fontSize: 13, fontWeight: 700 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-gray-600 mt-4 px-3 border-l-4 border-gray-400 bg-gray-50 py-2 rounded-r-md">
            Kombinasyona geçişte çekimserlik hakim; hekimlerin önemli bir tepkisi olarak <span className="font-semibold text-gray-900">en büyük grup (24 hekim) bu geçişi 'Nadiren'</span> yapıyor.
          </p>
        </motion.div>

        {/* Q5: SUT Yaklaşımı */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:col-span-2 h-full"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-50 rounded-lg">
              <FileText className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 leading-tight">
              SUT Şartlarının Kombinasyon Reçetelemeye (Rosalin) Bariyer Etkisi (Isı Haritası)
            </h2>
          </div>
          
          <div className="flex-1 w-full flex flex-col items-center justify-center py-4">
            {/* Heatmap Bar */}
            <div className="w-full h-16 md:h-20 flex rounded-xl overflow-hidden shadow-sm border border-gray-100 gap-[2px]">
              {[
                { subject: "%0 - %20 (SUT şartlarını karmaşık buluyorum, bu yüzden reçete etmekten kaçınıyorum.)", count: 15, percentage: 30.6, color: "bg-[#b91c1c]", textColor: "text-white" },
                { subject: "%21 - %40", count: 17, percentage: 34.7, color: "bg-[#ef4444]", textColor: "text-white" },
                { subject: "%41 - %60 (Kriterleri biliyorum, sadece tam uyumlu vakalarda zahmete girip rapor çıkarıyorum.)", count: 15, percentage: 30.6, color: "bg-[#fca5a5]", textColor: "text-red-900" },
                { subject: "%61 - %80", count: 1, percentage: 2.0, color: "bg-[#e5e7eb]", textColor: "text-gray-700" },
                { subject: "%81 - %100 (Hedef odaklı tedavi için SUT şartlarını tereddütsüz takip ediyor ve öncelikli olarak reçete ediyorum.)", count: 1, percentage: 2.0, color: "bg-[#f8fafc]", textColor: "text-gray-500" },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ width: 0, opacity: 0 }}
                  whileInView={{ width: `${item.percentage}%`, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.2 + idx * 0.15, ease: "easeOut" }}
                  className={`h-full flex flex-col items-center justify-center relative group cursor-pointer ${item.color} ${item.textColor}`}
                >
                  <span className="font-bold text-xl">{item.count}</span>
                  <span className="text-[10px] uppercase font-bold opacity-80 hidden sm:block tracking-wider">Hekim</span>

                  {/* Tooltip */}
                  <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-max px-3 py-2 bg-gray-900 text-white text-xs font-semibold rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-20">
                    {item.subject}: <span className="text-red-400">{item.count} Hekim</span>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-gray-900"></div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Scale Legends */}
            <div className="w-full flex flex-wrap justify-center gap-x-4 gap-y-2 mt-6">
              {[
                { subject: "%0 - %20 (Kaçınıyor)", color: "bg-[#b91c1c]", count: 15 },
                { subject: "%21 - %40", color: "bg-[#ef4444]", count: 17 },
                { subject: "%41 - %60 (Biliyorum)", color: "bg-[#fca5a5]", count: 15 },
                { subject: "%61 - %80", color: "bg-[#e5e7eb]", count: 1 },
                { subject: "%81 - %100 (Uyguluyorum)", color: "bg-[#f8fafc]", count: 1 },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className={`w-3 h-3 rounded shadow-sm border border-gray-200 ${item.color}`}></span>
                  <span className="text-[11px] md:text-xs font-medium text-gray-600">
                    {item.subject} <span className="text-gray-900 font-bold ml-0.5">({item.count})</span>
                  </span>
                </div>
              ))}
            </div>
            
            <div className="w-full mt-6">
              <p className="text-sm md:text-base text-gray-700 border-l-4 border-red-600 pl-4 py-3 bg-red-50/50 rounded-r-xl leading-relaxed shadow-sm">
                SUT geri ödeme koşulları ve raporlama süreçleri, kombinasyon tedavisine geçiş sürecinde <strong className="text-red-700 font-bold">kırılması gereken birincil bariyerdir.</strong> Yukarıdaki ısı haritasında görüldüğü üzere; reçetelemekten kaçınan ve süreci zorlu bulanların blok yoğunluğu (kırmızı tonlar), raporlamayı serbestçe yapanlara (gri tonlar) kıyasla çok daha yüksektir.
              </p>
            </div>
          </div>
        </motion.div>

      </main>
      ) : (
        <main className="max-w-5xl mx-auto p-6 mt-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {[
              {
                id: 1,
                icon: Activity,
                title: "Bir haftalık poliklinik rutininizde lipid profili tetkik edilen ve hiperlipidemi tanısı alan yaklaşık hasta sayısı nedir?",
                data: Q1_DATA,
                total: 49
              },
              {
                id: 2,
                icon: Stethoscope,
                title: "Hiperlipidemi tanısı koyduğunuz hastaların yaklaşık yüzde kaçını kendi bünyenizde takip edip, yüzde kaçını Kardiyoloji branşına sevk ediyorsunuz? (Dahiliye Takip Oranı)",
                data: Q2_DATA.map(d => ({ name: d.name, count: d.value })),
                total: 49
              },
              {
                id: 3,
                icon: HeartPulse,
                title: "Mevcut hiperlipidemi hastalarınızın yaklaşık yüzde kaçında, mono statin tedavisi ile LDL hedeflerine ulaşabiliyorsunuz?",
                data: Q3_DATA,
                total: 49
              },
              {
                id: 4,
                icon: ArrowRightLeft,
                title: "Statin monoterapisi ile hedef değere ulaşılamayan hastalarda, Rosuvastatin + Ezetimib gibi kombinasyonlarına geçiş yapma sıklığınız nedir?",
                data: Q4_DATA,
                total: 49
              },
              {
                id: 5,
                icon: FileText,
                title: "SUT (Geri Ödeme) şartları çerçevesinde, statin + ezetimib kombinasyonlarını (Rosalin gibi) raporlama ve reçete etme konusundaki yaklaşımınız nedir?",
                data: Q5_DATA.map(d => ({ name: d.subject, count: d.count })),
                total: 49
              }
            ].map((q) => (
              <div key={q.id} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-red-50 rounded-xl shrink-0">
                    <q.icon className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 leading-snug pt-1">
                    Soru {q.id}: {q.title}
                  </h3>
                </div>
                <div className="grid gap-3 pl-0 md:pl-16">
                  {q.data.map((item, idx) => {
                    const percentage = Math.round((item.count / q.total) * 100);
                    return (
                      <div key={idx} className="relative group">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm md:text-base font-semibold text-gray-700 tracking-tight">
                            {item.name}
                          </span>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-gray-400 group-hover:text-red-400 transition-colors">%{percentage}</span>
                            <span className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm font-bold min-w-[90px] text-center border border-red-100">
                              {item.count} HEKİM
                            </span>
                          </div>
                        </div>
                        {/* Progress Bar Background */}
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          {/* Progress Bar Fill */}
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${percentage}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.1 }}
                            className={`h-full rounded-full ${percentage > 30 ? 'bg-red-600' : 'bg-red-300'}`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </main>
      )}

      {/* Footer Logo */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none z-50 flex items-center justify-center opacity-90">
        <svg width="120" viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
          <text x="5" y="45" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fontSize="52" letterSpacing="-2">
            <tspan fill="#e30613">neu</tspan>
            <tspan fill="#8c8d8f" dx="-2">tec</tspan>
          </text>
        </svg>
      </div>
    </div>
  );
}
