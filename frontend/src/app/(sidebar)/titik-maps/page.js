"use client";
import React, { useEffect, useState } from "react";
import { ExternalLink, Heart, MessageCircle, Play, Share2 } from "lucide-react";

const issuePointsData = [
  {
    id: "iss-1",
    title: "Sumur Warga Jatinangor Tercemar Solar",
    description: "Heboh sumur warga di Dusun Batu Rumpil, Desa Cisempur mengeluarkan air mirip solar dan berbau menyengat.",
    issue: "Pencemaran BBM",
    severity: "critical",
    source: "Sumur Warga Jatinangor Tercemar Solar",
    sourceUrl: "https://www.merdeka.com/jabar/heboh-sumur-warga-di-jatinangor-sumedang-tercemar-solar-begini-faktanya.html",
  },
  {
    id: "iss-2",
    title: "Sungai Citatih Tercemar Limbah Domestik",
    description: "Air sungai di Jatinangor ini tercemar limbah domestik dan sedimentasi, menyebabkan kekeruhan dan bau tidak sedap.",
    issue: "Pencemaran Sungai",
    severity: "critical",
    source: "Sungai Citatih Tercemar Limbah Domestik",
    sourceUrl: "https://www.tiktok.com/search?q=sungai citatih jatinangor air",
  },
  {
    id: "iss-3",
    title: "Drainase Jalur Utama Kampus Tersumbat",
    description: "Sumbatan sampah di drainase menyebabkan genangan air dan potensi kontaminasi saat hujan deras.",
    issue: "Genangan Air",
    severity: "warning",
    source: "Drainase Jalur Utama Kampus Tersumbat",
    sourceUrl: "https://www.tiktok.com/search?q=drainase jatinangor tersumbat",
  },
  {
    id: "iss-4",
    title: "Krisis Air Bersih di Permukiman Padat",
    description: "Permasalahan distribusi air di permukiman padat Jatinangor membuat warga bergantung pada air isi ulang.",
    issue: "Akses Air Bersih",
    severity: "info",
    source: "Krisis Air Bersih di Permukiman Padat",
    sourceUrl: "https://www.tiktok.com/search?q=akses air bersih jatinangor",
  },
  {
    id: "iss-5",
    title: "Limbah Pabrik di Sungai Cikeruh",
    description: "Warga melaporkan aliran sungai Cikeruh berubah warna menjadi hitam pekat diduga akibat pembuangan limbah industri.",
    issue: "Limbah Industri",
    severity: "critical",
    source: "Limbah Sungai Cikeruh",
    sourceUrl: "https://www.tiktok.com/search?q=limbah sungai cikeruh jatinangor",
  },
  {
    id: "iss-6",
    title: "Kekeringan di Desa Hegarmanah",
    description: "Sejumlah sumur warga di Desa Hegarmanah mulai mengering saat musim kemarau panjang tahun ini.",
    issue: "Kekeringan",
    severity: "warning",
    source: "Hegarmanah Kekeringan",
    sourceUrl: "https://www.tiktok.com/search?q=kekeringan jatinangor",
  },
  {
    id: "iss-7",
    title: "Pencemaran Air di Dekat Area Kost",
    description: "Mahasiswa mengeluhkan air kost yang berbau besi dan berwarna kekuningan di area sekitar Sayang.",
    issue: "Kualitas Air Kost",
    severity: "warning",
    source: "Air Kost Jatinangor",
    sourceUrl: "https://www.tiktok.com/search?q=air kost jatinangor keruh",
  },
  {
    id: "iss-8",
    title: "Banjir Cileles Akibat Drainase Buruk",
    description: "Luapan air dari selokan yang tidak terawat merendam jalanan di wilayah Cileles Jatinangor.",
    issue: "Banjir Genangan",
    severity: "warning",
    source: "Banjir Cileles",
    sourceUrl: "https://www.tiktok.com/search?q=banjir jatinangor cileles",
  },
  {
    id: "iss-9",
    title: "Kandungan E.Coli Tinggi di Air Tanah",
    description: "Hasil penelitian menunjukkan beberapa titik air tanah di pemukiman padat Jatinangor mengandung bakteri E.Coli.",
    issue: "Kontaminasi Bakteri",
    severity: "critical",
    source: "Penelitian Air Jatinangor",
    sourceUrl: "https://www.tiktok.com/search?q=kualitas air tanah jatinangor",
  },
  {
    id: "iss-10",
    title: "Akses Air PDAM Terganggu",
    description: "Gangguan distribusi pipa PDAM menyebabkan aliran air ke rumah warga terhenti selama beberapa hari.",
    issue: "Layanan PDAM",
    severity: "info",
    source: "PDAM Jatinangor",
    sourceUrl: "https://www.tiktok.com/search?q=pdam jatinangor mati",
  },
  {
    id: "iss-11",
    title: "Air Kuning di Wilayah Caringin",
    description: "Warga Caringin mengeluhkan kualitas air tanah yang berubah warna menjadi kekuningan dan meninggalkan endapan.",
    issue: "Kualitas Air",
    severity: "warning",
    source: "Laporan Warga Caringin",
    sourceUrl: "https://www.tiktok.com/search?q=air kuning jatinangor",
  },
  {
    id: "iss-12",
    title: "Sumur Bor Kering di Ciseke",
    description: "Penurunan muka air tanah menyebabkan beberapa sumur bor milik warga di area Ciseke tidak mengeluarkan air.",
    issue: "Kekeringan",
    severity: "critical",
    source: "Info Jatinangor",
    sourceUrl: "https://www.tiktok.com/search?q=kekeringan ciseke jatinangor",
  },
  {
    id: "iss-13",
    title: "Bau Limbah di Depan Gerbang Unpad",
    description: "Aroma tidak sedap tercium dari saluran drainase di depan gerbang utama kampus saat debit air rendah.",
    issue: "Pencemaran Udara/Air",
    severity: "warning",
    source: "Keluhan Mahasiswa",
    sourceUrl: "https://www.tiktok.com/search?q=limbah unpad jatinangor",
  },
  {
    id: "iss-14",
    title: "Sampah Menyumbat Selokan Cipacing",
    description: "Tumpukan sampah domestik menyumbat aliran selokan di wilayah Cipacing, berisiko banjir saat hujan.",
    issue: "Sanitasi Buruk",
    severity: "warning",
    source: "Relawan Lingkungan",
    sourceUrl: "https://www.tiktok.com/search?q=sampah selokan cipacing",
  },
  {
    id: "iss-15",
    title: "Krisis Air Bersih Desa Cileles",
    description: "Warga Desa Cileles terpaksa mengantri bantuan air bersih karena sumber air utama desa tercemar.",
    issue: "Akses Air Bersih",
    severity: "critical",
    source: "Bantuan Air Cileles",
    sourceUrl: "https://www.tiktok.com/search?q=krisis air cileles jatinangor",
  },
  {
    id: "iss-16",
    title: "Pipa Bocor di Jalan Raya Bandung-Sumedang",
    description: "Kebocoran pipa distribusi air menyebabkan genangan di jalan raya dan pemborosan debit air bersih.",
    issue: "Infrastruktur Rusak",
    severity: "info",
    source: "Laporan Jalan Raya",
    sourceUrl: "https://www.tiktok.com/search?q=pipa bocor jatinangor",
  },
  {
    id: "iss-17",
    title: "Kontaminasi Air Sungai Desa Sayang",
    description: "Aktivitas pembuangan limbah rumah tangga langsung ke sungai memperburuk kualitas air di Desa Sayang.",
    issue: "Pencemaran Sungai",
    severity: "critical",
    source: "Warga Desa Sayang",
    sourceUrl: "https://www.tiktok.com/search?q=pencemaran sungai desa sayang",
  },
  {
    id: "iss-18",
    title: "Air PDAM Berpasir di Sukawening",
    description: "Pelanggan PDAM di Sukawening mengeluhkan air yang keluar dari keran mengandung pasir dan keruh.",
    issue: "Layanan PDAM",
    severity: "warning",
    source: "Komplain Pelanggan",
    sourceUrl: "https://www.tiktok.com/search?q=pdam jatinangor keruh",
  },
  {
    id: "iss-19",
    title: "Genangan Air di Area Parkir Kampus",
    description: "Drainase yang tidak memadai di area parkir menyebabkan genangan setinggi mata kaki setiap hujan deras.",
    issue: "Genangan Air",
    severity: "info",
    source: "Info Kampus",
    sourceUrl: "https://www.tiktok.com/search?q=banjir kampus jatinangor",
  },
  {
    id: "iss-20",
    title: "Penurunan Debit Mata Air Gunung Geulis",
    description: "Debit mata air dari Gunung Geulis yang menjadi sumber air warga sekitar terus menurun secara drastis.",
    issue: "Sumber Air Berkurang",
    severity: "critical",
    source: "Kelompok Tani Jatinangor",
    sourceUrl: "https://www.tiktok.com/search?q=mata air gunung geulis",
  }
];

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3006";
const TIKTOK_QUERY = "jatinangor air bersih kualitas air pencemaran limbah";
const TIKTOK_REFRESH_INTERVAL = 5 * 60 * 1000;
const MAX_LIVE_TIKTOK = 12;

// Same status vocabulary as the Reports and Dashboard pages.
const severityStyles = {
  critical: { label: "Kritis", border: "border-red-200", bg: "bg-red-50", text: "text-red-700", dot: "bg-red-500", accent: "border-l-red-500" },
  warning: { label: "Perlu Dipantau", border: "border-amber-200", bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500", accent: "border-l-amber-500" },
  info: { label: "Info", border: "border-sky-200", bg: "bg-sky-50", text: "text-sky-700", dot: "bg-sky-500", accent: "border-l-sky-500" },
};

const createStableTikTokId = (value = "") => {
  const text = String(value || "tiktok");
  let hash = 0;

  for (let index = 0; index < text.length; index += 1) {
    hash = (hash << 5) - hash + text.charCodeAt(index);
    hash |= 0;
  }

  return Math.abs(hash).toString(36);
};

const formatDateTime = (value) => {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatCount = (value) => Number(value || 0).toLocaleString("id-ID");

const mapTikTokItemToPoint = (item) => {
  const uniqueValue = item.sourceUrl || `${item.title}-${item.source}-${item.publishedAt}`;
  const id = `tiktok-${createStableTikTokId(uniqueValue)}`;

  return {
    id,
    title: item.title || "Video TikTok Jatinangor",
    description:
      item.description ||
      "Unggahan TikTok terkait isu air, lingkungan, atau layanan publik di sekitar Jatinangor.",
    issue: item.issue || "TikTok",
    severity: item.severity || "info",
    source: item.source,
    sourceUrl: item.sourceUrl,
    videoUrl: item.videoUrl,
    cover: item.cover,
    publishedAt: item.publishedAt,
    stats: item.stats || {},
    comments: Array.isArray(item.comments) ? item.comments : [],
    isLiveTikTok: true,
  };
};

const mergeLiveTikTokItems = (currentItems, incomingItems) => {
  const knownKeys = new Set(
    currentItems.map((item) => item.sourceUrl || item.id || item.title)
  );
  const newItems = incomingItems.filter((item) => {
    const key = item.sourceUrl || item.id || item.title;
    if (!key || knownKeys.has(key)) return false;

    knownKeys.add(key);
    return true;
  });

  return [...newItems, ...currentItems].slice(0, MAX_LIVE_TIKTOK);
};

const SeverityPill = ({ severity }) => {
  const style = severityStyles[severity] || severityStyles.info;
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${style.border} ${style.bg} ${style.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  );
};

const ReportCard = ({ item }) => {
  const style = severityStyles[item.severity] || severityStyles.info;
  const isTikTok = Boolean(item.isLiveTikTok);
  const stats = item.stats || {};
  const comments = item.comments || [];

  return (
    <article className={`flex flex-col gap-3 rounded-lg border border-sky-100 border-l-4 ${style.accent} bg-white p-5 shadow-sm shadow-sky-100/70`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <SeverityPill severity={item.severity} />
          {isTikTok ? (
            <span className="rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-xs font-bold text-pink-700">TikTok</span>
          ) : null}
        </div>
        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{item.issue}</span>
      </div>

      <h3 className="text-lg font-bold leading-snug text-slate-900">{item.title}</h3>
      <p className={`text-sm leading-relaxed text-slate-600 ${isTikTok ? "line-clamp-3" : ""}`}>{item.description}</p>

      {isTikTok && item.videoUrl ? (
        <video
          controls
          playsInline
          preload="metadata"
          poster={item.cover || undefined}
          className="aspect-[9/16] max-h-[420px] w-full rounded-lg bg-black object-contain"
          src={item.videoUrl}
        />
      ) : null}

      {isTikTok ? (
        <div className="flex flex-wrap gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1"><Play size={14} />{formatCount(stats.playCount)}</span>
          <span className="inline-flex items-center gap-1"><Heart size={14} />{formatCount(stats.likeCount)}</span>
          <span className="inline-flex items-center gap-1"><MessageCircle size={14} />{formatCount(stats.commentCount)}</span>
          <span className="inline-flex items-center gap-1"><Share2 size={14} />{formatCount(stats.shareCount)}</span>
        </div>
      ) : null}

      {isTikTok && comments.length ? (
        <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs text-slate-600">
          <p className="mb-1 font-bold text-slate-700">Komentar</p>
          {comments.slice(0, 2).map((comment, index) => (
            <p key={index}>&ldquo;{comment.text}&rdquo;</p>
          ))}
        </div>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-slate-400">
        <span>{formatDateTime(item.publishedAt) || ""}</span>
        {item.sourceUrl ? (
          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-[70%] items-center gap-1 font-semibold text-sky-700 hover:text-sky-900"
          >
            <span className="truncate">{item.source || "Sumber"}</span>
            <ExternalLink size={12} className="shrink-0" />
          </a>
        ) : null}
      </div>
    </article>
  );
};

const PeopleReportsPage = () => {
  const [liveTikTok, setLiveTikTok] = useState([]);
  const [tiktokScrapedAt, setTikTokScrapedAt] = useState(null);
  const [tiktokError, setTikTokError] = useState(null);
  const [isTikTokLoading, setIsTikTokLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const fetchLatestTikTok = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/data/tiktok-points?q=${encodeURIComponent(TIKTOK_QUERY)}`,
          { cache: "no-store" }
        );
        if (!response.ok) throw new Error(`Server merespons ${response.status}.`);

        const payload = await response.json();
        const nextTikTokItems = Array.isArray(payload.items)
          ? payload.items.map(mapTikTokItemToPoint)
          : [];

        if (!isActive) return;

        setLiveTikTok((currentItems) => mergeLiveTikTokItems(currentItems, nextTikTokItems));
        setTikTokScrapedAt(payload.updatedAt || null);
        setTikTokError(null);
      } catch (err) {
        if (isActive) setTikTokError(err?.message || "Gagal memuat data TikTok.");
      } finally {
        if (isActive) setIsTikTokLoading(false);
      }
    };

    fetchLatestTikTok();
    const intervalId = window.setInterval(fetchLatestTikTok, TIKTOK_REFRESH_INTERVAL);

    return () => {
      isActive = false;
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="min-h-full w-full overflow-x-hidden bg-[#F3FAFF] px-4 py-5 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1 pb-7">
        <h1 className="text-3xl font-black leading-tight text-slate-950 xl:text-4xl">People Reports</h1>
        <p className="text-slate-500 text-sm">
          Laporan isu air dan lingkungan di sekitar Jatinangor, dari berita dan postingan TikTok.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sky-700">
            {issuePointsData.length} laporan berita
          </span>
          <span className="rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-pink-700">
            {liveTikTok.length} postingan TikTok
          </span>
          {tiktokScrapedAt ? (
            <span className="text-slate-400">Scrape TikTok terakhir {formatDateTime(tiktokScrapedAt)}</span>
          ) : null}
        </div>
      </div>

      <section className="mb-8 w-full rounded-lg border border-sky-100 bg-white p-5 shadow-sm shadow-sky-100/70">
        <div className="mb-4 flex flex-col gap-1">
          <h2 className="text-slate-900 text-2xl font-bold">Postingan TikTok</h2>
          <p className="text-slate-500 text-sm">Hasil scrape TikTok terbaru tentang air dan lingkungan di Jatinangor.</p>
        </div>

        {tiktokError ? <p className="mb-4 text-sm text-red-600">Data TikTok tidak bisa dimuat: {tiktokError}</p> : null}

        {!isTikTokLoading && !liveTikTok.length && !tiktokError ? (
          <p className="text-sm text-slate-500">
            Belum ada postingan TikTok tersimpan. Jalankan <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">npm run scrape:tiktok</code> di folder backend.
          </p>
        ) : null}

        {liveTikTok.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {liveTikTok.map((post, index) => (
              <ReportCard key={`${post.id}-${index}`} item={post} />
            ))}
          </div>
        ) : null}
      </section>

      <section className="w-full rounded-lg border border-sky-100 bg-white p-5 shadow-sm shadow-sky-100/70">
        <div className="mb-4 flex flex-col gap-1">
          <h2 className="text-slate-900 text-2xl font-bold">Laporan Isu Air</h2>
          <p className="text-slate-500 text-sm">Kumpulan laporan isu air di Jatinangor dari sumber berita dan laporan warga.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {issuePointsData.map((report) => (
            <ReportCard key={report.id} item={report} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default PeopleReportsPage;
