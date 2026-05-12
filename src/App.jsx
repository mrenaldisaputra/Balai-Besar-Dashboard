import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  AlertTriangle,
  Archive,
  BadgeCheck,
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  Database,
  Download,
  Eye,
  Factory,
  FileText,
  Filter,
  FlaskConical,
  LayoutDashboard,
  Leaf,
  MapPinned,
  Package,
  PackageCheck,
  Palette,
  Printer,
  RefreshCw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Truck,
} from "lucide-react";

const COLORS = {
  forest: "#214833",
  forest2: "#2f6548",
  leaf: "#2f7d32",
  leafSoft: "#e7f4df",
  logoOrange: "#ff542f",
  harvest: "#d6af28",
  harvestSoft: "#fff4bf",
  soil: "#6f4e2f",
  soilSoft: "#eadfd2",
  red: "#c2410c",
  redStrong: "#b91c1c",
  redSoft: "#fee2e2",
  slate: "#64748b",
  ink: "#1d2b1f",
  border: "#d8e1ec",
  surface: "#ffffff",
  bg: "#f3f0e8",
};

const brandColors = [
  {
    name: "Hijau Daun",
    hex: COLORS.forest,
    usage: "Navigasi, heading utama, dan fondasi identitas agrikultur.",
  },
  {
    name: "Oranye Logo",
    hex: COLORS.logoOrange,
    usage: "Aksi utama, sorotan penting, dan pengikat visual dengan logo.",
  },
  {
    name: "Emas Padi",
    hex: COLORS.harvest,
    usage: "Status perhatian, highlight panen, dan penanda capaian.",
  },
  {
    name: "Hijau Produktif",
    hex: COLORS.leaf,
    usage: "Status aman, grafik produksi, dan indikator kinerja positif.",
  },
  {
    name: "Tanah Subur",
    hex: COLORS.soil,
    usage: "Elemen pendukung, label kontekstual, dan variasi grafik.",
  },
  {
    name: "Sekam Terang",
    hex: COLORS.bg,
    usage: "Latar halaman agar dashboard terasa hangat dan tidak klinis.",
  },
];

const brandPrinciples = [
  "Resmi dan operasional: tampilan harus rapi, padat, dan mudah dipindai pimpinan.",
  "Agrikultur modern: gunakan hijau daun, emas padi, tanah, dan aksen logo secara seimbang.",
  "Data lebih penting dari dekorasi: ornamen pertanian hanya dipakai sebagai aksen kecil.",
  "Aksen oranye dipakai hemat supaya logo tetap menjadi jangkar visual.",
];

const productionMonthly = [
  { bulan: "Januari", label: "Jan", target: 285000, realisasi: 322289 },
  { bulan: "Februari", label: "Feb", target: 270000, realisasi: 297167 },
  { bulan: "Maret", label: "Mar", target: 230000, realisasi: 248289 },
  { bulan: "April", label: "Apr", target: 220000, realisasi: 237015 },
  { bulan: "Mei", label: "Mei", target: 270000, realisasi: 295002 },
  { bulan: "Juni", label: "Jun", target: 275000, realisasi: 279258 },
  { bulan: "Juli", label: "Jul", target: 310000, realisasi: 397682 },
  { bulan: "Agustus", label: "Agu", target: 300000, realisasi: 334440 },
  { bulan: "September", label: "Sep", target: 300000, realisasi: 336112 },
  { bulan: "Oktober", label: "Okt", target: 310000, realisasi: 353666 },
  { bulan: "November", label: "Nov", target: 295000, realisasi: 314756 },
  { bulan: "Desember", label: "Des", target: 285000, realisasi: 235903 },
];

const livestockProduction = [
  { jenis: "Sapi Potong", total: 3316346, persentase: 90.82 },
  { jenis: "Sapi Perah", total: 278996, persentase: 7.64 },
  { jenis: "Kambing", total: 55835, persentase: 1.53 },
  { jenis: "SDG", total: 402, persentase: 0.01 },
];

const qcData = [
  {
    indikator: "Ketertampungan Pejantan",
    target: 90.0,
    realisasi: 94.6,
    status: "Baik",
  },
  {
    indikator: "Semen Segar Layak Proses",
    target: 85.0,
    realisasi: 88.6,
    status: "Baik",
  },
  {
    indikator: "Semen Cair Layak Proses",
    target: 80.0,
    realisasi: 88.6,
    status: "Baik",
  },
  {
    indikator: "Semen Beku Layak Edar",
    target: 90.0,
    realisasi: 97.6,
    status: "Sangat Baik",
  },
  {
    indikator: "Straw Layak Pakai",
    target: 90.0,
    realisasi: 95.2,
    status: "Baik",
  },
];

const distributionMonthly = [
  { bulan: "Januari", label: "Jan", distribusi: 68276 },
  { bulan: "Februari", label: "Feb", distribusi: 142922 },
  { bulan: "Maret", label: "Mar", distribusi: 380175 },
  { bulan: "April", label: "Apr", distribusi: 103490 },
  { bulan: "Mei", label: "Mei", distribusi: 70020 },
  { bulan: "Juni", label: "Jun", distribusi: 362921 },
  { bulan: "Juli", label: "Jul", distribusi: 149053 },
  { bulan: "Agustus", label: "Agu", distribusi: 69867 },
  { bulan: "September", label: "Sep", distribusi: 114956 },
  { bulan: "Oktober", label: "Okt", distribusi: 102276 },
  { bulan: "November", label: "Nov", distribusi: 211668 },
  { bulan: "Desember", label: "Des", distribusi: 189349 },
];

const breedDistribution = [
  { bangsa: "Limousin", total_dosis: 298600, nilai_rupiah: 2866560000 },
  { bangsa: "Simental", total_dosis: 297850, nilai_rupiah: 2859360000 },
  { bangsa: "Bali", total_dosis: 94995, nilai_rupiah: 647565000 },
  { bangsa: "Brahman", total_dosis: 46140, nilai_rupiah: 316785000 },
  { bangsa: "PO", total_dosis: 27580, nilai_rupiah: 189730000 },
  { bangsa: "Madura", total_dosis: 22000, nilai_rupiah: 153100000 },
  { bangsa: "Angus", total_dosis: 4725, nilai_rupiah: 32325000 },
  { bangsa: "Aceh", total_dosis: 1000, nilai_rupiah: 7000000 },
  { bangsa: "Wagyu", total_dosis: 1000, nilai_rupiah: 15000000 },
];

const stockData = [
  { bangsa: "Limousin", stok: 980000, stok_minimum: 500000, status: "Aman" },
  { bangsa: "Simental", stok: 920000, stok_minimum: 500000, status: "Aman" },
  { bangsa: "Bali", stok: 620000, stok_minimum: 350000, status: "Aman" },
  { bangsa: "Brahman", stok: 410000, stok_minimum: 300000, status: "Aman" },
  { bangsa: "PO", stok: 260000, stok_minimum: 250000, status: "Perhatian" },
  { bangsa: "Madura", stok: 180000, stok_minimum: 200000, status: "Kritis" },
  { bangsa: "Angus", stok: 135000, stok_minimum: 100000, status: "Aman" },
  { bangsa: "Wagyu", stok: 75000, stok_minimum: 80000, status: "Kritis" },
  { bangsa: "Jersey", stok: 65000, stok_minimum: 50000, status: "Aman" },
  { bangsa: "Kambing PE", stok: 95000, stok_minimum: 75000, status: "Aman" },
];

const regionData = [
  { provinsi: "Jawa Timur", dosis: 285000, status: "Tinggi", x: 275, y: 178 },
  { provinsi: "Jawa Tengah", dosis: 245000, status: "Tinggi", x: 248, y: 180 },
  { provinsi: "Jawa Barat", dosis: 210000, status: "Tinggi", x: 217, y: 177 },
  { provinsi: "Nusa Tenggara Barat", dosis: 165000, status: "Sedang", x: 337, y: 193 },
  { provinsi: "Nusa Tenggara Timur", dosis: 148000, status: "Sedang", x: 430, y: 198 },
  { provinsi: "Sulawesi Selatan", dosis: 135000, status: "Sedang", x: 408, y: 139 },
  { provinsi: "Sumatera Utara", dosis: 125000, status: "Sedang", x: 92, y: 82 },
  { provinsi: "Lampung", dosis: 98000, status: "Sedang", x: 160, y: 155 },
  { provinsi: "Kalimantan Selatan", dosis: 82000, status: "Rendah", x: 310, y: 122 },
  { provinsi: "Bali", dosis: 76000, status: "Rendah", x: 306, y: 188 },
];

const shipmentStatusData = [
  { status: "Diterima", jumlah_pengiriman: 184, dosis: 1520000 },
  { status: "Dalam Perjalanan", jumlah_pengiriman: 24, dosis: 215000 },
  { status: "Diproses", jumlah_pengiriman: 18, dosis: 140000 },
  { status: "Terlambat", jumlah_pengiriman: 5, dosis: 42000 },
  { status: "Dibatalkan", jumlah_pengiriman: 2, dosis: 9000 },
];

const activeShipments = [
  {
    id: "SHP-2024-1228-JTM",
    tujuan: "Dinas Peternakan Jawa Timur",
    dosis: 52000,
    status: "Dalam Perjalanan",
    eta: "31 Des 2024",
  },
  {
    id: "SHP-2024-1229-NTB",
    tujuan: "UPTD NTB",
    dosis: 37500,
    status: "Diproses",
    eta: "02 Jan 2025",
  },
  {
    id: "SHP-2024-1219-MDR",
    tujuan: "Madura Raya",
    dosis: 18000,
    status: "Terlambat",
    eta: "30 Des 2024",
  },
  {
    id: "SHP-2024-1224-LPG",
    tujuan: "Lampung",
    dosis: 26500,
    status: "Diterima",
    eta: "29 Des 2024",
  },
];

const batchData = [
  {
    batch_id: "BBIB-2024-07-LIM-001",
    tanggal_produksi: "2024-07-12",
    bangsa: "Limousin",
    pejantan: "Vulcan",
    jumlah_dosis: 18500,
    qc_status: "Lulus",
    ptm: 48.5,
    lokasi_stok: "Gudang N2 - Tangki A03",
    status_distribusi: "Sebagian Terdistribusi",
    tujuan: ["Jawa Timur", "Jawa Tengah"],
  },
  {
    batch_id: "BBIB-2024-08-SIM-014",
    tanggal_produksi: "2024-08-21",
    bangsa: "Simental",
    pejantan: "Ted",
    jumlah_dosis: 16200,
    qc_status: "Lulus",
    ptm: 47.2,
    lokasi_stok: "Gudang N2 - Tangki B01",
    status_distribusi: "Tersedia",
    tujuan: [],
  },
  {
    batch_id: "BBIB-2024-10-BAL-009",
    tanggal_produksi: "2024-10-08",
    bangsa: "Bali",
    pejantan: "Sabala",
    jumlah_dosis: 9800,
    qc_status: "Lulus",
    ptm: 45.0,
    lokasi_stok: "Gudang N2 - Tangki C04",
    status_distribusi: "Terdistribusi",
    tujuan: ["Bali", "NTB", "NTT"],
  },
  {
    batch_id: "BBIB-2024-12-WAG-002",
    tanggal_produksi: "2024-12-18",
    bangsa: "Wagyu",
    pejantan: "Wagyu-02",
    jumlah_dosis: 3200,
    qc_status: "Perlu Review",
    ptm: 40.8,
    lokasi_stok: "Gudang N2 - Tangki D02",
    status_distribusi: "Ditahan QC",
    tujuan: [],
  },
];

const alerts = [
  {
    level: "Kritis",
    kategori: "Stok",
    pesan: "Stok Madura berada di bawah batas minimum.",
    rekomendasi:
      "Prioritaskan produksi atau redistribusi stok Madura untuk menjaga ketersediaan.",
  },
  {
    level: "Kritis",
    kategori: "Stok",
    pesan: "Stok Wagyu berada di bawah batas minimum.",
    rekomendasi:
      "Tinjau permintaan Wagyu dan jadwalkan produksi tambahan bila diperlukan.",
  },
  {
    level: "Perhatian",
    kategori: "Produksi",
    pesan: "Produksi Desember berada di bawah target bulanan.",
    rekomendasi:
      "Evaluasi kapasitas produksi akhir tahun dan penyebab penurunan.",
  },
  {
    level: "Perhatian",
    kategori: "Distribusi",
    pesan: "Terdapat 5 pengiriman terlambat.",
    rekomendasi:
      "Koordinasikan ulang dengan gudang dan ekspedisi untuk percepatan pengiriman.",
  },
  {
    level: "Info",
    kategori: "QC",
    pesan: "Semen beku layak edar berada di atas target.",
    rekomendasi:
      "Pertahankan standar QC dan dokumentasikan sebagai capaian mutu.",
  },
];

const KPI_DATA = [
  {
    title: "Produksi Tahun 2024",
    value: "3.651.579 dosis",
    detail: "Target 3.350.000 dosis",
    footer: "Capaian 109,0%",
    status: "Melebihi target",
    tone: "green",
    icon: Factory,
  },
  {
    title: "Distribusi Tahun 2024",
    value: "1.964.973 dosis",
    detail: "Rata-rata 163.825 dosis/bulan",
    footer: "Status hijau",
    status: "Terkendali",
    tone: "green",
    icon: Truck,
  },
  {
    title: "Stok Estimasi Akhir Tahun",
    value: "4.800.000 dosis",
    detail: "Simulasi stok dashboard",
    footer: "Status aman",
    status: "Aman",
    tone: "green",
    icon: Archive,
  },
  {
    title: "Semen Beku Layak Edar",
    value: "97,6%",
    detail: "Target 90%",
    footer: "Di atas ambang mutu",
    status: "Hijau",
    tone: "green",
    icon: BadgeCheck,
  },
  {
    title: "Straw Layak Pakai",
    value: "95,2%",
    detail: "Target 90%",
    footer: "Kelayakan operasional baik",
    status: "Hijau",
    tone: "green",
    icon: PackageCheck,
  },
  {
    title: "Ketertampungan Pejantan",
    value: "94,6%",
    detail: "Target 90%",
    footer: "Kapasitas stabil",
    status: "Hijau",
    tone: "green",
    icon: Activity,
  },
  {
    title: "Semen Segar Layak Proses",
    value: "88,6%",
    detail: "Target 85%",
    footer: "Masuk standar proses",
    status: "Hijau",
    tone: "green",
    icon: FlaskConical,
  },
  {
    title: "Alert Kritis",
    value: "5 alert",
    detail: "2 kritis, 2 perhatian, 1 info",
    footer: "Perlu tindak lanjut",
    status: "Kuning",
    tone: "yellow",
    icon: Bell,
  },
];

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "production", label: "Produksi", icon: Factory },
  { id: "qc", label: "Quality Control", icon: ShieldCheck },
  { id: "stock", label: "Stok", icon: Package },
  { id: "distribution", label: "Distribusi", icon: Truck },
  { id: "traceability", label: "Traceability", icon: Search },
  { id: "reports", label: "Laporan", icon: FileText },
  { id: "settings", label: "Pengaturan", icon: Settings },
];

const pageTitles = {
  dashboard: "Dashboard Eksekutif Kepala Balai",
  production: "Produksi",
  qc: "Quality Control",
  stock: "Stok",
  distribution: "Distribusi",
  traceability: "Traceability",
  reports: "Laporan",
  brand: "Brand Guidelines",
  settings: "Pengaturan",
};

const chartColors = [
  COLORS.leaf,
  COLORS.logoOrange,
  COLORS.harvest,
  COLORS.soil,
  COLORS.forest2,
];

const LOGO_SRC = "/logobbib.jpg";

const DEFAULT_FILTERS = {
  year: "2024",
  month: "Semua Bulan",
  livestock: "Semua Jenis",
  breed: "Semua Rumpun",
  region: "Nasional",
  status: "Semua Status",
};

const filterDefinitions = [
  { id: "year", label: "Tahun", options: ["2024", "2023", "2022"] },
  {
    id: "month",
    label: "Bulan",
    options: ["Semua Bulan", ...productionMonthly.map((item) => item.bulan)],
  },
  {
    id: "livestock",
    label: "Jenis ternak",
    options: ["Semua Jenis", "Sapi Potong", "Sapi Perah", "Kambing", "SDG"],
  },
  {
    id: "breed",
    label: "Bangsa/rumpun",
    options: ["Semua Rumpun", ...stockData.map((item) => item.bangsa)],
  },
  {
    id: "region",
    label: "Wilayah",
    options: ["Nasional", ...regionData.map((item) => item.provinsi)],
  },
  { id: "status", label: "Status stok", options: ["Semua Status", "Aman", "Perhatian", "Kritis"] },
];

const yearFactors = {
  2024: 1,
  2023: 0.92,
  2022: 0.86,
};

function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatPct(value) {
  return `${value.toLocaleString("id-ID", { minimumFractionDigits: 1 })}%`;
}

function scaleValue(value, factor) {
  return Math.round(value * factor);
}

function sumRows(rows, key) {
  return rows.reduce((total, row) => total + (Number(row[key]) || 0), 0);
}

function isAll(value, allLabel) {
  return value === allLabel;
}

function getPeriodLabel(filters) {
  return filters.month === "Semua Bulan" ? `Tahun ${filters.year}` : `${filters.month} ${filters.year}`;
}

function getStockStatus(stok, minimum) {
  if (stok < minimum) return "Kritis";
  if (stok <= minimum * 1.2) return "Perhatian";
  return "Aman";
}

function getFilteredData(filters) {
  const factor = yearFactors[filters.year] || 1;
  const matchMonth = (item) => isAll(filters.month, "Semua Bulan") || item.bulan === filters.month;

  const productionRows = productionMonthly.filter(matchMonth).map((item) => ({
    ...item,
    target: scaleValue(item.target, factor),
    realisasi: scaleValue(item.realisasi, factor),
  }));

  const distributionRows = distributionMonthly.filter(matchMonth).map((item) => ({
    ...item,
    distribusi: scaleValue(item.distribusi, factor),
  }));

  const livestockBase = livestockProduction.filter(
    (item) => isAll(filters.livestock, "Semua Jenis") || item.jenis === filters.livestock,
  );
  const livestockTotal = sumRows(livestockBase, "total") || 1;
  const livestockRows = livestockBase.map((item) => {
    const total = scaleValue(item.total, factor);
    return {
      ...item,
      total,
      persentase: (item.total / livestockTotal) * 100,
    };
  });

  const breedRows = breedDistribution
    .filter((item) => isAll(filters.breed, "Semua Rumpun") || item.bangsa === filters.breed)
    .map((item) => ({
      ...item,
      total_dosis: scaleValue(item.total_dosis, factor),
      nilai_rupiah: scaleValue(item.nilai_rupiah, factor),
    }));

  const stockRows = stockData
    .map((item) => {
      const stok = scaleValue(item.stok, factor);
      const status = getStockStatus(stok, item.stok_minimum);
      return { ...item, stok, status };
    })
    .filter((item) => isAll(filters.breed, "Semua Rumpun") || item.bangsa === filters.breed)
    .filter((item) => isAll(filters.status, "Semua Status") || item.status === filters.status);

  const regionRows = regionData
    .filter((item) => filters.region === "Nasional" || item.provinsi === filters.region)
    .map((item) => ({
      ...item,
      dosis: scaleValue(item.dosis, factor),
    }));

  const shipmentRows = activeShipments.filter(
    (item) => filters.region === "Nasional" || item.tujuan.includes(filters.region),
  );

  const alertRows = alerts.filter(
    (item) => isAll(filters.status, "Semua Status") || item.level === filters.status,
  );

  return {
    factor,
    periodLabel: getPeriodLabel(filters),
    productionRows,
    distributionRows,
    livestockRows,
    breedRows,
    stockRows,
    regionRows,
    shipmentRows,
    alertRows,
  };
}

function getTraceabilityRows(filters) {
  return batchData
    .map((batch) => ({
      ...batch,
      batch_id: batch.batch_id.replace("2024", filters.year),
      tanggal_produksi: batch.tanggal_produksi.replace(/^2024/, filters.year),
    }))
    .filter((batch) => isAll(filters.breed, "Semua Rumpun") || batch.bangsa === filters.breed);
}

function getPeakRow(rows, key, direction = "max") {
  if (!rows.length) return null;
  return rows.reduce((selected, item) => {
    if (direction === "min") return item[key] < selected[key] ? item : selected;
    return item[key] > selected[key] ? item : selected;
  }, rows[0]);
}

function getKpiData(data) {
  const productionTotal = sumRows(data.productionRows, "realisasi");
  const productionTarget = sumRows(data.productionRows, "target");
  const productionPct = productionTarget ? (productionTotal / productionTarget) * 100 : 0;
  const distributionTotal = sumRows(data.distributionRows, "distribusi");
  const distributionAvg = data.distributionRows.length ? distributionTotal / data.distributionRows.length : 0;
  const stockTotal = sumRows(data.stockRows, "stok");
  const criticalStock = data.stockRows.filter((item) => item.status === "Kritis").length;

  return [
    {
      title: `Produksi ${data.periodLabel}`,
      value: `${formatNumber(productionTotal)} dosis`,
      detail: `Target ${formatNumber(productionTarget)} dosis`,
      footer: `Capaian ${formatPct(productionPct)}`,
      status: productionPct >= 100 ? "Melebihi target" : "Perhatian",
      tone: productionPct >= 100 ? "green" : "yellow",
      icon: Factory,
      progress: Math.min(productionPct, 120),
    },
    {
      title: `Distribusi ${data.periodLabel}`,
      value: `${formatNumber(distributionTotal)} dosis`,
      detail: `Rata-rata ${formatNumber(Math.round(distributionAvg))} dosis/bulan`,
      footer: data.distributionRows.length ? "Data terfilter aktif" : "Tidak ada data",
      status: distributionTotal ? "Terkendali" : "Kosong",
      tone: distributionTotal ? "green" : "slate",
      icon: Truck,
      progress: distributionTotal ? 82 : 0,
    },
    {
      title: "Stok Estimasi",
      value: `${formatNumber(stockTotal)} dosis`,
      detail: "Mengikuti filter rumpun dan status",
      footer: criticalStock ? `${criticalStock} stok kritis` : "Status aman",
      status: criticalStock ? "Kritis" : "Aman",
      tone: criticalStock ? "red" : "green",
      icon: Archive,
      progress: stockTotal ? 88 : 0,
    },
    {
      title: "Semen Beku Layak Edar",
      value: "97,6%",
      detail: "Target 90%",
      footer: "Di atas ambang mutu",
      status: "Hijau",
      tone: "green",
      icon: BadgeCheck,
      progress: 97.6,
    },
    {
      title: "Straw Layak Pakai",
      value: "95,2%",
      detail: "Target 90%",
      footer: "Kelayakan operasional baik",
      status: "Hijau",
      tone: "green",
      icon: PackageCheck,
      progress: 95.2,
    },
    {
      title: "Ketertampungan Pejantan",
      value: "94,6%",
      detail: "Target 90%",
      footer: "Kapasitas stabil",
      status: "Hijau",
      tone: "green",
      icon: Activity,
      progress: 94.6,
    },
    {
      title: "Semen Segar Layak Proses",
      value: "88,6%",
      detail: "Target 85%",
      footer: "Masuk standar proses",
      status: "Hijau",
      tone: "green",
      icon: FlaskConical,
      progress: 88.6,
    },
    {
      title: "Alert Terbuka",
      value: `${data.alertRows.length} alert`,
      detail: "Mengikuti filter status stok",
      footer: data.alertRows.length ? "Perlu tindak lanjut" : "Tidak ada alert",
      status: data.alertRows.length ? "Kuning" : "Aman",
      tone: data.alertRows.length ? "yellow" : "green",
      icon: Bell,
      progress: data.alertRows.length ? 70 : 100,
    },
  ];
}

function rowsToCsv(rows) {
  if (!rows.length) return "Tidak ada data\n";
  const headers = Object.keys(rows[0]);
  const escapeCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
  return [
    headers.map(escapeCell).join(","),
    ...rows.map((row) => headers.map((header) => escapeCell(row[header])).join(",")),
  ].join("\n");
}

function downloadTextFile(filename, content, type = "text/csv;charset=utf-8") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 250);
}

function downloadReport(reportType, data, filters) {
  const reportRows = {
    produksi: data.productionRows,
    qc: qcData,
    stok: data.stockRows,
    distribusi: data.distributionRows,
    traceability: getTraceabilityRows(filters),
  };
  const rows = reportRows[reportType] || [];
  const filename = `bbib-${reportType}-${filters.year}.csv`;
  downloadTextFile(filename, rowsToCsv(rows));
}

function statusTone(status) {
  if (["Aman", "Baik", "Sangat Baik", "Lulus", "Diterima", "Tinggi"].includes(status)) {
    return "green";
  }
  if (
    [
      "Perhatian",
      "Perlu Review",
      "Dalam Perjalanan",
      "Diproses",
      "Sebagian Terdistribusi",
      "Sedang",
      "Tersedia",
    ].includes(status)
  ) {
    return "yellow";
  }
  if (["Kritis", "Terlambat", "Dibatalkan", "Ditahan QC", "Rendah"].includes(status)) {
    return "red";
  }
  return "blue";
}

function qcTone(row) {
  if (row.realisasi >= row.target) return "green";
  if (row.realisasi >= row.target * 0.95) return "yellow";
  return "red";
}

function toneClasses(tone) {
  const map = {
    green: "border-[#b7d8aa] bg-[#e7f4df] text-[#1f5f32]",
    yellow: "border-[#ead57c] bg-[#fff4bf] text-[#735b05]",
    red: "border-red-200 bg-red-50 text-red-800",
    blue: "border-[#b8d7ce] bg-[#e5f4ef] text-[#246657]",
    slate: "border-slate-200 bg-slate-50 text-slate-700",
  };
  return map[tone] || map.slate;
}

function dotClass(tone) {
  const map = {
    green: "bg-[#2f7d32]",
    yellow: "bg-[#d6af28]",
    red: "bg-red-600",
    blue: "bg-[#4f8b76]",
    slate: "bg-slate-500",
  };
  return map[tone] || map.slate;
}

function StatusBadge({ children, tone }) {
  const resolvedTone = tone || statusTone(children);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${toneClasses(
        resolvedTone,
      )}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass(resolvedTone)}`} />
      {children}
    </span>
  );
}

function Panel({ title, subtitle, icon: Icon, action, children, className = "" }) {
  return (
    <section className={`rounded-lg border border-[#d9d0bc] bg-white shadow-sm ${className}`}>
      {(title || action) && (
        <div className="flex flex-col gap-3 border-b border-[#d9d0bc] px-4 py-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {Icon && (
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-[#f7f4ea] text-[#214833]">
                  <Icon size={17} />
                </span>
              )}
              <h2 className="truncate text-base font-semibold text-[#1d2b1f]">{title}</h2>
            </div>
            {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}

function KpiCard({ item }) {
  const Icon = item.icon;
  const progressTone =
    item.tone === "green"
      ? "bg-[#2f7d32]"
      : item.tone === "yellow"
        ? "bg-[#d6af28]"
        : item.tone === "red"
          ? "bg-red-600"
          : "bg-[#4f8b76]";
  const progressWidth = Math.max(0, Math.min(item.progress ?? 82, 120));
  return (
    <article className="rounded-lg border border-[#d9d0bc] bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-md ${
            item.tone === "green"
              ? "bg-green-50 text-green-700"
              : item.tone === "yellow"
                ? "bg-amber-50 text-amber-700"
                : item.tone === "red"
                  ? "bg-red-50 text-red-700"
                  : "bg-[#e5f4ef] text-[#246657]"
          }`}
        >
          <Icon size={19} />
        </span>
        <StatusBadge tone={item.tone}>{item.status}</StatusBadge>
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{item.title}</p>
      <p className="mt-1 text-2xl font-bold tracking-normal text-[#1d2b1f]">{item.value}</p>
      <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#f2ead8]">
        <div className={`h-full rounded-full ${progressTone}`} style={{ width: `${progressWidth}%` }} />
      </div>
      <p className="mt-2 text-xs font-medium text-slate-500">{item.footer}</p>
    </article>
  );
}

function MetricStrip({ items }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-[#d9d0bc] bg-white px-4 py-3 shadow-sm"
        >
          <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">{item.label}</p>
          <p className="mt-1 text-xl font-bold text-[#1d2b1f]">{item.value}</p>
          <p className="mt-1 text-sm text-slate-500">{item.note}</p>
        </div>
      ))}
    </div>
  );
}

function Sidebar({ activePage, onChange }) {
  return (
    <aside className="bg-[#214833] text-white lg:min-h-screen">
      <div className="border-b border-white/10 p-4 lg:p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-white p-1.5 shadow-sm">
            <img
              src={LOGO_SRC}
              alt="Logo BBIB Singosari"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold leading-tight">BBIB Singosari</p>
            <p className="mt-1 text-xs leading-tight text-[#e6d691]">Balai Besar Inseminasi Buatan</p>
          </div>
        </div>
      </div>
      <nav className="flex gap-2 overflow-x-auto p-3 lg:block lg:space-y-1 lg:overflow-visible">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`flex shrink-0 items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-semibold transition lg:w-full ${
                active
                  ? "bg-white text-[#214833] shadow-sm"
                  : "text-[#eff7e9] hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="hidden p-4 lg:block">
        <div className="rounded-lg border border-white/10 bg-white/8 p-4">
          <p className="text-xs font-semibold uppercase tracking-normal text-[#e6d691]">
            Alur Terpadu
          </p>
          <p className="mt-2 text-sm leading-6 text-white">
            {"Produksi -> QC -> Stok -> Distribusi -> Traceability -> Laporan"}
          </p>
        </div>
      </div>
    </aside>
  );
}

function AppHeader({ pageTitle, filters, onFilterChange, onResetFilters }) {
  const activeFilters = filterDefinitions.filter((filter) => filters[filter.id] !== DEFAULT_FILTERS[filter.id]);
  return (
    <header className="border-b border-[#d9d0bc] bg-white">
      <div className="px-4 py-5 lg:px-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex min-w-0 gap-4">
            <img
              src={LOGO_SRC}
              alt=""
              className="hidden h-14 w-14 shrink-0 rounded-md border border-[#eadfd2] bg-white object-contain p-1 shadow-sm sm:block"
            />
            <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-600">
              <span>BBIB Singosari</span>
              <ChevronRight size={15} />
              <span>ERP Produksi & Distribusi Semen Beku</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-normal text-[#1d2b1f] md:text-3xl">
              {pageTitle}
            </h1>
            <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={16} /> Periode data: {getPeriodLabel(filters)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 size={16} /> Last update: 31 Desember 2024, 23:59 WIB
              </span>
            </div>
            </div>
          </div>
        </div>
        <div className="mt-5 rounded-lg border border-[#d9d0bc] bg-[#f7f4ea] p-3">
          <div className="mb-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#214833]">
              <Filter size={16} />
              Filter Monitoring
            </div>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-[#d9d0bc] bg-white px-3 text-sm font-semibold text-[#214833] hover:bg-[#edf5e4]"
            >
              <RefreshCw size={15} />
              Reset
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
            {filterDefinitions.map((filter) => (
              <label key={filter.label} className="block">
                <span className="mb-1 block text-xs font-medium text-slate-500">{filter.label}</span>
                <select
                  value={filters[filter.id]}
                  onChange={(event) => onFilterChange(filter.id, event.target.value)}
                  className="h-10 w-full rounded-md border border-[#d9d0bc] bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#2f7d32] focus:ring-2 focus:ring-[#dcefd4]"
                >
                  {filter.options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {activeFilters.length ? (
              activeFilters.map((filter) => (
                <StatusBadge key={filter.id} tone="blue">
                  {filter.label}: {filters[filter.id]}
                </StatusBadge>
              ))
            ) : (
              <span className="text-xs font-medium text-slate-500">Semua data utama sedang ditampilkan.</span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-slate-200 bg-white p-3 shadow-lg">
      <p className="mb-2 text-sm font-semibold text-slate-950">{label}</p>
      <div className="space-y-1">
        {payload.map((item) => (
          <p key={item.dataKey} className="text-sm text-slate-600">
            <span style={{ color: item.color }} className="font-semibold">
              {item.name}:
            </span>{" "}
            {typeof item.value === "number" ? formatNumber(item.value) : item.value}
          </p>
        ))}
      </div>
    </div>
  );
}

function EmptyState({ message = "Tidak ada data untuk filter ini." }) {
  return (
    <div className="grid min-h-40 place-items-center rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
      <div>
        <Database className="mx-auto text-slate-400" size={24} />
        <p className="mt-2 text-sm font-semibold text-slate-700">{message}</p>
        <p className="mt-1 text-xs text-slate-500">Ubah filter untuk menampilkan data lain.</p>
      </div>
    </div>
  );
}

function ExecutivePipeline() {
  const steps = [
    { label: "Produksi", icon: Factory, tone: "blue" },
    { label: "Quality Control", icon: ShieldCheck, tone: "green" },
    { label: "Stok", icon: Archive, tone: "yellow" },
    { label: "Distribusi", icon: Truck, tone: "blue" },
    { label: "Traceability", icon: Search, tone: "green" },
    { label: "Laporan", icon: FileText, tone: "slate" },
  ];
  return (
    <div className="grid gap-2 md:grid-cols-3 xl:grid-cols-6">
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <div
            key={step.label}
            className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-md ${toneClasses(step.tone)}`}>
                <Icon size={17} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-500">Tahap {index + 1}</p>
                <p className="truncate text-sm font-bold text-slate-950">{step.label}</p>
              </div>
            </div>
            {index < steps.length - 1 && <ChevronRight className="hidden text-slate-300 xl:block" size={18} />}
          </div>
        );
      })}
    </div>
  );
}

function ProductionLineChart({ data = productionMonthly, height = 320 }) {
  if (!data.length) return <EmptyState message="Tidak ada data produksi untuk filter ini." />;
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 16, left: 4, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
          <Tooltip content={<ChartTooltip />} />
          <Legend />
          <Bar name="Realisasi" dataKey="realisasi" fill={COLORS.leaf} radius={[4, 4, 0, 0]} barSize={22} />
          <Line
            name="Target"
            type="monotone"
            dataKey="target"
            stroke={COLORS.harvest}
            strokeWidth={3}
            dot={{ r: 3 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function DistributionLineChart({ data = distributionMonthly, height = 300 }) {
  if (!data.length) return <EmptyState message="Tidak ada data distribusi untuk filter ini." />;
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="distributionFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={COLORS.forest2} stopOpacity={0.28} />
              <stop offset="95%" stopColor={COLORS.forest2} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
          <Tooltip content={<ChartTooltip />} />
          <Area
            name="Distribusi"
            type="monotone"
            dataKey="distribusi"
            stroke={COLORS.forest2}
            fill="url(#distributionFill)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function ProductionDonut({ data = livestockProduction }) {
  if (!data.length) return <EmptyState message="Tidak ada data jenis ternak untuk filter ini." />;
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<ChartTooltip />} />
            <Pie
              data={data}
              dataKey="total"
              nameKey="jenis"
              innerRadius={62}
              outerRadius={96}
              paddingAngle={2}
            >
              {data.map((entry, index) => (
                <Cell key={entry.jenis} fill={chartColors[index % chartColors.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={item.jenis} className="rounded-md border border-slate-200 p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-sm"
                  style={{ backgroundColor: chartColors[index % chartColors.length] }}
                />
                <p className="text-sm font-semibold text-slate-900">{item.jenis}</p>
              </div>
              <span className="text-sm font-bold text-slate-950">{formatPct(item.persentase)}</span>
            </div>
            <p className="mt-1 text-sm text-slate-500">{formatNumber(item.total)} dosis</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgressBlock({ value = 109, label = "Capaian produksi tahunan", target = "Target 100%" }) {
  const width = Math.min(value, 120);
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-950">{label}</p>
          <p className="mt-1 text-sm text-slate-500">{target}</p>
        </div>
        <p className="text-3xl font-bold text-green-700">
          {value.toLocaleString("id-ID", { maximumFractionDigits: 1 })}%
        </p>
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-white">
        <div className="h-full rounded-full bg-green-600" style={{ width: `${width}%` }} />
      </div>
      <div className="mt-2 flex justify-between text-xs font-medium text-slate-500">
        <span>0%</span>
        <span>100%</span>
        <span>120%</span>
      </div>
    </div>
  );
}

function AlertPanel({ alertsData = alerts, onDetails, onReports }) {
  return (
    <Panel
      title="Alert dan Rekomendasi"
      subtitle="Prioritas tindakan untuk pimpinan"
      icon={AlertTriangle}
      action={
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onDetails}
            className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Eye size={15} />
            Lihat Detail
          </button>
          <button
            type="button"
            onClick={onReports}
            className="inline-flex items-center gap-2 rounded-md bg-[#ff542f] px-3 py-2 text-sm font-semibold text-white hover:bg-[#df4323]"
          >
            <FileText size={15} />
            Buat Laporan
          </button>
        </div>
      }
    >
      <div className="space-y-3">
        {alertsData.length ? alertsData.map((alert) => (
          <div key={alert.pesan} className="rounded-lg border border-slate-200 p-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <StatusBadge tone={statusTone(alert.level)}>{alert.level}</StatusBadge>
                <span className="text-xs font-semibold uppercase tracking-normal text-slate-500">
                  {alert.kategori}
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-400">2024</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-950">{alert.pesan}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{alert.rekomendasi}</p>
          </div>
        )) : (
          <EmptyState message="Tidak ada alert sesuai filter ini." />
        )}
      </div>
    </Panel>
  );
}

function StockTable({ data = stockData, compact = false }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-normal text-slate-500">
          <tr>
            <th className="px-3 py-3">Bangsa</th>
            <th className="px-3 py-3">Stok</th>
            {!compact && <th className="px-3 py-3">Minimum</th>}
            <th className="px-3 py-3">Rasio</th>
            <th className="px-3 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.length ? data.map((item) => {
            const ratio = (item.stok / item.stok_minimum) * 100;
            return (
              <tr key={item.bangsa} className="hover:bg-slate-50">
                <td className="px-3 py-3 font-semibold text-slate-950">{item.bangsa}</td>
                <td className="px-3 py-3 text-slate-700">{formatNumber(item.stok)}</td>
                {!compact && (
                  <td className="px-3 py-3 text-slate-700">{formatNumber(item.stok_minimum)}</td>
                )}
                <td className="px-3 py-3 text-slate-700">{formatPct(ratio)}</td>
                <td className="px-3 py-3">
                  <StatusBadge>{item.status}</StatusBadge>
                </td>
              </tr>
            );
          }) : (
            <tr>
              <td className="px-3 py-8 text-center text-sm font-medium text-slate-500" colSpan={compact ? 4 : 5}>
                Tidak ada stok sesuai filter.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function StockChart({ data = stockData, height = 320 }) {
  if (!data.length) return <EmptyState message="Tidak ada data stok untuk filter ini." />;
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="bangsa" tickLine={false} axisLine={false} interval={0} angle={-20} height={58} />
          <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
          <Tooltip content={<ChartTooltip />} />
          <Legend />
          <Bar name="Stok" dataKey="stok" fill={COLORS.leaf} radius={[4, 4, 0, 0]} />
          <Bar name="Stok Minimum" dataKey="stok_minimum" fill={COLORS.harvest} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function IndonesiaMap({ data = regionData }) {
  const fillByStatus = {
    Tinggi: COLORS.leaf,
    Sedang: COLORS.harvest,
    Rendah: COLORS.forest2,
  };
  if (!data.length) return <EmptyState message="Tidak ada data wilayah untuk filter ini." />;
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
      <svg viewBox="0 0 760 260" role="img" aria-label="Peta distribusi nasional BBIB Singosari" className="h-auto w-full">
        <rect width="760" height="260" rx="8" fill="#fbfaf5" />
        <path d="M60 58 L112 42 L163 78 L190 122 L172 164 L122 148 L86 110 Z" fill="#e8f1de" stroke="#b9c7a8" />
        <path d="M198 168 L292 172 L338 186 L322 202 L230 196 Z" fill="#e8f1de" stroke="#b9c7a8" />
        <path d="M252 74 L338 54 L394 92 L378 142 L292 152 L244 118 Z" fill="#e8f1de" stroke="#b9c7a8" />
        <path d="M394 76 L432 58 L456 92 L438 126 L480 148 L450 170 L410 132 Z" fill="#e8f1de" stroke="#b9c7a8" />
        <path d="M336 190 L510 198 L536 212 L366 210 Z" fill="#e8f1de" stroke="#b9c7a8" />
        <path d="M520 104 L662 84 L704 132 L676 172 L532 156 Z" fill="#e8f1de" stroke="#b9c7a8" />
        {data.map((region) => (
          <g key={region.provinsi}>
            <circle
              cx={region.x}
              cy={region.y}
              r={Math.max(7, Math.sqrt(region.dosis) / 42)}
              fill={fillByStatus[region.status]}
              opacity="0.86"
              stroke="white"
              strokeWidth="2"
            />
            <title>{`${region.provinsi}: ${formatNumber(region.dosis)} dosis`}</title>
          </g>
        ))}
      </svg>
      <div className="mt-3 flex flex-wrap gap-3 text-xs font-medium text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-green-600" /> Tinggi
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Sedang
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#4f8b76]" /> Rendah
        </span>
      </div>
    </div>
  );
}

function RegionTable({ data = regionData }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-normal text-slate-500">
          <tr>
            <th className="px-3 py-3">Provinsi</th>
            <th className="px-3 py-3">Dosis</th>
            <th className="px-3 py-3">Heatmap</th>
            <th className="px-3 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.length ? data.map((region) => {
            const maxDosis = Math.max(...data.map((item) => item.dosis), 1);
            const pct = (region.dosis / maxDosis) * 100;
            return (
              <tr key={region.provinsi}>
                <td className="px-3 py-3 font-semibold text-slate-950">{region.provinsi}</td>
                <td className="px-3 py-3 text-slate-700">{formatNumber(region.dosis)}</td>
                <td className="px-3 py-3">
                  <div className="h-2.5 w-32 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${
                        region.status === "Tinggi"
                          ? "bg-green-600"
                          : region.status === "Sedang"
                            ? "bg-amber-500"
                            : "bg-[#4f8b76]"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </td>
                <td className="px-3 py-3">
                  <StatusBadge>{region.status}</StatusBadge>
                </td>
              </tr>
            );
          }) : (
            <tr>
              <td className="px-3 py-8 text-center text-sm font-medium text-slate-500" colSpan={4}>
                Tidak ada wilayah sesuai filter.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Tabs({ tabs }) {
  const [active, setActive] = useState(tabs[0].id);
  const activeTab = tabs.find((tab) => tab.id === active) || tabs[0];
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
              active === tab.id
                ? "bg-white text-[#214833] shadow-sm"
                : "text-slate-600 hover:bg-white/70 hover:text-slate-950"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {activeTab.content}
    </div>
  );
}

function DashboardPage({ data, setActivePage }) {
  const kpiItems = getKpiData(data);
  const productionTotal = sumRows(data.productionRows, "realisasi");
  const productionTarget = sumRows(data.productionRows, "target");
  const productionPct = productionTarget ? (productionTotal / productionTarget) * 100 : 0;
  const topProduction = getPeakRow(data.productionRows, "realisasi");
  const lowProduction = getPeakRow(data.productionRows, "realisasi", "min");
  const topDistribution = getPeakRow(data.distributionRows, "distribusi");
  const lowDistribution = getPeakRow(data.distributionRows, "distribusi", "min");

  return (
    <div className="space-y-6">
      <ExecutivePipeline />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiItems.map((item) => (
          <KpiCard key={item.title} item={item} />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(360px,0.8fr)]">
        <Panel
          title="Produksi Aktual vs Target"
          subtitle={`Realisasi ${data.periodLabel} mencapai ${formatNumber(productionTotal)} dosis atau ${formatPct(productionPct)} target`}
          icon={BarChart3}
        >
          <ProductionLineChart data={data.productionRows} />
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <ProgressBlock value={productionPct} label="Capaian produksi periode" />
            <Highlight
              label={topProduction?.bulan || "-"}
              value={`${formatNumber(topProduction?.realisasi || 0)} dosis`}
              tone="green"
              note="Bulan tertinggi"
            />
            <Highlight
              label={lowProduction?.bulan || "-"}
              value={`${formatNumber(lowProduction?.realisasi || 0)} dosis`}
              tone="yellow"
              note="Bulan terendah"
            />
          </div>
        </Panel>
        <Panel
          title="Kontribusi Produksi"
          subtitle="Komposisi produksi berdasarkan jenis ternak"
          icon={Database}
        >
          <ProductionDonut data={data.livestockRows} />
          <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
            <p>Komposisi berubah mengikuti filter jenis ternak di bagian atas halaman.</p>
            <p>Total data jenis ternak saat ini: {formatNumber(sumRows(data.livestockRows, "total"))} dosis.</p>
            <p>Gunakan filter untuk melihat kontribusi tiap jenis secara terpisah.</p>
          </div>
        </Panel>
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Panel
          title="Distribusi Bulanan"
          subtitle="Lonjakan distribusi tertinggi terjadi pada Maret dan Juni"
          icon={Truck}
        >
          <DistributionLineChart data={data.distributionRows} />
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <Highlight
              label={topDistribution?.bulan || "-"}
              value={`${formatNumber(topDistribution?.distribusi || 0)} dosis`}
              tone="green"
              note="Tertinggi"
            />
            <Highlight
              label={lowDistribution?.bulan || "-"}
              value={`${formatNumber(lowDistribution?.distribusi || 0)} dosis`}
              tone="yellow"
              note="Terendah"
            />
            <Highlight
              label={data.periodLabel}
              value={`${formatNumber(sumRows(data.distributionRows, "distribusi"))} dosis`}
              tone="blue"
              note="Total"
            />
          </div>
        </Panel>
        <AlertPanel
          alertsData={data.alertRows}
          onDetails={() => setActivePage("stock")}
          onReports={() => setActivePage("reports")}
        />
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)]">
        <Panel title="Peta Distribusi Nasional" subtitle="Simulasi distribusi wilayah prioritas" icon={MapPinned}>
          <IndonesiaMap data={data.regionRows} />
        </Panel>
        <Panel title="Status Stok Prioritas" subtitle="Monitoring stok minimum per bangsa" icon={Archive}>
          <StockTable data={data.stockRows} compact />
        </Panel>
      </div>
    </div>
  );
}

function Highlight({ label, value, note, tone = "blue" }) {
  return (
    <div className={`rounded-lg border p-4 ${toneClasses(tone)}`}>
      <p className="text-xs font-semibold uppercase tracking-normal opacity-80">{note || "Highlight"}</p>
      <p className="mt-1 text-xl font-bold">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}

function ProductionPage({ data }) {
  const productionTotal = sumRows(data.productionRows, "realisasi");
  const productionTarget = sumRows(data.productionRows, "target");
  const productionPct = productionTarget ? (productionTotal / productionTarget) * 100 : 0;
  const productionAvg = data.productionRows.length ? productionTotal / data.productionRows.length : 0;
  const topProduction = getPeakRow(data.productionRows, "realisasi");
  return (
    <div className="space-y-6">
      <MetricStrip
        items={[
          { label: "Realisasi Produksi", value: `${formatNumber(productionTotal)} dosis`, note: data.periodLabel },
          { label: "Target Produksi", value: `${formatNumber(productionTarget)} dosis`, note: `Capaian ${formatPct(productionPct)}` },
          { label: "Rata-rata Bulanan", value: `${formatNumber(Math.round(productionAvg))} dosis`, note: "Rata-rata produksi" },
          { label: "Puncak Produksi", value: topProduction?.bulan || "-", note: `${formatNumber(topProduction?.realisasi || 0)} dosis` },
        ]}
      />
      <Panel title="Analisis Produksi" subtitle="Tren bulanan dan kontribusi jenis ternak" icon={Factory}>
        <Tabs
          tabs={[
            {
              id: "monthly",
              label: "Tren Bulanan",
              content: (
                <div className="space-y-4">
                  <ProductionLineChart data={data.productionRows} height={360} />
                  <ProgressBlock value={productionPct} label="Capaian produksi periode" />
                </div>
              ),
            },
            {
              id: "bar",
              label: "Bar Produksi",
              content: (
                <div className="h-96">
                  {data.productionRows.length ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data.productionRows} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="label" tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                        <Tooltip content={<ChartTooltip />} />
                        <Bar name="Produksi" dataKey="realisasi" fill={COLORS.leaf} radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <EmptyState message="Tidak ada data produksi untuk filter ini." />
                  )}
                </div>
              ),
            },
            {
              id: "livestock",
              label: "Jenis Ternak",
              content: (
                <div className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
                  <ProductionDonut data={data.livestockRows} />
                  <div className="space-y-3">
                    {data.livestockRows.length ? data.livestockRows.map((item, index) => (
                      <div key={item.jenis} className="rounded-lg border border-slate-200 p-4">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-slate-950">
                            {index + 1}. {item.jenis}
                          </p>
                          <StatusBadge tone={index === 0 ? "green" : "blue"}>{formatPct(item.persentase)}</StatusBadge>
                        </div>
                        <p className="mt-2 text-sm text-slate-600">{formatNumber(item.total)} dosis</p>
                      </div>
                    )) : <EmptyState message="Tidak ada jenis ternak sesuai filter ini." />}
                  </div>
                </div>
              ),
            },
          ]}
        />
      </Panel>
      <Panel title="Insight Otomatis" subtitle="Ringkasan pola produksi 2024" icon={TrendingUp}>
        <div className="grid gap-4 md:grid-cols-3">
          {data.livestockRows.slice(0, 3).map((item, index) => (
            <Highlight
              key={item.jenis}
              label={item.jenis}
              value={`${formatPct(item.persentase)} produksi`}
              tone={index === 0 ? "green" : index === 1 ? "blue" : "yellow"}
            />
          ))}
        </div>
      </Panel>
    </div>
  );
}

function QualityControlPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {qcData.map((item) => (
          <article key={item.indikator} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <span className={`grid h-9 w-9 place-items-center rounded-md ${toneClasses(qcTone(item))}`}>
                <ShieldCheck size={18} />
              </span>
              <StatusBadge tone={qcTone(item)}>{item.status}</StatusBadge>
            </div>
            <p className="mt-4 min-h-10 text-sm font-semibold text-slate-600">{item.indikator}</p>
            <p className="mt-2 text-2xl font-bold text-slate-950">{formatPct(item.realisasi)}</p>
            <p className="mt-1 text-sm text-slate-500">Target {formatPct(item.target)}</p>
          </article>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Panel title="Radar Mutu" subtitle="Profil mutu lima indikator QC" icon={ShieldCheck}>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={qcData}>
                <PolarGrid stroke="#d8e1ec" />
                <PolarAngleAxis dataKey="indikator" tick={{ fill: "#475569", fontSize: 11 }} />
                <Tooltip content={<ChartTooltip />} />
                <Radar
                  name="Realisasi"
                  dataKey="realisasi"
                  stroke={COLORS.leaf}
                  fill={COLORS.leaf}
                  fillOpacity={0.28}
                />
                <Radar name="Target" dataKey="target" stroke={COLORS.harvest} fill={COLORS.harvest} fillOpacity={0.1} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Target vs Realisasi QC" subtitle="Aturan warna: hijau memenuhi target, kuning mendekati, merah di bawah batas" icon={BarChart3}>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={qcData} layout="vertical" margin={{ top: 10, right: 18, left: 130, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" domain={[0, 100]} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="indikator" tickLine={false} axisLine={false} width={130} />
                <Tooltip content={<ChartTooltip />} />
                <Legend />
                <Bar name="Target" dataKey="target" fill={COLORS.harvest} radius={[0, 4, 4, 0]} />
                <Bar name="Realisasi" dataKey="realisasi" radius={[0, 4, 4, 0]}>
                  {qcData.map((entry) => (
                    <Cell key={entry.indikator} fill={qcTone(entry) === "green" ? COLORS.leaf : qcTone(entry) === "yellow" ? COLORS.harvest : "#dc2626"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>
      <Panel title="Tabel Indikator QC" subtitle="Monitoring kualitas proses produksi semen beku" icon={ClipboardList}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-normal text-slate-500">
              <tr>
                <th className="px-3 py-3">Indikator</th>
                <th className="px-3 py-3">Target</th>
                <th className="px-3 py-3">Realisasi</th>
                <th className="px-3 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {qcData.map((item) => (
                <tr key={item.indikator}>
                  <td className="px-3 py-3 font-semibold text-slate-950">{item.indikator}</td>
                  <td className="px-3 py-3 text-slate-700">{formatPct(item.target)}</td>
                  <td className="px-3 py-3 text-slate-700">{formatPct(item.realisasi)}</td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={qcTone(item)}>{item.status}</StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

function StockPage({ data }) {
  const stockTotal = sumRows(data.stockRows, "stok");
  const distributionAvg = data.distributionRows.length ? sumRows(data.distributionRows, "distribusi") / data.distributionRows.length : 163825;
  const resilienceMonths = distributionAvg ? stockTotal / distributionAvg : 0;
  const stockAlerts = data.stockRows.filter((item) => item.status !== "Aman");
  const criticalCount = data.stockRows.filter((item) => item.status === "Kritis").length;
  const attentionCount = data.stockRows.filter((item) => item.status === "Perhatian").length;
  return (
    <div className="space-y-6">
      <MetricStrip
        items={[
          { label: "Total Stok Estimasi", value: `${formatNumber(stockTotal)} dosis`, note: "Mengikuti filter aktif" },
          { label: "Ketahanan Nasional", value: `${resilienceMonths.toLocaleString("id-ID", { maximumFractionDigits: 1 })} bulan`, note: "Berdasarkan distribusi rata-rata" },
          { label: "Stok Kritis", value: `${criticalCount} bangsa`, note: "Di bawah batas minimum" },
          { label: "Perhatian", value: `${attentionCount} bangsa`, note: "Dekat batas minimum" },
        ]}
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)]">
        <Panel title="Stok per Bangsa" subtitle="Perbandingan stok aktual simulasi dan stok minimum" icon={Archive}>
          <StockChart data={data.stockRows} />
        </Panel>
        <Panel title="Alert Stok Minimum" subtitle="Prioritas pengendalian stok lokal dan nasional" icon={AlertTriangle}>
          <div className="space-y-3">
            {stockAlerts.length ? stockAlerts.map((item) => (
              <div key={item.bangsa} className="rounded-lg border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-slate-950">{item.bangsa}</p>
                  <StatusBadge>{item.status}</StatusBadge>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Stok {formatNumber(item.stok)} dosis, minimum {formatNumber(item.stok_minimum)} dosis.
                </p>
              </div>
            )) : (
              <EmptyState message="Tidak ada stok dalam status perhatian atau kritis." />
            )}
          </div>
        </Panel>
      </div>
      <Panel title="Tabel Stok" subtitle="Status: aman >120%, perhatian 100-120%, kritis di bawah minimum" icon={Package}>
        <StockTable data={data.stockRows} />
      </Panel>
    </div>
  );
}

function DistributionPage({ data }) {
  const [selectedRegion, setSelectedRegion] = useState("Semua Provinsi");
  const effectiveRegion = data.regionRows.some((item) => item.provinsi === selectedRegion)
    ? selectedRegion
    : "Semua Provinsi";
  const visibleRegionRows =
    effectiveRegion === "Semua Provinsi"
      ? data.regionRows
      : data.regionRows.filter((item) => item.provinsi === effectiveRegion);
  const distributionTotal = sumRows(data.distributionRows, "distribusi");
  const distributionAvg = data.distributionRows.length ? distributionTotal / data.distributionRows.length : 0;
  const topDistribution = getPeakRow(data.distributionRows, "distribusi");
  const lateShipments = data.shipmentRows.filter((item) => item.status === "Terlambat").length;
  const shipmentStatusRows = shipmentStatusData
    .map((statusItem) => {
      const shipments = data.shipmentRows.filter((shipment) => shipment.status === statusItem.status);
      return {
        status: statusItem.status,
        jumlah_pengiriman: shipments.length,
        dosis: sumRows(shipments, "dosis"),
      };
    })
    .filter((item) => item.jumlah_pengiriman > 0);

  return (
    <div className="space-y-6">
      <MetricStrip
        items={[
          { label: "Distribusi Periode", value: `${formatNumber(distributionTotal)} dosis`, note: data.periodLabel },
          { label: "Rata-rata Bulanan", value: `${formatNumber(Math.round(distributionAvg))} dosis`, note: data.periodLabel },
          { label: "Puncak Distribusi", value: topDistribution?.bulan || "-", note: `${formatNumber(topDistribution?.distribusi || 0)} dosis` },
          { label: "Pengiriman Terlambat", value: `${lateShipments} pengiriman`, note: "Mengikuti filter wilayah" },
        ]}
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Tren Distribusi Bulanan" subtitle="Maret dan Juni menjadi bulan distribusi tertinggi" icon={Truck}>
          <DistributionLineChart data={data.distributionRows} height={340} />
          <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
            <p>Lonjakan distribusi terjadi pada Maret dan Juni, terkait permintaan program reproduksi.</p>
            <p>Distribusi TW III dan TW IV lebih stabil dibanding TW I dan TW II.</p>
          </div>
        </Panel>
        <Panel title="Bar Distribusi per Bulan" subtitle="Distribusi terendah terjadi pada Januari" icon={BarChart3}>
          <div className="h-[340px]">
            {data.distributionRows.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.distributionRows} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar name="Distribusi" dataKey="distribusi" fill={COLORS.forest2} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState message="Tidak ada data distribusi untuk filter ini." />
            )}
          </div>
        </Panel>
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(420px,0.9fr)]">
        <Panel title="Distribusi Berdasarkan Bangsa" subtitle="Limousin dan Simental sebagai distribusi tertinggi" icon={BarChart3}>
          <div className="h-96">
            {data.breedRows.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.breedRows} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="bangsa" tickLine={false} axisLine={false} interval={0} angle={-25} height={64} />
                  <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar name="Dosis" dataKey="total_dosis" fill={COLORS.leaf} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState message="Tidak ada data bangsa/rumpun sesuai filter ini." />
            )}
          </div>
        </Panel>
        <Panel title="Ranking Bangsa" subtitle="Rumpun prioritas untuk monitoring stok" icon={ClipboardList}>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-normal text-slate-500">
                <tr>
                  <th className="px-3 py-3">Bangsa</th>
                  <th className="px-3 py-3">Dosis</th>
                  <th className="px-3 py-3">Nilai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.breedRows.length ? data.breedRows.map((item, index) => (
                  <tr key={item.bangsa}>
                    <td className="px-3 py-3 font-semibold text-slate-950">
                      {index + 1}. {item.bangsa}
                    </td>
                    <td className="px-3 py-3 text-slate-700">{formatNumber(item.total_dosis)}</td>
                    <td className="px-3 py-3 text-slate-700">{formatRupiah(item.nilai_rupiah)}</td>
                  </tr>
                )) : (
                  <tr>
                    <td className="px-3 py-8 text-center text-sm font-medium text-slate-500" colSpan={3}>
                      Tidak ada bangsa/rumpun sesuai filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Bali, Brahman, PO, dan Madura dipertahankan sebagai rumpun penting untuk monitoring stok.
          </p>
        </Panel>
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <Panel
          title="Peta dan Heatmap Wilayah"
          subtitle="Filter provinsi dan ranking distribusi nasional"
          icon={MapPinned}
          action={
            <select
              value={effectiveRegion}
              onChange={(event) => setSelectedRegion(event.target.value)}
              className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#2f7d32] focus:ring-2 focus:ring-[#dcefd4]"
            >
              <option>Semua Provinsi</option>
              {data.regionRows.map((region) => (
                <option key={region.provinsi}>{region.provinsi}</option>
              ))}
            </select>
          }
        >
          <IndonesiaMap data={visibleRegionRows} />
        </Panel>
        <Panel title="Ranking Wilayah Distribusi" subtitle="Heatmap ringkas berdasarkan volume dosis" icon={ClipboardList}>
          <RegionTable data={visibleRegionRows} />
        </Panel>
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(380px,0.8fr)_minmax(0,1.2fr)]">
        <Panel title="Status Pengiriman" subtitle="Distribusi status pengiriman nasional" icon={PackageCheck}>
          <div className="h-72">
            {shipmentStatusRows.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip content={<ChartTooltip />} />
                  <Pie
                    data={shipmentStatusRows}
                    dataKey="jumlah_pengiriman"
                    nameKey="status"
                    innerRadius={58}
                    outerRadius={92}
                    paddingAngle={2}
                  >
                    {shipmentStatusRows.map((entry) => (
                      <Cell key={entry.status} fill={entry.status === "Terlambat" ? "#dc2626" : entry.status === "Diterima" ? COLORS.leaf : COLORS.forest2} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState message="Tidak ada pengiriman aktif sesuai filter wilayah." />
            )}
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-900">
            Alert: terdapat {lateShipments} pengiriman terlambat pada filter wilayah aktif.
          </div>
        </Panel>
        <Panel title="Tabel Pengiriman Aktif" subtitle="Monitoring operasional pengiriman berjalan" icon={Truck}>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-normal text-slate-500">
                <tr>
                  <th className="px-3 py-3">ID</th>
                  <th className="px-3 py-3">Tujuan</th>
                  <th className="px-3 py-3">Dosis</th>
                  <th className="px-3 py-3">ETA</th>
                  <th className="px-3 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.shipmentRows.length ? data.shipmentRows.map((item) => (
                  <tr key={item.id}>
                    <td className="px-3 py-3 font-semibold text-slate-950">{item.id}</td>
                    <td className="px-3 py-3 text-slate-700">{item.tujuan}</td>
                    <td className="px-3 py-3 text-slate-700">{formatNumber(item.dosis)}</td>
                    <td className="px-3 py-3 text-slate-700">{item.eta}</td>
                    <td className="px-3 py-3">
                      <StatusBadge>{item.status}</StatusBadge>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td className="px-3 py-8 text-center text-sm font-medium text-slate-500" colSpan={5}>
                      Tidak ada pengiriman aktif sesuai filter wilayah.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function TraceabilityPage({ filters }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(batchData[0].batch_id);
  const baseBatches = useMemo(
    () => getTraceabilityRows(filters),
    [filters],
  );
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return baseBatches.filter(
      (batch) =>
        batch.batch_id.toLowerCase().includes(q) ||
        batch.bangsa.toLowerCase().includes(q) ||
        batch.pejantan.toLowerCase().includes(q),
    );
  }, [baseBatches, query]);
  const selected = filtered.find((batch) => batch.batch_id === selectedId) || filtered[0];
  const timeline = [
    { label: "Produksi", detail: selected?.tanggal_produksi || "-", done: Boolean(selected) },
    { label: "QC", detail: selected?.qc_status || "-", done: selected?.qc_status === "Lulus" },
    { label: "Penyimpanan", detail: selected?.lokasi_stok || "-", done: selected?.qc_status === "Lulus" },
    {
      label: "Distribusi",
      detail: selected?.status_distribusi || "-",
      done: Boolean(selected && selected.status_distribusi !== "Tersedia"),
    },
    {
      label: "Diterima wilayah",
      detail: selected?.tujuan.length ? selected.tujuan.join(", ") : "Belum ada tujuan",
      done: selected?.status_distribusi === "Terdistribusi",
    },
  ];

  return (
    <div className="space-y-6">
      <Panel
        title="Pencarian Batch"
        subtitle="Telusuri batch dari produksi, QC, stok, distribusi, sampai wilayah penerima"
        icon={Search}
      >
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari batch ID, bangsa, atau pejantan"
            className="h-12 w-full rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none focus:border-[#2f7d32] focus:ring-2 focus:ring-[#dcefd4]"
          />
        </div>
      </Panel>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(420px,0.95fr)]">
        <Panel title="Daftar Batch" subtitle="Data traceability batch simulasi 2024" icon={Database}>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-normal text-slate-500">
                <tr>
                  <th className="px-3 py-3">Batch ID</th>
                  <th className="px-3 py-3">Tanggal</th>
                  <th className="px-3 py-3">Bangsa</th>
                  <th className="px-3 py-3">Dosis</th>
                  <th className="px-3 py-3">QC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length ? filtered.map((batch) => (
                  <tr
                    key={batch.batch_id}
                    onClick={() => setSelectedId(batch.batch_id)}
                    className={`cursor-pointer hover:bg-slate-50 ${selected?.batch_id === batch.batch_id ? "bg-[#e7f4df]" : ""}`}
                  >
                    <td className="px-3 py-3 font-semibold text-slate-950">{batch.batch_id}</td>
                    <td className="px-3 py-3 text-slate-700">{batch.tanggal_produksi}</td>
                    <td className="px-3 py-3 text-slate-700">{batch.bangsa}</td>
                    <td className="px-3 py-3 text-slate-700">{formatNumber(batch.jumlah_dosis)}</td>
                    <td className="px-3 py-3">
                      <StatusBadge>{batch.qc_status}</StatusBadge>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td className="px-3 py-8 text-center text-sm font-medium text-slate-500" colSpan={5}>
                      Tidak ada batch sesuai pencarian atau filter rumpun.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Detail Riwayat Batch" subtitle={selected?.batch_id || "Tidak ada batch"} icon={ClipboardList}>
          {selected ? (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <DetailItem label="Bangsa" value={selected.bangsa} />
                <DetailItem label="Pejantan" value={selected.pejantan} />
                <DetailItem label="Jumlah dosis" value={`${formatNumber(selected.jumlah_dosis)} dosis`} />
                <DetailItem label="PTM" value={`${selected.ptm.toLocaleString("id-ID")} juta/ml`} />
                <DetailItem label="Lokasi stok" value={selected.lokasi_stok} wide />
                <DetailItem label="Status distribusi" value={selected.status_distribusi} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <StatusBadge>{selected.qc_status}</StatusBadge>
                <StatusBadge>{selected.status_distribusi}</StatusBadge>
                {selected.tujuan.map((tujuan) => (
                  <StatusBadge key={tujuan} tone="blue">
                    {tujuan}
                  </StatusBadge>
                ))}
              </div>
            </>
          ) : (
            <EmptyState message="Tidak ada detail batch untuk filter ini." />
          )}
        </Panel>
      </div>
      <Panel title="Timeline Traceability" subtitle="Status alur batch dari hulu ke hilir" icon={Activity}>
        <div className="grid gap-3 md:grid-cols-5">
          {timeline.map((step, index) => (
            <div key={step.label} className="relative rounded-lg border border-slate-200 p-4">
              <div className="flex items-center gap-2">
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full ${
                    step.done ? "bg-green-600 text-white" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {step.done ? <CheckCircle2 size={17} /> : index + 1}
                </span>
                <p className="font-semibold text-slate-950">{step.label}</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.detail}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function DetailItem({ label, value, wide = false }) {
  return (
    <div className={`rounded-md border border-slate-200 bg-slate-50 p-3 ${wide ? "sm:col-span-2" : ""}`}>
      <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-950">{value}</p>
    </div>
  );
}

function ReportsPage({ data, filters }) {
  const reportButtons = [
    { label: "Unduh Laporan Produksi", type: "produksi", action: "download" },
    { label: "Unduh Laporan QC", type: "qc", action: "download" },
    { label: "Unduh Laporan Stok", type: "stok", action: "download" },
    { label: "Unduh Laporan Distribusi", type: "distribusi", action: "download" },
    { label: "Unduh Laporan Traceability", type: "traceability", action: "download" },
    { label: "Cetak Ringkasan Eksekutif", type: "print", action: "print" },
  ];
  const productionTotal = sumRows(data.productionRows, "realisasi");
  const productionTarget = sumRows(data.productionRows, "target");
  const productionPct = productionTarget ? (productionTotal / productionTarget) * 100 : 0;
  const distributionTotal = sumRows(data.distributionRows, "distribusi");
  const criticalStock = data.stockRows.filter((item) => item.status === "Kritis").length;
  const reportSummary = [
    { label: "Produksi periode", value: `${formatNumber(productionTotal)} dosis`, tone: productionPct >= 100 ? "green" : "yellow" },
    { label: "Capaian target", value: formatPct(productionPct), tone: productionPct >= 100 ? "green" : "yellow" },
    { label: "Distribusi nasional", value: `${formatNumber(distributionTotal)} dosis`, tone: "blue" },
    { label: "Status stok", value: `${criticalStock} kritis`, tone: criticalStock ? "red" : "green" },
    { label: "Status QC", value: "97,6% layak edar", tone: "green" },
    { label: "Alert terbuka", value: `${data.alertRows.length} alert`, tone: data.alertRows.length ? "yellow" : "green" },
    { label: "Rekomendasi pimpinan", value: `${data.alertRows.length} butir`, tone: "blue" },
  ];
  return (
    <div className="space-y-6">
      <Panel title="Paket Laporan" subtitle="Akses cepat dokumen pelaporan dan ringkasan eksekutif" icon={FileText}>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {reportButtons.map((item, index) => {
            const Icon = item.action === "print" ? Printer : Download;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.action === "print") {
                    window.print();
                    return;
                  }
                  downloadReport(item.type, data, filters);
                }}
                className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-4 text-left font-semibold transition ${
                  index === reportButtons.length - 1
                    ? "border-[#ff542f] bg-[#ff542f] text-white hover:bg-[#df4323]"
                    : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                }`}
              >
                <span>{item.label}</span>
                <Icon size={18} />
              </button>
            );
          })}
        </div>
      </Panel>
      <Panel title="Ringkasan Laporan" subtitle="Narasi dashboard untuk pimpinan BBIB Singosari" icon={ClipboardList}>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {reportSummary.map((item) => (
            <div key={item.label} className={`rounded-lg border p-4 ${toneClasses(item.tone)}`}>
              <p className="text-sm font-semibold opacity-80">{item.label}</p>
              <p className="mt-2 text-2xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Rekomendasi Pimpinan" subtitle="Bahan keputusan lintas produksi, mutu, stok, dan distribusi" icon={BadgeCheck}>
        <div className="grid gap-3 lg:grid-cols-2">
          {data.alertRows.length ? data.alertRows.map((alert, index) => (
            <div key={alert.pesan} className="rounded-lg border border-slate-200 p-4">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-700">
                  {index + 1}
                </span>
                <StatusBadge tone={statusTone(alert.level)}>{alert.kategori}</StatusBadge>
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-950">{alert.pesan}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{alert.rekomendasi}</p>
            </div>
          )) : (
            <EmptyState message="Tidak ada rekomendasi sesuai filter ini." />
          )}
        </div>
      </Panel>
    </div>
  );
}

function BrandGuidelinesPage() {
  const [copied, setCopied] = useState(false);
  const paletteText = brandColors.map((item) => `${item.name}: ${item.hex} - ${item.usage}`).join("\n");

  const downloadLogo = () => {
    const link = document.createElement("a");
    link.href = LOGO_SRC;
    link.download = "logobbib.jpg";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const copyPalette = async () => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(paletteText);
    } else {
      downloadTextFile("bbib-palet-warna.txt", paletteText, "text/plain;charset=utf-8");
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      <Panel
        title="Identitas Visual BBIB Singosari"
        subtitle="Logo dan palet warna yang dipakai pada dashboard"
        icon={Palette}
        action={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyPalette}
              className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ClipboardList size={15} />
              {copied ? "Tersalin" : "Salin Palet"}
            </button>
            <button
              type="button"
              onClick={downloadLogo}
              className="inline-flex items-center gap-2 rounded-md bg-[#ff542f] px-3 py-2 text-sm font-semibold text-white hover:bg-[#df4323]"
            >
              <Download size={15} />
              Unduh Logo
            </button>
          </div>
        }
      >
        <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div className="grid place-items-center rounded-lg border border-[#d9d0bc] bg-[#f7f4ea] p-6">
            <img src={LOGO_SRC} alt="Logo BBIB Singosari" className="max-h-56 w-full object-contain" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {brandPrinciples.map((principle, index) => (
              <div key={principle} className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-md bg-[#e7f4df] text-[#214833]">
                    <Sprout size={16} />
                  </span>
                  <p className="text-sm font-bold text-slate-950">Prinsip {index + 1}</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </Panel>
      <Panel title="Palet Warna" subtitle="Swatch resmi untuk dashboard dan laporan" icon={Leaf}>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {brandColors.map((item) => (
            <div key={item.hex} className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-3">
                <span className="h-12 w-12 rounded-md border border-slate-200" style={{ backgroundColor: item.hex }} />
                <div>
                  <p className="font-semibold text-slate-950">{item.name}</p>
                  <p className="text-sm font-mono text-slate-500">{item.hex}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.usage}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

const defaultSettings = {
  role: "Kepala Balai",
  period: "Bulanan",
  warningThreshold: 120,
  criticalThreshold: 100,
  sources: {
    Produksi: true,
    QC: true,
    Stok: true,
    Distribusi: true,
    Traceability: true,
  },
};

function SettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const [savedAt, setSavedAt] = useState("");
  const activeSources = Object.entries(settings.sources)
    .filter(([, active]) => active)
    .map(([source]) => source);

  const updateSource = (source) => {
    setSettings((current) => ({
      ...current,
      sources: {
        ...current.sources,
        [source]: !current.sources[source],
      },
    }));
  };

  return (
    <Panel
      title="Pengaturan Sistem"
      subtitle="Prototype konfigurasi ERP produksi dan distribusi"
      icon={Settings}
      action={
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSettings(defaultSettings);
              setSavedAt("");
            }}
            className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw size={15} />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setSavedAt(new Date().toLocaleString("id-ID"))}
            className="inline-flex items-center gap-2 rounded-md bg-[#ff542f] px-3 py-2 text-sm font-semibold text-white hover:bg-[#df4323]"
          >
            <Save size={15} />
            Simpan
          </button>
        </div>
      }
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block rounded-lg border border-slate-200 bg-slate-50 p-4">
            <span className="text-sm font-semibold text-slate-950">Role pengguna</span>
            <select
              value={settings.role}
              onChange={(event) => setSettings((current) => ({ ...current, role: event.target.value }))}
              className="mt-3 h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#2f7d32] focus:ring-2 focus:ring-[#dcefd4]"
            >
              <option>Kepala Balai</option>
              <option>Produksi</option>
              <option>QC</option>
              <option>Gudang</option>
              <option>Distribusi</option>
            </select>
          </label>
          <label className="block rounded-lg border border-slate-200 bg-slate-50 p-4">
            <span className="text-sm font-semibold text-slate-950">Periode pelaporan</span>
            <select
              value={settings.period}
              onChange={(event) => setSettings((current) => ({ ...current, period: event.target.value }))}
              className="mt-3 h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#2f7d32] focus:ring-2 focus:ring-[#dcefd4]"
            >
              <option>Bulanan</option>
              <option>Triwulan</option>
              <option>Tahunan</option>
            </select>
          </label>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 md:col-span-2">
            <p className="text-sm font-semibold text-slate-950">Sumber data aktif</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {Object.keys(settings.sources).map((source) => (
                <label key={source} className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={settings.sources[source]}
                    onChange={() => updateSource(source)}
                    className="h-4 w-4 accent-[#2f7d32]"
                  />
                  {source}
                </label>
              ))}
            </div>
          </div>
          <label className="block rounded-lg border border-slate-200 bg-slate-50 p-4">
            <span className="text-sm font-semibold text-slate-950">Batas perhatian stok (%)</span>
            <input
              type="number"
              min="0"
              value={settings.warningThreshold}
              onChange={(event) =>
                setSettings((current) => ({ ...current, warningThreshold: Number(event.target.value) }))
              }
              className="mt-3 h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#2f7d32] focus:ring-2 focus:ring-[#dcefd4]"
            />
          </label>
          <label className="block rounded-lg border border-slate-200 bg-slate-50 p-4">
            <span className="text-sm font-semibold text-slate-950">Batas kritis stok (%)</span>
            <input
              type="number"
              min="0"
              value={settings.criticalThreshold}
              onChange={(event) =>
                setSettings((current) => ({ ...current, criticalThreshold: Number(event.target.value) }))
              }
              className="mt-3 h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-[#2f7d32] focus:ring-2 focus:ring-[#dcefd4]"
            />
          </label>
        </div>
        <div className="rounded-lg border border-[#d9d0bc] bg-[#f7f4ea] p-4">
          <p className="text-sm font-semibold text-[#214833]">Ringkasan konfigurasi</p>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            <DetailItem label="Role aktif" value={settings.role} />
            <DetailItem label="Periode" value={settings.period} />
            <DetailItem label="Sumber data" value={activeSources.length ? activeSources.join(", ") : "Tidak ada"} />
            <DetailItem
              label="Aturan alert"
              value={`Perhatian <= ${settings.warningThreshold}%, kritis < ${settings.criticalThreshold}%`}
            />
            {savedAt && <StatusBadge tone="green">Tersimpan {savedAt}</StatusBadge>}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const data = useMemo(() => getFilteredData(filters), [filters]);

  const handleFilterChange = (id, value) => {
    setFilters((current) => ({ ...current, [id]: value }));
  };

  const content = {
    dashboard: <DashboardPage data={data} setActivePage={setActivePage} />,
    production: <ProductionPage data={data} />,
    qc: <QualityControlPage />,
    stock: <StockPage data={data} />,
    distribution: <DistributionPage data={data} />,
    traceability: <TraceabilityPage filters={filters} />,
    reports: <ReportsPage data={data} filters={filters} />,
    brand: <BrandGuidelinesPage />,
    settings: <SettingsPage />,
  };

  return (
    <div className="min-h-screen bg-[#f3f0e8] text-slate-900 lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <Sidebar activePage={activePage} onChange={setActivePage} />
      <main className="min-w-0">
        <AppHeader
          pageTitle={pageTitles[activePage]}
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
        />
        <div className="px-4 py-6 lg:px-6">{content[activePage] || content.dashboard}</div>
      </main>
    </div>
  );
}

export default App;
